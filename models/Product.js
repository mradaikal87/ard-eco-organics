import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: String,
  Category: String,
  Quantity: Number,
  Description: String,
  Price: Number,
  ProductImage: String,
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
