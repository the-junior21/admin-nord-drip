import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb"; // adjust path
import Order from "@/models/order"; 
  // your mongoose schema

// Update order status
export async function PUT(req,context) {
  try {
    await connectDB();
    const { id } = await context.params;
    const body = await req.json();
    const { status } = body;

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, order });
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
