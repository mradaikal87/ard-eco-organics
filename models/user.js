import mongoose from "mongoose";

const AddressSchema = new mongoose.Schema({
  address1: { type: String, required: true },
  address2: { type: String },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  country: { type: String, required: true },
});

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Optional to allow OAuth or legacy users
  resetToken: { type: String },
  resetTokenExpiry: { type: Date },
  profilePicture: { type: String },
  gender: { type: String, required: false },
  dateOfBirth: { type: Date, required: false },
  phoneNumber: { type: String, required: false },
  address: { type: AddressSchema, required: false },
  latitude: { type: Number },
  longitude: { type: Number },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  cart: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  lastLogin: { type: Date },
  isVerified: { type: Boolean, default: false },
  otp: { type: String },
  otpExpires: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model("User", UserSchema, "customerlogin");