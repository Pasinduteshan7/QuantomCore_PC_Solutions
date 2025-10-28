import mongoose from "mongoose";

const CartItemSchema = new mongoose.Schema(
  {
    itemCode: { type: String, required: true, index: true }, // used to merge duplicates
    name: { type: String, required: true },
    unitPrice: { type: Number, required: true },             // numeric LKR (e.g., 285000)
    quantity: { type: Number, default: 1, min: 1 },
    image: { type: String },
  },
  { timestamps: true }
);

// Computed fields (virtuals) for responses
CartItemSchema.virtual("totalPrice").get(function () {
  return this.unitPrice * this.quantity;
});
CartItemSchema.set("toJSON", { virtuals: true });
CartItemSchema.set("toObject", { virtuals: true });

export default mongoose.model("CartItem", CartItemSchema);
