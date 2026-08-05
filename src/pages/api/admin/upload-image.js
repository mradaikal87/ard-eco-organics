import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';

// Configure Cloudinary from environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Use multer with MEMORY storage — no disk writes, works on Vercel
const upload = multer({ storage: multer.memoryStorage() });

// Disable Next.js body parser so multer can handle it
export const config = {
  api: {
    bodyParser: false,
  },
};

/**
 * Promisify the multer middleware
 */
function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      resolve(result);
    });
  });
}

/**
 * Upload a buffer directly to Cloudinary using upload_stream.
 * Only 'folder' is a signed param — simplest valid signature.
 */
function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'ard-products',
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Check Cloudinary is configured
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    return res.status(500).json({
      error:
        'Cloudinary is not configured. Please add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to your environment variables.',
    });
  }

  try {
    // Parse the multipart form using multer (memory storage — no disk writes)
    await runMiddleware(req, res, upload.single('image'));

    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided.' });
    }

    // Upload the in-memory buffer directly to Cloudinary
    const result = await uploadToCloudinary(req.file.buffer);

    return res.status(200).json({
      success: true,
      imageUrl: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    console.error('Image upload error:', error);
    return res.status(500).json({
      error: `Image upload failed: ${error.message}`,
    });
  }
}
