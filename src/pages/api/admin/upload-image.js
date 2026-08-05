import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';

// Use multer memory storage — no disk writes
const upload = multer({ storage: multer.memoryStorage() });

// Disable Next.js body parser so multer handles multipart
export const config = {
  api: {
    bodyParser: false,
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

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(500).json({
      error: 'Cloudinary environment variables are missing. Add them to .env.local and Vercel settings.',
    });
  }

  // Configure Cloudinary fresh on each request using current env vars
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });

  try {
    // Parse the multipart form using multer (in memory)
    await runMiddleware(req, res, upload.single('image'));

    if (!req.file) {
      return res.status(400).json({ error: 'No image file received.' });
    }

    // Convert buffer to base64 data URI — simplest reliable upload method
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;

    // Upload to Cloudinary using the simple upload() method
    // Only 'folder' param → cleanest possible signature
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
