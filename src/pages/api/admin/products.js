import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import connectToDatabase from '../../../../lib/mongodb';
import ProductOverride from '../../../../models/ProductOverride';
import { getAllProducts } from '../../../../lib/product';

const GITHUB_REPO = process.env.GITHUB_REPO || 'mradaikal87/ard-eco-organics';
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || 'main';

// Storage mode:
// - 'github':  production with GITHUB_TOKEN — commits markdown changes back to repo.
// - 'mongodb': production with MONGODB_URI  — saves updates to MongoDB (no token needed).
// - 'local':   development                  — writes directly to local filesystem.
function storageMode() {
  // In development, write directly to local filesystem
  if (process.env.NODE_ENV !== 'production') return 'local';
  // In production on Vercel (read-only filesystem):
  // Always prefer MongoDB — it's the most reliable option on serverless
  if (process.env.MONGODB_URI) return 'mongodb';
  // Fall back to GitHub only if MongoDB is not available
  const ghToken = process.env.GITHUB_TOKEN || '';
  const hasValidToken = ghToken.length > 10 && !ghToken.includes('your_');
  if (hasValidToken) return 'github';
  return null;
}

// Convert a local file path (e.g. "\src/_product/Coconut Oil/x.md") to a
// repo-relative path (e.g. "src/_product/Coconut Oil/x.md")
function toRepoPath(p) {
  return String(p || '').replace(/\\/g, '/').replace(/^\/+/, '');
}

// URL-encode each path segment, preserving "/" separators
function encodePath(p) {
  return p
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

async function githubFetch(apiPath, options) {
  const method = (options && options.method) || 'GET';
  const refQuery = method === 'GET' ? `?ref=${GITHUB_BRANCH}` : '';
  const url = `https://api.github.com/repos/${GITHUB_REPO}/contents/${encodePath(toRepoPath(apiPath))}${refQuery}`;
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
      Accept: 'application/vnd.github+json',
    },
    body: options && options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

async function getFileSha(repoPath) {
  const { res, data } = await githubFetch(repoPath);
  if (res.ok && data.sha) return data.sha;
  return null;
}

async function getFileContent(repoPath) {
  const { res, data } = await githubFetch(repoPath);
  if (res.ok && data.content) {
    return Buffer.from(data.content, 'base64').toString('utf8');
  }
  return null;
}

async function commitFile(repoPath, content, message) {
  const sha = await getFileSha(repoPath);
  const body = {
    message,
    content: Buffer.from(content, 'utf8').toString('base64'),
    branch: GITHUB_BRANCH,
  };
  if (sha) body.sha = sha;

  const { res, data } = await githubFetch(repoPath, { method: 'PUT', body });
  if (!res.ok) {
    throw new Error(data.message || 'GitHub commit failed');
  }
}

async function deleteFile(repoPath, message) {
  const sha = await getFileSha(repoPath);
  if (!sha) return;

  const { res, data } = await githubFetch(repoPath, {
    method: 'DELETE',
    body: { message, sha, branch: GITHUB_BRANCH },
  });
  if (!res.ok) {
    throw new Error(data.message || 'GitHub delete failed');
  }
}

// Helper function to recursively read files
function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];
  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else if (file.endsWith('.md')) {
      arrayOfFiles.push(path.join(dirPath, '/', file));
    }
  });
  return arrayOfFiles;
}

