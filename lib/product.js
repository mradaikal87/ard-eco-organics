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

export async function getAllProducts() {
  const productsDir = path.join(process.cwd(), FEATURE_POSTS_DIR);
  let filePaths = [];
  try {
    filePaths = await getAllFiles(productsDir);
  } catch (err) {
    // Return empty array if directory doesn't exist
    return [];
  }

  const posts = await Promise.all(
    filePaths.map(async filePath => {
      // Create a clean slug from the filename without the directory path
      const slug = path.basename(filePath, ".md");

      const content = await fs.readFile(filePath, "utf8");
      const matter = grayMatter(content);

      return {
        slug,
        content: matter.content,
        ...matter.data,
      };
    })
  );

  return posts;
}
