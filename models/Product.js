import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: String,
  Category: String,
  Quantity: Number,
  Description: String,
  Price: Number,
  Weight: Number,
  Slug: String,
  ProductImage: String,
});

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
