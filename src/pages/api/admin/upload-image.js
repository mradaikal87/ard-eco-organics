import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary from environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Disable Next.js body parser so we can read raw stream
export const config = {
  api: {
    bodyParser: false,
  },
};

/**
 * Reads the raw request body into a Buffer.
 */
function getRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/**
 * Uploads a buffer to Cloudinary using upload_stream.
 */
function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'ard-products',
        resource_type: 'image',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
        transformation: [
          { quality: 'auto:good' },
          { fetch_format: 'auto' },
        ],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

/**
 * Parses a multipart/form-data body manually to extract the image file buffer.
 */
function parseMultipart(req, rawBody) {
  const contentType = req.headers['content-type'] || '';
  const boundaryMatch = contentType.match(/boundary=(.+)$/);
  if (!boundaryMatch) throw new Error('No boundary found in content-type');

  const boundary = boundaryMatch[1];
  const parts = rawBody.toString('binary').split(`--${boundary}`);

  for (const part of parts) {
    if (!part.includes('Content-Disposition')) continue;
    if (!part.includes('filename=')) continue;

    // Extract filename
    const filenameMatch = part.match(/filename="([^"]+)"/);
    const filename = filenameMatch ? filenameMatch[1] : 'upload';

    // Find where the file data starts (after double CRLF)
    const dataStart = part.indexOf('\r\n\r\n');
    if (dataStart === -1) continue;

    // Remove trailing boundary markers (--\r\n or just \r\n)
    let fileData = part.slice(dataStart + 4);
    // Remove trailing \r\n
    if (fileData.endsWith('\r\n')) {
      fileData = fileData.slice(0, -2);
    }

    return {
      filename,
      buffer: Buffer.from(fileData, 'binary'),
    };
  }

  throw new Error('No image file found in form data');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Check Cloudinary is configured
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    return res.status(500).json({
      error: 'Cloudinary is not configured. Please add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to your environment variables.',
    });
  }

  try {
    // Read the raw body
    const rawBody = await getRawBody(req);

    // Parse the multipart form to get the image buffer
    const { buffer } = parseMultipart(req, rawBody);

    // Upload to Cloudinary
    const result = await uploadToCloudinary(buffer);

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
