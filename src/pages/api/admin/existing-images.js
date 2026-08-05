import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const imagesDir = path.join(process.cwd(), 'public/images/product');
    let files = [];

    if (fs.existsSync(imagesDir)) {
      files = fs.readdirSync(imagesDir)
        .filter(file => /\.(png|jpe?g|webp|svg)$/i.test(file))
        .map(file => `/images/product/${file}`);
    }

    // Default fallback list if directory read returns empty or serverless
    const defaultImages = [
      '/images/product/ard-coco-oil.png',
      '/images/product/coconut-oil-1ltr.png',
      '/images/product/coconut-oil-500ml.png',
      '/images/product/ard-vermi-compost-bag.png',
      '/images/product/cocopeat-1kg.png',
      '/images/coco-banner.jpeg',
      '/images/coco-tree.jpeg',
    ];

    const allImages = Array.from(new Set([...files, ...defaultImages]));

    return res.status(200).json(allImages);
  } catch (error) {
    console.error("Error reading existing images:", error);
    return res.status(500).json({ message: "Failed to read image directory" });
  }
}
