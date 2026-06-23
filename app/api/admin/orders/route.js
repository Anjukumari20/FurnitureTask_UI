import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(request) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const query = {};
    if (status) query.status = status;

    const orders = await Order.find(query).populate("user", "name email").sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (err) {
    console.error("Admin get orders error:", err);
    return NextResponse.json({ message: "Failed to fetch orders" }, { status: 500 });
  }
}
