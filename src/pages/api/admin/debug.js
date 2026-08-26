/**
 * GET /api/admin/debug
 * Returns the current storage mode and environment variable presence.
 * Use this to diagnose issues on Vercel.
 */
export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const ghToken = process.env.GITHUB_TOKEN || '';
  const mongoUri = process.env.MONGODB_URI || '';

  const hasValidToken =
    ghToken.length > 10 &&
    !ghToken.includes('your_');

  let mode = 'none';
  if (process.env.NODE_ENV !== 'production') mode = 'local';
  else if (mongoUri) mode = 'mongodb';          // MongoDB preferred in production
  else if (hasValidToken) mode = 'github';

  const mongoPreview = mongoUri
    ? mongoUri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@') // hide password
    : '(not set)';

  return res.status(200).json({
    storageMode: mode,
    nodeEnv: process.env.NODE_ENV,
    github: {
      tokenPresent: !!ghToken,
      tokenLength: ghToken.length,
      tokenPreview: ghToken ? ghToken.slice(0, 8) + '...' : '(not set)',
      wouldUse: !mongoUri && hasValidToken,
    },
    mongodb: {
      uriPresent: !!mongoUri,
      uriPreview: mongoPreview,
      wouldUse: !!mongoUri,
    },
    diagnosis: !mongoUri && !hasValidToken
      ? '❌ No storage! Set MONGODB_URI in Vercel Environment Variables.'
      : mode === 'mongodb'
      ? '✅ MongoDB mode — products will save to MongoDB.'
      : mode === 'github'
      ? '✅ GitHub mode — products will commit to GitHub repo.'
      : '✅ Local mode — products write to local filesystem.',
  });
}
