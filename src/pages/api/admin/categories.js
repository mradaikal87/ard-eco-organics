import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  const productsDir = path.join(process.cwd(), 'src/_product');

  if (req.method === 'GET') {
    try {
      if (!fs.existsSync(productsDir)) {
        return res.status(200).json([]);
      }
      
      const categories = fs.readdirSync(productsDir).filter(file => 
        fs.statSync(path.join(productsDir, file)).isDirectory()
      ).map(name => {
        let count = 0;
        let image = '';
        let status = 'publish';
        try {
            const mdFiles = fs.readdirSync(path.join(productsDir, name)).filter(f => f.endsWith('.md'));
            count = mdFiles.length;
            const metaPath = path.join(productsDir, name, '_meta.json');
            if (fs.existsSync(metaPath)) {
                const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
                image = meta.image || '';
                status = meta.status || 'publish';
            }
            if (!image && mdFiles.length > 0) {
                const firstFile = path.join(productsDir, name, mdFiles[0]);
                const fileContent = fs.readFileSync(firstFile, 'utf8');
                const matter = require('gray-matter');
                const { data } = matter(fileContent);
                image = data.image || data.featuredImage || '/images/product/ard-coco-oil.png';
            }
            if (!image) {
                image = '/images/product/ard-coco-oil.png';
            }
        } catch (e) {
            count = 0;
            image = '/images/product/ard-coco-oil.png';
        }
        return {
            id: name,
            name: name,
            count,
            image,
            status
        };
      });
      
      return res.status(200).json(categories);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error fetching categories' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { name, image } = req.body;
      if (!name) return res.status(400).json({ message: 'Category name is required' });
      
      const dirPath = path.join(productsDir, name);
      if (fs.existsSync(dirPath)) {
         return res.status(400).json({ message: 'Category already exists' });
      }
      
      fs.mkdirSync(dirPath, { recursive: true });
      const statusValue = req.body.status || 'publish';
      fs.writeFileSync(path.join(dirPath, '_meta.json'), JSON.stringify({ image: image || '', status: statusValue }, null, 2), 'utf8');
      return res.status(201).json({ success: true, message: 'Category added' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error adding category' });
    }
  }

  if (req.method === 'PUT') {
    try {
      const { name, image } = req.body;
      if (!name) return res.status(400).json({ message: 'Category name is required' });
      
      const dirPath = path.join(productsDir, name);
      if (!fs.existsSync(dirPath)) {
         return res.status(404).json({ message: 'Category not found' });
      }

      const metaPath = path.join(dirPath, '_meta.json');
      let meta = {};
      if (fs.existsSync(metaPath)) {
        meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      }
      
      if (image !== undefined) meta.image = image;
      if (req.body.status !== undefined) meta.status = req.body.status;
      
      fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2), 'utf8');
      
      return res.status(200).json({ success: true, message: 'Category updated' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error updating category' });
    }
  }

  if (req.method === 'DELETE') {
    try {
       const { name } = req.body;
       if (!name) return res.status(400).json({ message: 'Category name is required' });
       
       const dirPath = path.join(productsDir, name);
       if (!fs.existsSync(dirPath)) {
           return res.status(404).json({ message: 'Category not found' });
       }
       
       const files = fs.readdirSync(dirPath).filter(f => f !== '_meta.json');
       if (files.length > 0) {
           return res.status(400).json({ message: 'Cannot delete category because it contains products' });
       }
       
       fs.rmSync(dirPath, { recursive: true, force: true });
       return res.status(200).json({ success: true, message: 'Category deleted' });
    } catch (error) {
       console.error(error);
       return res.status(500).json({ message: 'Error deleting category' });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
