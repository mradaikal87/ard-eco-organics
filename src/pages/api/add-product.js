// /pages/api/product.js

import multer from "multer";
import path from "path";
import fs from "fs";
import connectToDatabase from "../../../lib/mongodb";
import Product from "../../../models/Product";

// Ensure upload directory exists
const uploadDir = path.join(process.cwd(), "public/uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Disable default body parser for file uploads
export const config = {
  api: {
    bodyParser: false,
  },
};

// Helper to wrap middleware in a promise
const runMiddleware = (req, res, fn) => {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
};

export default async function handler(req, res) {
  await connectToDatabase();

  if (req.method === "POST") {
    try {
      await runMiddleware(req, res, upload.single("ProductImage"));

      const { name, Category, Quantity, Description, Price, Weight, slug } = req.body;
      const ProductImage = req.file ? `/uploads/${req.file.filename}` : null;

      const product = await Product.create({
        name,
        Category,
        Quantity: Number(Quantity),
        Description,
        Price: Number(Price),
        Weight:Number(Weight),
        slug,
        ProductImage,
      });

      return res.status(201).json({ success: true, product });
    } catch (err) {
      console.error("Upload or DB Error:", err);
      return res.status(500).json({ success: false, error: err.message || "Server Error" });
    }
  }

  else if (req.method === "GET") {
    try {
      const products = await Product.find({});
      return res.status(200).json(products);
    } catch (err) {
      return res.status(500).json({ success: false, error: "Failed to fetch products" });
    }
  }

  else if (req.method === "DELETE") {
    const { id } = req.query;

    try {
      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({ success: false, error: "Product not found" });
      }

      // Delete image from file system if exists
      if (product.ProductImage) {
        const imagePath = path.join(process.cwd(), "public", product.ProductImage);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      }

      await Product.findByIdAndDelete(id);
      return res.status(200).json({ success: true, message: "Product deleted" });
    } catch (err) {
      console.error("Delete Error:", err);
      return res.status(500).json({ success: false, error: "Failed to delete product" });
    }
  }

  else {
    return res.status(405).json({ success: false, error: `Method ${req.method} Not Allowed` });
  }
}
