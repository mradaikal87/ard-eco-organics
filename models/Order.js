import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  amount: { type: Number, required: true },
  subtotal: { type: Number },
  shippingCost: { type: Number },
  status: { type: String, required: true },
  date: { type: Date, default: Date.now },
  items: { type: Array, required: true },
  shippingDetails: { type: Object },
  cancelReason: { type: String },
  orderType: { type: String, default: 'Online' },
  paidAmount: { type: Number, default: 0 },
  balanceAmount: { type: Number, default: 0 },
  phone: { type: String },
});

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
