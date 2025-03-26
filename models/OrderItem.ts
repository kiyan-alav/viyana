import mongoose, { Schema } from "mongoose";
// eslint-disable-next-line @typescript-eslint/no-require-imports
require("@/models/Product");

interface IOrderItem extends Document {
  product: mongoose.Types.ObjectId;
  name: string;
  price: number;
  quantity: number;
}

const OrderItemSchema = new Schema<IOrderItem>({
  product: {
    type: Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
});

const OrderItem =
  mongoose.models.OrderItem ||
  mongoose.model<IOrderItem>("OrderItem", OrderItemSchema);

export default OrderItem;
