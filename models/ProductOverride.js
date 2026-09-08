import mongoose from 'mongoose';

/**
 * ProductOverride stores admin-managed product data on Vercel (serverless).
 * Since the filesystem is read-only on Vercel, updates from the admin panel
 * are saved here. These overrides are merged with the base markdown data when
 * products are loaded.
 */
const ProductOverrideSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    filePath: { type: String },       // relative repo path, e.g. src/_product/Coconut Oil/250ml.md
    title: String,
    category: String,
    weight: String,
    featuredImage: String,
    price: mongoose.Schema.Types.Mixed,
    mrp: mongoose.Schema.Types.Mixed,
    stock: mongoose.Schema.Types.Mixed,
    content: String,
    metaTitle: String,
    metaDescription: String,
    metaKeyword: String,
    tag: String,
    sortOrder: Number,
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.ProductOverride ||
  mongoose.model('ProductOverride', ProductOverrideSchema);
