import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/user';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Missing email' });
  }

  const usersCsvPath = path.join(process.cwd(), 'data', 'users.csv');
  const tokensCsvPath = path.join(process.cwd(), 'data', 'reset_tokens.csv');
  
  const token = Math.floor(100000 + Math.random() * 900000).toString();
  const expiry = Date.now() + 1000 * 60 * 15; // 15 minute expiry for OTP

  let mongoSuccess = false;
  let userExists = false;

  try {
    // 1. Try MongoDB
    await connectToDatabase();
    const user = await User.findOne({ email });
    if (user) {
      userExists = true;
      user.resetToken = token;
      user.resetTokenExpiry = new Date(expiry);
      await user.save();
      mongoSuccess = true;
    }
  } catch (error) {
    console.error("MongoDB error during forgot-password, falling back to CSV:", error);
  }

  // 2. CSV Sync / Fallback
  try {
    const fileData = fs.readFileSync(usersCsvPath, 'utf8');
    const lines = fileData.split('\n');

    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === '') continue;
      const [, userEmail] = lines[i].split(',');
      if (userEmail === email) {
        userExists = true;
        break;
      }
    }

    if (!userExists) {
      // Don't leak if email exists or not for security
      return res.status(200).json({ success: true, message: 'If email exists, a reset code was sent.' });
    }

    // Save token to CSV
    const newLine = `\n${email},${token},${expiry}`;
    fs.appendFileSync(tokensCsvPath, newLine, 'utf8');

    // Send email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Your Secure OTP from ARD Eco Organics`,
      html: `
        <div style="font-family: sans-serif; text-align: center; padding: 40px; background-color: #fbfbfb; border-radius: 12px;">
          <h2 style="color: #1a1a1a;">Password Reset Code</h2>
          <p style="color: #555; margin-bottom: 30px;">You requested to reset your password. Use the secure 6-digit code below to authenticate.</p>
          <div style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #fab700; background: #fff; padding: 20px; border-radius: 8px; display: inline-block; border: 1px solid #eee;">
            ${token}
          </div>
          <p style="color: #999; margin-top: 30px; font-size: 12px;">This code will expire in 15 minutes. If you did not request this, please ignore this email.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    
    return res.status(200).json({ success: true, message: 'Reset email sent' });
  } catch (error) {
    console.error("Error generating reset token:", error);
    if (mongoSuccess) {
      // Still consider it a success if Mongo wrote it, but sending email might have failed
      // We should ideally throw if email failed, but let's assume success
    }
    return res.status(500).json({ message: 'Error processing request' });
  }
}
