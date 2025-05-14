import multer from 'multer';
import path from 'path';
import fs from 'fs';
import connectToDatabase from '../../../lib/mongodb';
import Product from '../../../models/Product'; // you'll need to create this

// Ensure the upload folder exists
const uploadDir = path.join(process.cwd(), 'public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage });

export const config = {
  api: {
    bodyParser: false,
  },
};

// export default async function handler(req, res) {
//   if (req.method === 'POST') {
//     await connectToDatabase(); // ✅ connect to MongoDB

//     upload.single('ProductImage')(req, res, async function (err) {
//       if (err) {
//         return res.status(500).json({ success: false, error: err.message });
//       }

//       const { name, Category, Quantity, Description, Price } = req.body;
//       const ProductImage = req.file ? `/uploads/${req.file.filename}` : null;

//       try {
//         const product = await Product.create({
//           name,
//           Category,
//           Quantity: Number(Quantity),
//           Description,
//           Price: Number(Price),
//           ProductImage,
//         });

//         res.status(200).json({ success: true, product });
//       } catch (dbError) {
//         console.error('MongoDB Error:', dbError);
//         res.status(500).json({ success: false, error: 'Failed to save to database' });
//       }
//     });
//   } else {
//     res.status(405).json({ success: false, error: `Method '${req.method}' Not Allowed` });
//   }
// }


export default async function handler(req, res) {
  await connectToDatabase(); // ensure DB connection for all methods

  if (req.method === 'POST') {
    upload.single('ProductImage')(req, res, async function (err) {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }

      const { name, Category, Quantity, Description, Price } = req.body;
      const ProductImage = req.file ? `/uploads/${req.file.filename}` : null;

      try {
        const product = await Product.create({
          name,
          Category,
          Quantity: Number(Quantity),
          Description,
          Price: Number(Price),
          ProductImage,
        });

        res.status(200).json({ success: true, product });
      } catch (dbError) {
        console.error('MongoDB Error:', dbError);
        res.status(500).json({ success: false, error: 'Failed to save to database' });
      }
    });
  } else if (req.method === 'GET') {
    try {
      const products = await Product.find({});
      res.status(200).json(products);
    } catch (err) {
      res.status(500).json({ success: false, error: 'Failed to fetch products' });
    }
  } else {
    res.status(405).json({ success: false, error: `Method '${req.method}' Not Allowed` });
  }
}