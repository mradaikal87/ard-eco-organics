import fs from 'fs';
import path from 'path';
import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/user';
import sanitizeHtml from 'sanitize-html';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  let { name, email, password, phone, gender } = req.body;

  if (!name || !email || !password || !gender) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  // Sanitize inputs to prevent XSS / NoSQL Injection payloads
  name = sanitizeHtml(name, { allowedTags: [], allowedAttributes: {} }).trim();
  email = sanitizeHtml(email, { allowedTags: [], allowedAttributes: {} }).trim().toLowerCase();
  password = sanitizeHtml(password, { allowedTags: [], allowedAttributes: {} });
  phone = sanitizeHtml(phone || "", { allowedTags: [], allowedAttributes: {} }).trim();
  gender = sanitizeHtml(gender || "", { allowedTags: [], allowedAttributes: {} }).trim();

  // Validate format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  const phoneRegex = /^[0-9]{10}$/; // Assuming 10 digits
  if (phone && !phoneRegex.test(phone)) {
    return res.status(400).json({ message: 'Phone number must be exactly 10 digits' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long' });
  }

  try {
    await connectToDatabase();
    
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user (automatically verified since OTP is disabled)
    user = new User({ 
      name, 
      email, 
      password, 
      phoneNumber: phone,
      gender: gender,
      isVerified: true
    });
    await user.save();

    // Sync to CSV immediately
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

    return res.status(200).json({ 
      success: true, 
      message: 'Account created successfully! You can now log in.'
    });
  } catch (error) {
    console.error("MongoDB error during registration:", error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'User already exists' });
    }
    return res.status(500).json({ message: 'Database error: ' + error.message });
  }
}
