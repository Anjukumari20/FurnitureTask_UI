/**
 * Seed script - populates the database with an admin user and sample products.
 * Run with: node scripts/seed.js
 */
require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("MONGODB_URI not found in .env.local");
  process.exit(1);
}

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, lowercase: true },
    password: String,
    phone: String,
    role: { type: String, enum: ["customer", "corporate", "admin"], default: "customer" },
    companyName: String,
    addresses: [Object],
    wishlist: [mongoose.Schema.Types.ObjectId],
  },
  { timestamps: true }
);

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    slug: { type: String, unique: true },
    sku: { type: String, unique: true },
    brand: String,
    category: String,
    supplier: String,
    description: String,
    features: [String],
    specifications: Object,
    costPrice: Number,
    price: Number,
    discountPrice: Number,
    moq: Number,
    leadTime: String,
    images: [String],
    stock: Number,
    isBestSeller: Boolean,
    isNewArrival: Boolean,
    isActive: Boolean,
    rating: Number,
    numReviews: Number,
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

const sampleProducts = [
  {
    name: "ErgoMax Mesh Chair with Headrest",
    slug: "ergomax-mesh-chair-with-headrest",
    sku: "FB-CHR-001",
    brand: "FurniBiz",
    category: "Office Chairs",
    supplier: "In-House",
    description:
      "The ErgoMax Mesh Chair is designed for all-day comfort with breathable mesh back support, adjustable lumbar support, and a reclining mechanism. Perfect for long working hours.",
    features: [
      "Breathable mesh backrest",
      "Adjustable lumbar support",
      "360-degree swivel",
      "Height adjustable armrests",
      "Heavy-duty gas lift cylinder",
    ],
    specifications: { material: "Mesh", color: "Black", dimensions: "65 x 65 x 110-120 cm", weight: "14 kg" },
    costPrice: 5500,
    price: 7999,
    discountPrice: 0,
    moq: 2,
    leadTime: "3-5 days",
    images: ["/images/products/placeholder.jpg"],
    stock: 150,
    isBestSeller: true,
    isNewArrival: false,
    isActive: true,
    rating: 4.6,
    numReviews: 32,
  },
  {
    name: "Modular Workstation (2 Seater)",
    slug: "modular-workstation-2-seater",
    sku: "FB-WS-002",
    brand: "FurniBiz",
    category: "Workstations",
    supplier: "In-House",
    description:
      "Space-saving modular workstation for two, with integrated cable management and privacy partitions. Ideal for growing teams and open-plan offices.",
    features: ["Integrated cable management", "Privacy partition panel", "Scratch-resistant laminate top", "Powder-coated steel frame"],
    specifications: { material: "Engineered Wood + Metal", color: "Walnut", dimensions: "240 x 120 x 75 cm", weight: "55 kg" },
    costPrice: 18000,
    price: 24999,
    discountPrice: 0,
    moq: 1,
    leadTime: "5-7 days",
    images: ["/images/products/placeholder.jpg"],
    stock: 60,
    isBestSeller: true,
    isNewArrival: false,
    isActive: true,
    rating: 4.4,
    numReviews: 18,
  },
  {
    name: "Executive Table (1800 x 900 mm)",
    slug: "executive-table-1800x900",
    sku: "FB-DSK-003",
    brand: "FurniBiz",
    category: "Desks",
    supplier: "In-House",
    description:
      "A premium executive desk with a large work surface, built-in drawers, and a modesty panel. Designed to make a statement in any office.",
    features: ["3 lockable drawers", "Cable management grommets", "Scratch and heat resistant top", "Modesty panel"],
    specifications: { material: "MDF with Veneer Finish", color: "Dark Oak", dimensions: "180 x 90 x 75 cm", weight: "70 kg" },
    costPrice: 11000,
    price: 15499,
    discountPrice: 13999,
    moq: 1,
    leadTime: "5-7 days",
    images: ["/images/products/placeholder.jpg"],
    stock: 40,
    isBestSeller: true,
    isNewArrival: true,
    isActive: true,
    rating: 4.7,
    numReviews: 21,
  },
  {
    name: "3 Door Storage Cabinet",
    slug: "3-door-storage-cabinet",
    sku: "FB-STG-004",
    brand: "FurniBiz",
    category: "Storage Cabinets",
    supplier: "In-House",
    description:
      "Durable 3-door storage cabinet with adjustable shelves, ideal for filing, supplies, and general office storage. Lockable for added security.",
    features: ["Adjustable shelves", "Lockable doors", "Anti-rust powder coating", "Stackable design"],
    specifications: { material: "Powder-Coated Steel", color: "Grey", dimensions: "120 x 45 x 185 cm", weight: "48 kg" },
    costPrice: 6800,
    price: 9499,
    discountPrice: 0,
    moq: 1,
    leadTime: "4-6 days",
    images: ["/images/products/placeholder.jpg"],
    stock: 80,
    isBestSeller: true,
    isNewArrival: false,
    isActive: true,
    rating: 4.3,
    numReviews: 14,
  },
  {
    name: "Visitor Chair - Back",
    slug: "visitor-chair-back",
    sku: "FB-CHR-005",
    brand: "FurniBiz",
    category: "Visitor Chairs",
    supplier: "In-House",
    description:
      "Sturdy and comfortable visitor chair with cushioned seat and back, designed for reception areas and meeting rooms.",
    features: ["Cushioned seat and back", "Chrome-plated legs", "Stackable design", "Easy to clean fabric"],
    specifications: { material: "Fabric", color: "Navy Blue", dimensions: "55 x 55 x 85 cm", weight: "6 kg" },
    costPrice: 2200,
    price: 3499,
    discountPrice: 0,
    moq: 4,
    leadTime: "3-5 days",
    images: ["/images/products/placeholder.jpg"],
    stock: 200,
    isBestSeller: false,
    isNewArrival: true,
    isActive: true,
    rating: 4.2,
    numReviews: 9,
  },
  {
    name: "Standing Desk Converter - Electric",
    slug: "standing-desk-converter-electric",
    sku: "FB-DSK-006",
    brand: "FurniBiz",
    category: "Standing Desks",
    supplier: "Direct Supplier",
    description:
      "Electric height-adjustable standing desk converter that sits on top of your existing desk. Memory presets for quick height changes.",
    features: ["Electric height adjustment", "3 memory presets", "Dual monitor support", "Quiet motor operation"],
    specifications: { material: "Steel + MDF", color: "Black", dimensions: "100 x 60 cm", weight: "22 kg" },
    costPrice: 9500,
    price: 13999,
    discountPrice: 11999,
    moq: 1,
    leadTime: "7-10 days",
    images: ["/images/products/placeholder.jpg"],
    stock: 25,
    isBestSeller: false,
    isNewArrival: true,
    isActive: true,
    rating: 4.5,
    numReviews: 6,
  },
  {
    name: "Conference Table - 8 Seater",
    slug: "conference-table-8-seater",
    sku: "FB-CNF-007",
    brand: "FurniBiz",
    category: "Conference Tables",
    supplier: "In-House",
    description:
      "Elegant 8-seater conference table designed for boardrooms and meeting spaces, with built-in cable management.",
    features: ["Built-in cable management ports", "Premium veneer finish", "Sturdy metal base", "Scratch resistant top"],
    specifications: { material: "Veneer + Metal", color: "Espresso", dimensions: "280 x 120 x 75 cm", weight: "95 kg" },
    costPrice: 32000,
    price: 42999,
    discountPrice: 0,
    moq: 1,
    leadTime: "10-14 days",
    images: ["/images/products/placeholder.jpg"],
    stock: 15,
    isBestSeller: false,
    isNewArrival: false,
    isActive: true,
    rating: 4.8,
    numReviews: 11,
  },
  {
    name: "2-Seater Office Sofa",
    slug: "2-seater-office-sofa",
    sku: "FB-SFA-008",
    brand: "FurniBiz",
    category: "Office Sofas",
    supplier: "In-House",
    description:
      "Comfortable 2-seater sofa for reception and waiting areas, upholstered in durable leatherette.",
    features: ["Leatherette upholstery", "High-density foam cushions", "Solid wood frame", "Easy maintenance"],
    specifications: { material: "Leatherette", color: "Tan Brown", dimensions: "140 x 75 x 80 cm", weight: "38 kg" },
    costPrice: 14500,
    price: 19999,
    discountPrice: 0,
    moq: 1,
    leadTime: "7-10 days",
    images: ["/images/products/placeholder.jpg"],
    stock: 30,
    isBestSeller: false,
    isNewArrival: false,
    isActive: true,
    rating: 4.4,
    numReviews: 8,
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB:", MONGODB_URI);

  // Create admin user if not exists
  const adminEmail = "admin@furnibiz.com";
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "FurniBiz Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    });
    console.log("✓ Admin user created -> email: admin@furnibiz.com | password: Admin@123");
  } else {
    console.log("- Admin user already exists, skipping.");
  }

  // Insert sample products if collection is empty
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany(sampleProducts);
    console.log(`✓ Inserted ${sampleProducts.length} sample products.`);
  } else {
    console.log(`- Products collection already has ${productCount} documents, skipping insert.`);
  }

  console.log("\nSeed complete! You can now run: npm run dev");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
