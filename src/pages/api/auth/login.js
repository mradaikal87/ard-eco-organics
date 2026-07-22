import fs from 'fs';
import path from 'path';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/user';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  const csvPath = path.join(process.cwd(), 'data', 'users.csv');
  let mongoFailed = false;

  try {
    // 1. Try MongoDB First
    await connectToDatabase();
    const user = await User.findOne({ email });
    
    if (user) {
      if (user.password === password) {
        return res.status(200).json({ 
          success: true, 
          message: 'Login successful',
          user: { name: user.name, email: user.email } 
        });
      } else {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
    }
  } catch (error) {
    console.error("MongoDB error during login, falling back to CSV:", error);
    mongoFailed = true;
  }

  // 2. CSV Fallback
  // If we didn't find the user in Mongo (or Mongo failed), check CSV.
  // This helps if they registered during a Mongo outage.
  try {
    const fileData = fs.readFileSync(csvPath, 'utf8');
    const lines = fileData.split('\n');
    
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === '') continue;
      const [name, userEmail, userPassword] = lines[i].split(',');
      if (userEmail === email && userPassword === password) {
        return res.status(200).json({ 
          success: true, 
          message: 'Login successful (Fallback)',
          user: { name, email } 
        });
      }
    }
    
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  } catch (error) {
    return res.status(500).json({ message: 'Error processing login' });
  }
}
