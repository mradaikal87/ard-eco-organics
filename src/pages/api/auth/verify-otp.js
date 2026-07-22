import fs from 'fs';
import path from 'path';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/user';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ message: 'Missing email or OTP' });
  }

  try {
    await connectToDatabase();
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'User is already verified' });
    }

    if (!user.otp || user.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    if (user.otpExpires < new Date()) {
      return res.status(400).json({ message: 'OTP has expired. Please register again to get a new OTP.' });
    }

    // OTP is valid and not expired, mark as verified
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    // 2. CSV Sync / Fallback now that they are verified
    const csvPath = path.join(process.cwd(), 'data', 'customer.csv');
    try {
      if (!fs.existsSync(csvPath)) {
        // Create the file with headers if it doesn't exist
        fs.writeFileSync(csvPath, "name,email,password\n", 'utf8');
      }

      const fileData = fs.readFileSync(csvPath, 'utf8');
      const lines = fileData.split('\n');
      
      let exists = false;
      for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim() === '') continue;
        const [, userEmail] = lines[i].split(',');
        if (userEmail === email) {
          exists = true;
          break;
        }
      }

      if (!exists) {
        const newLine = `${user.name},${user.email},${user.password || ''}\n`;
        fs.appendFileSync(csvPath, newLine, 'utf8');
      }
    } catch (csvError) {
      console.error("Failed to sync to CSV, but Mongo succeeded:", csvError);
    }

    return res.status(200).json({ success: true, message: 'Account verified successfully!' });
  } catch (error) {
    console.error("Verification error:", error);
    return res.status(500).json({ message: 'Database error during verification' });
  }
}