export default async function handler(req, res) {
  const productsDir = path.join(process.cwd(), 'src/_product');

  if (req.method === 'GET') {
    try {
      const products = await getAllProducts({ includeDrafts: true });
      return res.status(200).json(products);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error fetching products' });
    }
  }

  // Last resort: if storageMode() returned null but MONGODB_URI exists, force mongodb
  let mode = storageMode();
  if (!mode && process.env.MONGODB_URI) {
    mode = 'mongodb';
    console.warn('[admin/products] storageMode was null but MONGODB_URI found — forcing mongodb mode');
  }
  console.log('[admin/products] storageMode =', mode, '| NODE_ENV =', process.env.NODE_ENV, '| HAS_GITHUB_TOKEN =', !!process.env.GITHUB_TOKEN, '| HAS_MONGODB =', !!process.env.MONGODB_URI);

  if (!mode) {
    const ghToken = process.env.GITHUB_TOKEN || '';
    return res.status(500).json({
      message: `No storage configured. NODE_ENV=${process.env.NODE_ENV}. GITHUB_TOKEN present: ${!!ghToken} (length: ${ghToken.length}). MONGODB_URI present: ${!!process.env.MONGODB_URI}. Fix: add MONGODB_URI to Vercel environment variables.`,
    });
  }


  if (req.method === 'PUT') {
    try {
      const { filePath, updatedData } = req.body;
      const repoPath = toRepoPath(filePath);

      let fileContent;
      let absolutePath; // hoisted so it's accessible in both read & write blocks

      if (mode === 'github') {
        fileContent = await getFileContent(repoPath);
        if (fileContent === null) {
          return res.status(404).json({ message: 'Product file not found in repository' });
        }
      } else if (mode === 'mongodb') {
        // Save the updated fields as an override in MongoDB
        await connectToDatabase();

        // Determine the ORIGINAL slug (used as the lookup key).
        // Priority: filePath-derived slug > updatedData.slug.
        // We intentionally avoid using updatedData.slug as the lookup key
        // because the user may have changed it in the form.
        const slugFromPath = repoPath ? repoPath.split('/').pop().replace('.md', '') : '';
        const lookupSlug = slugFromPath || updatedData.slug;

        if (!lookupSlug) {
          return res.status(400).json({ message: 'Cannot determine product slug. Please re-open the product and try again.' });
        }

        const { content: bodyContent, ...frontmatterFields } = updatedData;
        // If the user changed the slug, update it; otherwise keep the original
        const newSlug = updatedData.slug || lookupSlug;
        const newFilePath = repoPath || `src/_product/${frontmatterFields.category || 'coconut'}/${newSlug}.md`;

        await ProductOverride.findOneAndUpdate(
          { slug: lookupSlug },
          { ...frontmatterFields, content: bodyContent || '', slug: newSlug, filePath: newFilePath },
          { upsert: true, new: true }
        );
        return res.status(200).json({ success: true, message: 'Product updated successfully!' });
      } else {
        absolutePath = path.join(process.cwd(), repoPath);
        if (!fs.existsSync(absolutePath)) {
          return res.status(404).json({ message: 'Product file not found' });
        }
        fileContent = fs.readFileSync(absolutePath, 'utf8');
      }

      const { data, content } = matter(fileContent);

      const newFrontmatter = { ...data, ...updatedData };

      let newMarkdownBody = content;
      if (newFrontmatter.content !== undefined) {
        newMarkdownBody = newFrontmatter.content;
        delete newFrontmatter.content;
      }

      if (newFrontmatter.featuredImage) {
        delete newFrontmatter.image;
      }
      const newFileContent = matter.stringify(newMarkdownBody, newFrontmatter);

      if (mode === 'github') {
        await commitFile(repoPath, newFileContent, `Update product: ${repoPath.split('/').pop()}`);
      } else {
        fs.writeFileSync(absolutePath, newFileContent, 'utf8');
      }
      return res.status(200).json({ success: true, message: 'Product updated' });
    } catch (error) {
      console.error('[PUT error]', error.name, error.message);
      return res.status(500).json({ message: `Error updating product: [${error.name}] ${error.message}` });
    }
  }

  if (req.method === 'POST') {
      try {
        const { slug, category, content: bodyContent, ...rest } = req.body;
        const cat = category || 'coconut';
        const safeSlug = slug || `product-${Date.now()}`;
        const fileName = `${safeSlug}.md`;
        const dirPath = path.join(productsDir, cat);
        const repoPath = `src/_product/${cat}/${fileName}`;

        // Keep content in frontmatter for MongoDB, but use it as body for file modes
        const frontmatterData = { category: cat, slug: safeSlug, ...rest };
        const fileContent = matter.stringify(bodyContent || '', frontmatterData);

        if (mode === 'github') {
          try {
            await commitFile(repoPath, fileContent, `Add product: ${fileName}`);
          } catch (ghError) {
            // If GitHub fails (e.g. bad token), fall back to MongoDB if available
            if (process.env.MONGODB_URI && (ghError.message.includes('credentials') || ghError.message.includes('Bad') || ghError.message.includes('401') || ghError.message.includes('403'))) {
              console.warn('[admin/products] GitHub commit failed, falling back to MongoDB:', ghError.message);
              await connectToDatabase();
              await ProductOverride.findOneAndUpdate(
                { slug: safeSlug },
                { ...frontmatterData, content: bodyContent || '', filePath: repoPath },
                { upsert: true, new: true }
              );
              return res.status(201).json({ success: true, message: 'Product saved to database (GitHub token issue — update GITHUB_TOKEN on Vercel for full repo sync).' });
            }
            throw ghError;
          }
        } else if (mode === 'mongodb') {
          await connectToDatabase();
          await ProductOverride.findOneAndUpdate(
            { slug: safeSlug },
            { ...frontmatterData, content: bodyContent || '', filePath: repoPath },
            { upsert: true, new: true }
          );
        } else {
          if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
          }
          fs.writeFileSync(path.join(dirPath, fileName), fileContent, 'utf8');
        }

        return res.status(201).json({ success: true, message: 'Product added successfully!' });
      } catch (error) {
          console.error('[POST error]', error.name, error.message);
          return res.status(500).json({ message: `Error adding product: [${error.name}] ${error.message}` });
      }
  }

  if (req.method === 'DELETE') {
    try {
      const { filePath } = req.body;
      if (!filePath) {
        return res.status(400).json({ message: 'filePath is required' });
      }

      const repoPath = toRepoPath(filePath);
      const absolutePath = path.join(process.cwd(), repoPath);

      if (mode === 'github') {
        await deleteFile(repoPath, `Delete product: ${repoPath.split('/').pop()}`);
      } else if (mode === 'mongodb') {
        await connectToDatabase();
        const slug = repoPath.split('/').pop().replace('.md', '');
        await ProductOverride.findOneAndUpdate(
          { slug },
          { isDeleted: true },
          { upsert: true }
        );
      } else {
        if (!fs.existsSync(absolutePath)) {
          return res.status(404).json({ message: 'Product file not found' });
        }
        fs.unlinkSync(absolutePath);
      }
      return res.status(200).json({ success: true, message: 'Product deleted' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: `Error deleting product: ${error.message}` });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
