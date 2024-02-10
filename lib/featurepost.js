// lib/post.js

import { promises as fs } from "fs";
import path from "path";
import grayMatter from "gray-matter";
import { sortByKey } from "./util";

const FEATURE_POSTS_DIR = "src/_posts/features";

export async function getFeaturePosts() {
  const filenames = await fs.readdir(path.join(process.cwd(), FEATURE_POSTS_DIR));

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
    const categories = post.categories || ''; // Ensure categories is not undefined
    return {
      ...post,
      date: `${post.date}`,
      categories: categories.split(",").map((c) => c.trim()),
    };
  });
}