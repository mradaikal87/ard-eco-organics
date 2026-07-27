import connectToDatabase from "../../../../lib/mongodb";
import User from "../../../../models/user";

export default async function handler(req, res) {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    await connectToDatabase();

    if (req.method === "GET") {
      const user = await User.findOne({ email }).select("address");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.status(200).json(user.address || null);
    } 
    
    else if (req.method === "PUT") {
      const { address1, address2, city, state, zipCode, country } = req.body;

      if (!address1 || !city || !state || !zipCode || !country) {
        return res.status(400).json({ message: "All required address fields must be provided." });
      }

      const updatedUser = await User.findOneAndUpdate(
        { email },
        {
          $set: {
            address: {
              address1,
              address2,
              city,
              state,
              zipCode,
              country: country || "India",
            }
          }
        },
        { new: true, runValidators: true }
      ).select("address");

      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      return res.status(200).json(updatedUser.address);
    } 
    
    else {
      res.setHeader("Allow", ["GET", "PUT"]);
      return res.status(405).json({ message: `Method ${req.method} Not Allowed` });
    }
  } catch (error) {
    console.error("API Profile Address Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
