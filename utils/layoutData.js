import fs from "fs";
import path from "path";
import matter from "gray-matter";

export function getLayoutData() {
  const headerFilePath = path.join(process.cwd(), "src/_layout/header.md");
  const footerFilePath = path.join(process.cwd(), "src/_layout/footer.md");

  try {
    const headerFileContents = fs.readFileSync(headerFilePath, "utf8");
    const footerFileContents = fs.readFileSync(footerFilePath, "utf8");

    const { content: headerContent, data: headerData } = matter(headerFileContents);
    const { content: footerContent, data: footerData } = matter(footerFileContents);

    return { headerContent, headerData, footerContent, footerData  };
  } catch (error) {
    console.error("Error:", error);
    throw error; // Rethrow the error for further investigation.
  }
}
