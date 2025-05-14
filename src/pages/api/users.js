import connectToDatabase from "../../../lib/mongodb";
import User from "../../../models/user";

export default async function handler(req, res) {
  await connectToDatabase();

  if (req.method === "POST") {
    try {
      const {
        name,
        email,
        gender,
        dateOfBirth,
        profilePicture,
        phoneNumber,
        address1,
        address2,
        city,
        state,
        zipCode,
        country,
        latitude,
        longitude,
      } = req.body;

      // Ensure all required address fields are present
      if (!address1 || !city || !state || !zipCode || !country) {
        return res
          .status(400)
          .json({ error: "All required address fields must be provided." });
      }

      // ✅ Check if email already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res
          .status(400)
          .json({ error: "Email already exists. Please use another." });
      }

      const newUser = new User({
        name,
        email,
        gender,
        dateOfBirth,
        profilePicture,
        phoneNumber,
        address: {
          address1,
          address2,
          city,
          state,
          zipCode,
          country,
        },
        latitude: latitude || null,
        longitude: longitude || null,
      });

      await newUser.save();

      return res
        .status(201)
        .json({ message: "User created successfully", user: newUser });
    } catch (error) {
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map(err => err.message);
        return res.status(400).json({ error: messages.join(", ") });
      }

      return res
        .status(500)
        .json({ error: error.message || "Failed to create user" });
    }
  }

  if (req.method === "GET") {
    try {
      const users = await User.find();
      return res.status(200).json(users);
    } catch (error) {
      return res
        .status(500)
        .json({ error: error.message || "Failed to fetch users" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
