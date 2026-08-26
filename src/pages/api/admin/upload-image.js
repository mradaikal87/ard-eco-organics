import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';

// Multer: memory storage — no disk writes, works on Vercel
// 10MB file size limit
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
});

// Disable Next.js body parser so multer handles multipart
// Raise the body size limit to 10MB to allow large image uploads
export const config = {
  api: {
    bodyParser: false,
    sizeLimit: '10mb',
    responseLimit: false,
  },
};

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      resolve(result);
    });
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // CLOUDINARY_URL is automatically read by the SDK from environment.
  // Format: cloudinary://API_KEY:API_SECRET@CLOUD_NAME
  if (!process.env.CLOUDINARY_URL) {
    return res.status(500).json({
      error: 'CLOUDINARY_URL environment variable is missing. Add it to .env.local and Vercel settings.',
    });
  }

  // Let the SDK configure itself from CLOUDINARY_URL
  cloudinary.config(true); // re-read from CLOUDINARY_URL on every request

  try {
    // Parse multipart form data (multer stores file in memory buffer)
    await runMiddleware(req, res, upload.single('image'));

    if (!req.file) {
      return res.status(400).json({ error: 'No image file received.' });
    }

    // Convert buffer to base64 data URI
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;

    // Upload to Cloudinary — only 'folder' parameter, cleanest possible signature
    const result = await cloudinary.uploader.upload(dataURI, {
      folder: 'ard-products',
    });

    return res.status(200).json({
      success: true,
      imageUrl: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    return res.status(500).json({
      error: `Image upload failed: ${error.message}`,
    });
  }
}
