import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { getUserFromRequest } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const material = searchParams.get("material");
    const color = searchParams.get("color");
    const brand = searchParams.get("brand");
    const sort = searchParams.get("sort") || "newest";
    const bestSeller = searchParams.get("bestSeller");
    const newArrival = searchParams.get("newArrival");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "12", 10);

    const query = { isActive: true };

    if (category) query.category = category;
    if (material) query["specifications.material"] = material;
    if (color) query["specifications.color"] = color;
    if (brand) query.brand = brand;
    if (bestSeller === "true") query.isBestSeller = true;
    if (newArrival === "true") query.isNewArrival = true;

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (search) {
      query.$text = { $search: search };
    }

    let sortOption = { createdAt: -1 };
    if (sort === "price_asc") sortOption = { price: 1 };
    if (sort === "price_desc") sortOption = { price: -1 };
    if (sort === "rating") sortOption = { rating: -1 };
    if (sort === "newest") sortOption = { createdAt: -1 };

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find(query).sort(sortOption).skip(skip).limit(limit),
      Product.countDocuments(query),
    ]);

    return NextResponse.json({
      products,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    console.error("Get products error:", err);
    return NextResponse.json({ message: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();

    if (!body.name || !body.sku || !body.category || !body.price) {
      return NextResponse.json(
        { message: "Name, SKU, category and price are required" },
        { status: 400 }
      );
    }

    let slug = slugify(body.name);
    const existingSlug = await Product.findOne({ slug });
    if (existingSlug) {
      slug = `${slug}-${Date.now().toString().slice(-5)}`;
    }

    const product = await Product.create({ ...body, slug });

    return NextResponse.json({ message: "Product created", product }, { status: 201 });
  } catch (err) {
    console.error("Create product error:", err);
    if (err.code === 11000) {
      return NextResponse.json({ message: "SKU already exists" }, { status: 409 });
    }
    return NextResponse.json({ message: "Failed to create product" }, { status: 500 });
  }
}
