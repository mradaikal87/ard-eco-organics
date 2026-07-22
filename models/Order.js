import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, required: true },
  date: { type: Date, default: Date.now },
  items: { type: Array, required: true }, // Store as array of objects
});

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
