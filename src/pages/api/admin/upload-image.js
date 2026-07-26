import { createRouter } from 'next-connect';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Setup multer storage
const uploadDirectory = path.join(process.cwd(), 'public/images/product');

// Ensure directory exists
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDirectory);
  },
  filename: function (req, file, cb) {
    // Keep original filename but replace spaces with hyphens and add unique suffix
    const safeName = file.originalname.replace(/\s+/g, '-');
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + safeName);
  }
});

const upload = multer({ storage: storage });

// Create a handler with next-connect
const apiRoute = createRouter();

// Use multer middleware
apiRoute.use(upload.single('image'));

// Process the request
apiRoute.post((req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image provided' });
  }

  // Return the path that the frontend should use
  const imageUrl = `/images/product/${req.file.filename}`;
  res.status(200).json({ success: true, imageUrl });
});

export default apiRoute.handler({
  onError: (error, req, res) => {
    res.status(501).json({ error: `Something went wrong! ${error.message}` });
  },
  onNoMatch: (req, res) => {
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  },
});

export const config = {
  api: {
    bodyParser: false, // Disallow body parsing, consume as stream for multer
  },
};
