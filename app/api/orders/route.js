import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { getUserFromRequest } from "@/lib/auth";
import { generateOrderNumber } from "@/lib/utils";

export async function GET(request) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const orders = await Order.find({ user: decoded.id }).sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (err) {
    console.error("Get orders error:", err);
    return NextResponse.json({ message: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded) {
      return NextResponse.json({ message: "Please log in to place an order" }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();
    const { items, shippingAddress, paymentMethod, razorpayOrderId, razorpayPaymentId } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    }
    if (!shippingAddress || !shippingAddress.line1 || !shippingAddress.city || !shippingAddress.pincode) {
      return NextResponse.json({ message: "Shipping address is incomplete" }, { status: 400 });
    }

    // Re-validate items & prices server-side against DB
    const productIds = items.map((i) => i.productId);
    const products = await Product.find({ _id: { $in: productIds } });
    const productMap = new Map(products.map((p) => [p._id.toString(), p]));

    const orderItems = [];
    let itemsTotal = 0;

    for (const item of items) {
      const product = productMap.get(item.productId);
      if (!product) continue;
      const price = product.discountPrice > 0 ? product.discountPrice : product.price;
      const qty = Math.max(item.qty, product.moq || 1);
      itemsTotal += price * qty;
      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images?.[0] || "",
        price,
        qty,
      });
    }

    if (orderItems.length === 0) {
      return NextResponse.json({ message: "No valid items in cart" }, { status: 400 });
    }

    const gst = Math.round(itemsTotal * 0.18);
    const shippingFee = itemsTotal > 5000 ? 0 : 199;
    const grandTotal = itemsTotal + gst + shippingFee;

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      user: decoded.id,
      items: orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || "cod",
      paymentStatus: paymentMethod === "razorpay" ? "paid" : "pending",
      razorpayOrderId,
      razorpayPaymentId,
      itemsTotal,
      gst,
      shippingFee,
      grandTotal,
      status: paymentMethod === "razorpay" ? "payment_verified" : "order_received",
    });

    return NextResponse.json({ message: "Order placed successfully", order }, { status: 201 });
  } catch (err) {
    console.error("Create order error:", err);
    return NextResponse.json({ message: "Failed to place order" }, { status: 500 });
  }
}
