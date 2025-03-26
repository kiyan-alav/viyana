import mongoose, { Document, Schema } from "mongoose";
// eslint-disable-next-line @typescript-eslint/no-require-imports
require("@/models/Order");

interface IUser extends Document {
  firstName: string;
  lastName: string;
  fullName: string;
  mobile: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
  refreshToken?: string;
  avatar?: string;
  isActive: boolean;
  orders: mongoose.Types.ObjectId;
}

const UserSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
    refreshToken: {
      type: String,
    },
    avatar: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    orders: [
      {
        type: Schema.Types.ObjectId,
        ref: "Order",
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
