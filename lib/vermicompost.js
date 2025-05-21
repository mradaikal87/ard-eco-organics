import { promises as fs } from "fs";
import path from "path";
import grayMatter from "gray-matter";

const FEATURE_POSTS_DIR = "src/_product/vermiCompost";

export async function getvermiProduct() {
  const filenames = await fs.readdir(
    path.join(process.cwd(), FEATURE_POSTS_DIR)
  );

  const posts = await Promise.all(
    filenames.map(async filename => {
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

  return posts;
}
