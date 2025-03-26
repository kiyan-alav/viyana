import mongoose, { Schema, Types } from "mongoose";
// eslint-disable-next-line @typescript-eslint/no-require-imports
require("@/models/User");

interface IOrder extends Document {
  user: Types.ObjectId;
  orderNumber: string;
  status: "PENDING" | "ACCEPTED" | "CANCELED";
  items: Types.ObjectId;
  totalQuantity: number;
  totalPrice: number;
}

const OrderSchema = new Schema<IOrder>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    orderNumber: {
      type: String,
      unique: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "CANCELED"],
      default: "PENDING",
    },
    items: [
      {
        type: Schema.Types.ObjectId,
        ref: "OrderItem",
      },
    ],
    totalQuantity: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Order =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
