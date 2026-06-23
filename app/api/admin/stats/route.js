import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import Product from "@/models/Product";
import Quote from "@/models/Quote";
import User from "@/models/User";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(request) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const [totalProducts, totalOrders, totalUsers, pendingQuotes, revenueAgg, recentOrders] =
      await Promise.all([
        Product.countDocuments(),
        Order.countDocuments(),
        User.countDocuments({ role: { $ne: "admin" } }),
        Quote.countDocuments({ status: { $in: ["submitted", "under_review"] } }),
        Order.aggregate([
          { $match: { paymentStatus: "paid" } },
          { $group: { _id: null, total: { $sum: "$grandTotal" } } },
        ]),
        Order.find().sort({ createdAt: -1 }).limit(5).populate("user", "name"),
      ]);

    const revenue = revenueAgg[0]?.total || 0;

    return NextResponse.json({
      stats: {
        totalProducts,
        totalOrders,
        totalUsers,
        pendingQuotes,
        revenue,
      },
      recentOrders,
    });
  } catch (err) {
    console.error("Admin stats error:", err);
    return NextResponse.json({ message: "Failed to fetch stats" }, { status: 500 });
  }
}
