import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(request, { params }) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const order = await Order.findById(id).populate("user", "name email phone");

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ order });
  } catch (err) {
    console.error("Admin get order error:", err);
    return NextResponse.json({ message: "Failed to fetch order" }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const body = await request.json();

    const allowedUpdates = {};
    if (body.status) allowedUpdates.status = body.status;
    if (body.trackingNumber !== undefined) allowedUpdates.trackingNumber = body.trackingNumber;
    if (body.paymentStatus) allowedUpdates.paymentStatus = body.paymentStatus;

    const order = await Order.findByIdAndUpdate(id, allowedUpdates, { new: true });
    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Order updated", order });
  } catch (err) {
    console.error("Admin update order error:", err);
    return NextResponse.json({ message: "Failed to update order" }, { status: 500 });
  }
}
