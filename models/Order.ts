import mongoose, {Schema, Types} from "mongoose";

require("@/models/User")

interface IOrder extends Document {
    orderNumber: string,
    user: Types.ObjectId,
    products: { id: string, name: string, price: number }[]
    status: "PENDING" | "ACCEPTED" | "CANCELED"
    totalAmount: number
}

const OrderSchema = new Schema<IOrder>({
    orderNumber: {
        type: String,
        unique: true,
        required: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    products: [
        {
            id: {type: String, required: true},
            name: {type: String, required: true},
            price: {type: Number, required: true},
        }
    ],
    status: {
        type: String,
        enum: ["PENDING", "ACCEPTED", "CANCELED"],
        default: "PENDING"
    },
    totalAmount: {type: Number, required: true},
}, {
    timestamps: true
})

const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema)

export default Order