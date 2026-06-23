import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    sku: { type: String, required: true, unique: true },
    brand: { type: String, default: "FurniBiz" },
    category: { type: String, required: true }, // e.g. "Office Chairs"
    supplier: { type: String, default: "In-House" },

    description: { type: String, default: "" },
    features: [{ type: String }],
    specifications: {
      material: String,
      color: String,
      dimensions: String, // e.g. "120 x 60 x 75 cm"
      weight: String,
    },

    costPrice: { type: Number, default: 0 },
    price: { type: Number, required: true }, // selling price
    discountPrice: { type: Number, default: 0 }, // optional sale price
    moq: { type: Number, default: 1 }, // minimum order quantity
    leadTime: { type: String, default: "3-5 days" },

    images: [{ type: String }], // paths like /images/products/chair-1.jpg
    stock: { type: Number, default: 100 },

    isBestSeller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },

    rating: { type: Number, default: 4.5 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProductSchema.index({ name: "text", description: "text", category: "text" });

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
