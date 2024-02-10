import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export function getMarkdownData() {
  const filePath = path.join(process.cwd(), 'src/_pages/index.md');
  
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { content, data } = matter(fileContents);
    return { content, data };
  } catch (error) {
    console.error('Error:', error);
    throw error; // Rethrow the error for further investigation.
  }
}
