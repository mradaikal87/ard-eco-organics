import connectToDatabase from "../../../lib/mongodb";
import User from "../../../models/user";
import { getToken } from "next-auth/jwt";

export default async function handler(req, res) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const email = token.email;
  if (!email) {
    return res.status(400).json({ message: "No email in token" });
  }

  try {
    await connectToDatabase();

    if (req.method === "GET") {
      const user = await User.findOne({ email });
      if (!user) return res.status(404).json({ message: "User not found" });
      
      return res.status(200).json({ cart: user.cart || [] });
    }

    if (req.method === "POST") {
      const { cart } = req.body;
      if (!Array.isArray(cart)) {
        return res.status(400).json({ message: "Cart must be an array" });
      }

      const user = await User.findOneAndUpdate(
        { email },
        { $set: { cart: cart } },
        { new: true }
      );

      if (!user) return res.status(404).json({ message: "User not found" });

      return res.status(200).json({ cart: user.cart, message: "Cart updated" });
    }

    return res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("Cart API Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
