import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Quote from "@/models/Quote";
import { getUserFromRequest } from "@/lib/auth";
import { generateQuoteNumber } from "@/lib/utils";

export async function GET(request) {
  try {
    const decoded = getUserFromRequest(request);
    if (!decoded) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const quotes = await Quote.find({ user: decoded.id }).sort({ createdAt: -1 });

    return NextResponse.json({ quotes });
  } catch (err) {
    console.error("Get quotes error:", err);
    return NextResponse.json({ message: "Failed to fetch quotes" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { companyName, contactPerson, email, phone, productRequirement, quantity, budget } = body;

    if (!companyName || !contactPerson || !email || !phone || !productRequirement || !quantity) {
      return NextResponse.json({ message: "Please fill all required fields" }, { status: 400 });
    }

    // Attach to logged-in user if available, otherwise it's a guest RFQ
    const decoded = getUserFromRequest(request);

    const quote = await Quote.create({
      quoteNumber: generateQuoteNumber(),
      user: decoded ? decoded.id : undefined,
      companyName,
      contactPerson,
      email,
      phone,
      productRequirement,
      quantity,
      budget,
    });

    return NextResponse.json(
      { message: "Your quote request has been submitted. Our sales team will contact you shortly.", quote },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create quote error:", err);
    return NextResponse.json({ message: "Failed to submit quote request" }, { status: 500 });
  }
}
