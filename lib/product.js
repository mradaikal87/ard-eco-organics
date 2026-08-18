import { promises as fs } from "fs";
import path from "path";
import grayMatter from "gray-matter";

const FEATURE_POSTS_DIR = "src/_product";

async function getAllFiles(dirPath, arrayOfFiles) {
  const files = await fs.readdir(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const stat = await fs.stat(fullPath);

    if (stat.isDirectory()) {
      arrayOfFiles = await getAllFiles(fullPath, arrayOfFiles);
    } else if (file.endsWith('.md')) {
      arrayOfFiles.push(fullPath);
    }
  }

  return arrayOfFiles;
}

/**
 * Fetch MongoDB overrides if running in production with MONGODB_URI.
 * In development, local markdown files are the source of truth.
 * Returns a map of slug -> override data.
 */
async function getMongoOverrides() {
  if (!process.env.MONGODB_URI) return {};
  try {
    const connectToDatabase = (await import('./mongodb')).default;
    const ProductOverride = (await import('../models/ProductOverride')).default;
    await connectToDatabase();
    const overrides = await ProductOverride.find({ isDeleted: { $ne: true } }).lean();
    const map = {};
    for (const o of overrides) {
      const { _id, __v, createdAt, updatedAt, isDeleted, ...fields } = o;
      map[o.slug] = fields;
    }
    return map;
  } catch (e) {
    console.warn('MongoDB override fetch failed (non-fatal):', e.message);
    return {};
  }
}

export async function getAllProducts() {
  const productsDir = path.join(process.cwd(), FEATURE_POSTS_DIR);
  let filePaths = [];
  try {
    filePaths = await getAllFiles(productsDir);
  } catch (err) {
    // Return empty array if directory doesn't exist
    return [];
  }

  // Load markdown base products
  const posts = await Promise.all(
    filePaths.map(async filePath => {
      const slug = path.basename(filePath, ".md");
      const content = await fs.readFile(filePath, "utf8");
      const matter = grayMatter(content);

      // Clean repo-relative path for admin usage
      const repoPath = filePath.replace(process.cwd(), '').replace(/\\/g, '/').replace(/^\/+/, '');

      return {
        slug,
        filePath: repoPath,
        content: matter.content,
        ...matter.data,
      };
    })
  );

  // Merge MongoDB overrides on top of markdown data
  const overrides = await getMongoOverrides();

  const mergedPosts = posts.map(post => {
    const override = overrides[post.slug];
    if (override) {
      return { ...post, ...override };
    }
    return post;
  });

  const finalizedPosts = mergedPosts.map(post => {
    // Enforce weight in title for Coconut Oil to override any MongoDB stale data
    if (post.category === "Coconut Oil" && post.weight) {
      if (post.Title && !post.Title.startsWith(post.weight)) {
        post.Title = `${post.weight} ${post.Title}`;
      }
      if (post.title && !post.title.startsWith(post.weight)) {
        post.title = `${post.weight} ${post.title}`;
      }
    }
    return post;
  });

  return finalizedPosts.sort((a, b) => {
    const orderA = a.sortOrder !== undefined ? Number(a.sortOrder) : 999;
    const orderB = b.sortOrder !== undefined ? Number(b.sortOrder) : 999;
    return orderA - orderB;
  });
}
