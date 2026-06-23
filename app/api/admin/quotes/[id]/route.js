import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Quote from "@/models/Quote";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(request, { params }) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const quote = await Quote.findById(id);

    if (!quote) {
      return NextResponse.json({ message: "Quote not found" }, { status: 404 });
    }

    return NextResponse.json({ quote });
  } catch (err) {
    console.error("Admin get quote error:", err);
    return NextResponse.json({ message: "Failed to fetch quote" }, { status: 500 });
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
    if (body.quotedPrice !== undefined) allowedUpdates.quotedPrice = body.quotedPrice;
    if (body.adminNotes !== undefined) allowedUpdates.adminNotes = body.adminNotes;

    const quote = await Quote.findByIdAndUpdate(id, allowedUpdates, { new: true });
    if (!quote) {
      return NextResponse.json({ message: "Quote not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Quote updated", quote });
  } catch (err) {
    console.error("Admin update quote error:", err);
    return NextResponse.json({ message: "Failed to update quote" }, { status: 500 });
  }
}
