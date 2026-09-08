import { promises as fs } from "fs";
import path from "path";
import grayMatter from "gray-matter";

const FEATURE_POSTS_DIR = "src/_product";

async function getAllFiles(dirPath, arrayOfFiles, includeDrafts = false) {
  const files = await fs.readdir(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const stat = await fs.stat(fullPath);

    if (stat.isDirectory()) {
      let skip = false;
      try {
        const metaPath = path.join(fullPath, '_meta.json');
        const metaContent = await fs.readFile(metaPath, 'utf8');
        const meta = JSON.parse(metaContent);
        if (meta.status === 'draft') skip = true;
      } catch (e) {}
      if (!skip || includeDrafts) {
        arrayOfFiles = await getAllFiles(fullPath, arrayOfFiles, includeDrafts);
      }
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
  if (process.env.NODE_ENV !== 'production') return {};
  if (!process.env.MONGODB_URI) return {};
  try {
    const connectToDatabase = (await import('./mongodb')).default;
    const ProductOverride = (await import('../models/ProductOverride')).default;
    await connectToDatabase();
    const overrides = await ProductOverride.find({}).lean();
    const map = {};
    for (const o of overrides) {
      const { _id, __v, createdAt, updatedAt, ...fields } = o;
      map[o.slug] = fields;
    }
    return map;
  } catch (e) {
    console.warn('MongoDB override fetch failed (non-fatal):', e.message);
    return {};
  }
}

export async function getAllProducts(options = { includeDrafts: false }) {
  const productsDir = path.join(process.cwd(), FEATURE_POSTS_DIR);
  let filePaths = [];
  try {
    filePaths = await getAllFiles(productsDir, [], options.includeDrafts);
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

  const mergedPosts = [];

  // Update existing posts and filter out deleted ones
  for (const post of posts) {
    const override = overrides[post.slug];
    if (override) {
      if (override.isDeleted) continue; // Skip deleted products
      mergedPosts.push({ ...post, ...override });
    } else {
      mergedPosts.push(post);
    }
  }

  // Add new products that exist ONLY in MongoDB
  const postSlugs = new Set(posts.map(p => p.slug));
  for (const [slug, override] of Object.entries(overrides)) {
    if (!postSlugs.has(slug) && !override.isDeleted) {
      mergedPosts.push({ slug, ...override });
    }
  }

  // Compute minimum sortOrder for each category to determine category order
  const categoryMinSortOrder = {};
  mergedPosts.forEach(p => {
    const cat = p.category || "Uncategorized";
    const order = p.sortOrder !== undefined ? Number(p.sortOrder) : 999;
    if (!(cat in categoryMinSortOrder) || order < categoryMinSortOrder[cat]) {
      categoryMinSortOrder[cat] = order;
    }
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
    const catA = a.category || "Uncategorized";
    const catB = b.category || "Uncategorized";

    // 1. Sort by category group order
    if (catA !== catB) {
      const minA = categoryMinSortOrder[catA];
      const minB = categoryMinSortOrder[catB];
      if (minA !== minB) return minA - minB;
      // Fallback to alphabetical category sort if minimum sortOrders are tied
      return catA.localeCompare(catB);
    }

    // 2. Sort by product sortOrder within the category
    const orderA = a.sortOrder !== undefined ? Number(a.sortOrder) : 999;
    const orderB = b.sortOrder !== undefined ? Number(b.sortOrder) : 999;
    return orderA - orderB;
  });
}
