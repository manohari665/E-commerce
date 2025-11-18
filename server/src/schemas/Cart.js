import mongoose from 'mongoose';

const CartItemSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, default: 1 },
    totalPrice: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('CartItem', CartItemSchema);
