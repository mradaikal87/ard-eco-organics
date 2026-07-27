import mongoose from "mongoose";

const SettingSchema = new mongoose.Schema(
  {
    storeName: { type: String, default: "ARD Eco Organics" },
    contactEmail: { type: String, default: "contact@ardeco.com" },
    contactPhone: { type: String, default: "" },
    storeAddress: { type: String, default: "" },
    shippingFlatRate: { type: Number, default: 0 },
    currency: { type: String, default: "INR" },
  },
  { timestamps: true }
);

export default mongoose.models.Setting || mongoose.model("Setting", SettingSchema);
