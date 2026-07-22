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
  
  const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  const expiry = Date.now() + 1000 * 60 * 60; // 1 hour expiry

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
      return res.status(200).json({ success: true, message: 'If email exists, a reset link was sent.' });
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

    const resetLink = `http://${req.headers.host}/reset-password?token=${token}`;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Reset Your Password`,
      html: `
        <h3>Password Reset Request</h3>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <p><a href="${resetLink}">${resetLink}</a></p>
        <p>If you did not request this, please ignore this email.</p>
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
