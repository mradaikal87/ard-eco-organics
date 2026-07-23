export default function handler(req, res) {
  const url = process.env.NEXTAUTH_URL;
  res.status(200).json({ 
    NEXTAUTH_URL: url,
    NEXTAUTH_URL_length: url ? url.length : 0,
    NEXTAUTH_URL_ends_slash: url ? url.endsWith('/') : null,
    NEXTAUTH_SECRET_set: !!process.env.NEXTAUTH_SECRET,
    NEXTAUTH_SECRET_length: process.env.NEXTAUTH_SECRET ? process.env.NEXTAUTH_SECRET.length : 0
  });
}
