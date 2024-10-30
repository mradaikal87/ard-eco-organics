import { promises as fs } from "fs";
import path from "path";
import grayMatter from "gray-matter";
import { sortByKey } from "./util";

const FEATURE_POSTS_DIR = "src/_product/coconut";

export async function getProductList() {
  let filenames = [];
  try {
    filenames = await fs.readdir(path.join(process.cwd(), FEATURE_POSTS_DIR));
  } catch (error) {
    if (error.code === "ENOENT") {
      console.error(`Directory not found: ${FEATURE_POSTS_DIR}`);
      return []; // Return an empty array or handle accordingly
    } else {
      throw error;
    }
  }

  const posts = await Promise.all(
    filenames.map(async (filename) => {
      const filePath = path.join(FEATURE_POSTS_DIR, filename);
      const slug = filename.replace(".md", "");

      const content = await fs.readFile(filePath, "utf8");
      const matter = grayMatter(content);

      return {
        slug,
        content: matter.content,
        ...matter.data,
      };
    })
  );

  const sorted = sortByKey(posts, "date").reverse();

  return sorted.map((post) => {
    const categories = post.categories || ""; // Ensure categories is not undefined
    return {
      ...post,
      date: `${post.date}`,
      categories: categories.split(",").map((c) => c.trim()),
    };
  });
}
