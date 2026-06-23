import mongoose from "mongoose";

const QuoteSchema = new mongoose.Schema(
  {
    quoteNumber: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // null if guest

    companyName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },

    productRequirement: { type: String, required: true },
    quantity: { type: Number, required: true },
    budget: { type: String },
    boqFile: { type: String }, // path to uploaded BOQ file, if any

    status: {
      type: String,
      enum: [
        "submitted",
        "under_review",
        "quotation_prepared",
        "negotiation",
        "approved",
        "converted_to_order",
        "rejected",
      ],
      default: "submitted",
    },

    quotedPrice: { type: Number },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Quote || mongoose.model("Quote", QuoteSchema);
