import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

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

export default function handler(req, res) {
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
          filePath: file.replace(process.cwd(), '')
        };
      });

      return res.status(200).json(products);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error fetching products' });
    }
  }

  if (req.method === 'PUT') {
    try {
      const { filePath, updatedData } = req.body;
      const absolutePath = path.join(process.cwd(), filePath);
      
      if (!fs.existsSync(absolutePath)) {
        return res.status(404).json({ message: 'Product file not found' });
      }

      const fileContent = fs.readFileSync(absolutePath, 'utf8');
      const { data, content } = matter(fileContent);
      
      const newFrontmatter = { ...data, ...updatedData };
      if (newFrontmatter.featuredImage) {
        delete newFrontmatter.image;
      }
      const newFileContent = matter.stringify(content, newFrontmatter);
      
      fs.writeFileSync(absolutePath, newFileContent, 'utf8');
      return res.status(200).json({ success: true, message: 'Product updated' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error updating product' });
    }
  }
  
  if (req.method === 'POST') {
      try {
        const { slug, category, ...rest } = req.body;
        // Default to coconut category if not provided
        const cat = category || 'coconut';
        const dirPath = path.join(productsDir, cat);
        
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
        }
        
        const absolutePath = path.join(dirPath, `${slug || Date.now()}.md`);
        const productData = { category: cat, slug, ...rest };
        const fileContent = matter.stringify('', productData);
        fs.writeFileSync(absolutePath, fileContent, 'utf8');
        
        return res.status(201).json({ success: true, message: 'Product added' });
      } catch (error) {
          return res.status(500).json({ message: 'Error adding product' });
      }
  }

  if (req.method === 'DELETE') {
    try {
      const { filePath } = req.body;
      if (!filePath) {
        return res.status(400).json({ message: 'filePath is required' });
      }
      
      const absolutePath = path.join(process.cwd(), filePath);
      
      if (!fs.existsSync(absolutePath)) {
        return res.status(404).json({ message: 'Product file not found' });
      }

      fs.unlinkSync(absolutePath);
      return res.status(200).json({ success: true, message: 'Product deleted' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error deleting product' });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
