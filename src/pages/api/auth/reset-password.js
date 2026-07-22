import fs from 'fs';
import path from 'path';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/user';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { token, password } = req.body;
  if (!token || !password) {
    return res.status(400).json({ message: 'Missing token or password' });
  }

  const tokensCsvPath = path.join(process.cwd(), 'data', 'reset_tokens.csv');
  const usersCsvPath = path.join(process.cwd(), 'data', 'users.csv');
  
  let emailToReset = null;
  let mongoSuccess = false;

  try {
    // 1. Try MongoDB
    await connectToDatabase();
    const user = await User.findOne({ resetToken: token });
    
    if (user) {
      if (new Date() > user.resetTokenExpiry) {
        return res.status(400).json({ message: 'Token expired' });
      }
      emailToReset = user.email;
      user.password = password;
      user.resetToken = undefined;
      user.resetTokenExpiry = undefined;
      await user.save();
      mongoSuccess = true;
    }
  } catch (error) {
    console.error("MongoDB error during reset-password, falling back to CSV:", error);
  }

  // 2. CSV Sync / Fallback
  try {
    if (!emailToReset) {
      // Find token in CSV if not found in Mongo
      const tokenData = fs.readFileSync(tokensCsvPath, 'utf8');
      const tokenLines = tokenData.split('\n');

      for (let i = 1; i < tokenLines.length; i++) {
        if (tokenLines[i].trim() === '') continue;
        const [email, savedToken, expiry] = tokenLines[i].split(',');
        if (savedToken === token) {
          if (Date.now() > parseInt(expiry)) {
            return res.status(400).json({ message: 'Token expired' });
          }
          emailToReset = email;
          break;
        }
      }
    }

    if (!emailToReset) {
      return res.status(400).json({ message: 'Invalid token' });
    }

    // Update user password in CSV
    const userData = fs.readFileSync(usersCsvPath, 'utf8');
    const userLines = userData.split('\n');
    let updatedUsers = [];

    for (let i = 0; i < userLines.length; i++) {
      if (userLines[i].trim() === '') continue;
      if (i === 0) {
        updatedUsers.push(userLines[i]); // Header
        continue;
      }
      
      const [name, userEmail, oldPassword] = userLines[i].split(',');
      if (userEmail === emailToReset) {
        updatedUsers.push(`${name},${userEmail},${password}`);
      } else {
        updatedUsers.push(userLines[i]);
      }
    }

    fs.writeFileSync(usersCsvPath, updatedUsers.join('\n') + '\n', 'utf8');

    return res.status(200).json({ success: true, message: 'Password updated' });
  } catch (error) {
    console.error("Error resetting password:", error);
    if (mongoSuccess) {
      return res.status(200).json({ success: true, message: 'Password updated (DB only)' });
    }
    return res.status(500).json({ message: 'Error processing request' });
  }
}
