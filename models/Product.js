import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: String,
  Category: String,
  Quantity: Number,
  Description: String,
  Price: Number,
  weight: String,
  slug: String,
  ProductImage: String,
});

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
