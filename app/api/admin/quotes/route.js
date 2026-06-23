import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Quote from "@/models/Quote";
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

    const quotes = await Quote.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ quotes });
  } catch (err) {
    console.error("Admin get quotes error:", err);
    return NextResponse.json({ message: "Failed to fetch quotes" }, { status: 500 });
  }
}
