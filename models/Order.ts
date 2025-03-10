import mongoose, {Schema, Types} from "mongoose";
require("@/models/User");

interface IOrder extends Document {
    orderNumber: string;
    user: Types.ObjectId;
    products: { product: Types.ObjectId; quantity: number }[];
    status: "PENDING" | "ACCEPTED" | "CANCELED";
    totalAmount: number;
}

const OrderSchema = new Schema<IOrder>(
    {
        orderNumber: {
            type: String,
            unique: true,
        },
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        products: [
            {
                product: {
                    type: Schema.Types.ObjectId,
                    ref: "Product",
                    required: true,
                },
                quantity: {
                    type: Number,
                    required: true,
                    default: 1,
                },
            },
        ],
        status: {
            type: String,
            enum: ["PENDING", "ACCEPTED", "CANCELED"],
            default: "PENDING",
        },
        totalAmount: {type: Number, required: true},
    },
    {
        timestamps: true,
    }
);

const Order =
    mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
