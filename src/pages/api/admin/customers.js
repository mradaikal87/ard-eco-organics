import connectToDatabase from '../../../../lib/mongodb';
import User from '../../../../models/user';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    await connectToDatabase();
    
    // Fetch all customers, exclude password for security
    const customers = await User.find({}).select('-password -resetToken -otp').sort({ createdAt: -1 });
    
    return res.status(200).json(customers);
  } catch (error) {
    console.error("Error fetching customers:", error);
    return res.status(500).json({ message: 'Error fetching customers' });
  }
}
