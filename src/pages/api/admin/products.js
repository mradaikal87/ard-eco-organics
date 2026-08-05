import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import connectToDatabase from '../../../../lib/mongodb';
import ProductOverride from '../../../../models/ProductOverride';

const GITHUB_REPO = process.env.GITHUB_REPO || 'mradaikal87/ard-eco-organics';
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || 'main';

// Storage mode:
// - 'github':  production with GITHUB_TOKEN — commits markdown changes back to repo.
// - 'mongodb': production with MONGODB_URI  — saves updates to MongoDB (no token needed).
// - 'local':   development                  — writes directly to local filesystem.
function storageMode() {
  if (process.env.GITHUB_TOKEN) return 'github';
  if (process.env.NODE_ENV !== 'production') return 'local';
  if (process.env.MONGODB_URI) return 'mongodb';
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
      if (!fs.existsSync(productsDir)) {
        return res.status(200).json([]);
      }

      const files = getAllFiles(productsDir);
      const products = files.map((file) => {
        const fileContent = fs.readFileSync(file, 'utf8');
        const { data } = matter(fileContent);
        return {
          ...data,
          filePath: toRepoPath(file.replace(process.cwd(), ''))
        };
      });

      return res.status(200).json(products);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error fetching products' });
    }
  }

  const mode = storageMode();
  if (!mode) {
    return res.status(500).json({
      message: 'No storage configured. Add GITHUB_TOKEN or MONGODB_URI to your Vercel environment variables.',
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
        const slug = updatedData.slug || repoPath.split('/').pop().replace('.md', '');
        await ProductOverride.findOneAndUpdate(
          { slug },
          { ...updatedData, slug, filePath: repoPath },
          { upsert: true, new: true }
        );
        return res.status(200).json({ success: true, message: 'Product updated in database' });
      } else {
        absolutePath = path.join(process.cwd(), repoPath);
        if (!fs.existsSync(absolutePath)) {
          return res.status(404).json({ message: 'Product file not found' });
        }
        fileContent = fs.readFileSync(absolutePath, 'utf8');
      }

      const { data, content } = matter(fileContent);

      const newFrontmatter = { ...data, ...updatedData };
      if (newFrontmatter.featuredImage) {
        delete newFrontmatter.image;
      }
      const newFileContent = matter.stringify(content, newFrontmatter);

      if (mode === 'github') {
        await commitFile(repoPath, newFileContent, `Update product: ${repoPath.split('/').pop()}`);
      } else {
        fs.writeFileSync(absolutePath, newFileContent, 'utf8');
      }
      return res.status(200).json({ success: true, message: 'Product updated' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: `Error updating product: ${error.message}` });
    }
  }

  if (req.method === 'POST') {
      try {
        const { slug, category, ...rest } = req.body;
        const cat = category || 'coconut';
        const fileName = `${slug || Date.now()}.md`;
        const dirPath = path.join(productsDir, cat);
        const repoPath = `src/_product/${cat}/${fileName}`;

        const productData = { category: cat, slug, ...rest };
        const fileContent = matter.stringify('', productData);

        if (mode === 'github') {
          await commitFile(repoPath, fileContent, `Add product: ${fileName}`);
        } else if (mode === 'mongodb') {
          await connectToDatabase();
          await ProductOverride.findOneAndUpdate(
            { slug: slug || fileName },
            { ...productData, filePath: repoPath },
            { upsert: true, new: true }
          );
        } else {
          if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
          }
          fs.writeFileSync(path.join(dirPath, fileName), fileContent, 'utf8');
        }

        return res.status(201).json({ success: true, message: 'Product added' });
      } catch (error) {
          console.error(error);
          return res.status(500).json({ message: `Error adding product: ${error.message}` });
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
