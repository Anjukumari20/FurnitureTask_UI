import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    image: String,
    price: Number,
    qty: Number,
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [OrderItemSchema],

    shippingAddress: {
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
      country: String,
      phone: String,
    },

    paymentMethod: { type: String, enum: ["razorpay", "cod"], default: "cod" },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    razorpayOrderId: String,
    razorpayPaymentId: String,

    itemsTotal: Number,
    shippingFee: { type: Number, default: 0 },
    gst: { type: Number, default: 0 },
    grandTotal: Number,

    status: {
      type: String,
      enum: [
        "order_received",
        "payment_verified",
        "supplier_assigned",
        "po_generated",
        "fulfillment",
        "shipped",
        "delivered",
        "cancelled",
      ],
      default: "order_received",
    },

    trackingNumber: String,
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
