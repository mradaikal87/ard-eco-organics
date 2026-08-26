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
  const hasValidToken =
    ghToken.length > 10 &&
    !ghToken.includes('your_') &&
    !ghToken.startsWith('ghp_your');

  let mode = 'none';
  if (process.env.NODE_ENV !== 'production') mode = 'local';
  else if (hasValidToken) mode = 'github';
  else if (process.env.MONGODB_URI) mode = 'mongodb';

  return res.status(200).json({
    storageMode: mode,
    nodeEnv: process.env.NODE_ENV,
    hasGithubToken: !!ghToken,
    githubTokenLength: ghToken.length,
    githubTokenPreview: ghToken ? ghToken.slice(0, 6) + '...' : '(not set)',
    hasMongoUri: !!process.env.MONGODB_URI,
    githubRepo: process.env.GITHUB_REPO || 'mradaikal87/ard-eco-organics',
    githubBranch: process.env.GITHUB_BRANCH || 'main',
  });
}
