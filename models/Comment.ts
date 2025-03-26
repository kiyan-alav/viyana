import mongoose, { Schema } from "mongoose";
// eslint-disable-next-line @typescript-eslint/no-require-imports
require("@/models/Product");

interface IComment extends Document {
  rate: number;
  commentBody: string;
  email: string;
  product: mongoose.Types.ObjectId;
}

const CommentSchema = new Schema<IComment>(
  {
    rate: {
      type: Number,
      min: 0,
      max: 5,
    },
    commentBody: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
    },
  },
  {
    timestamps: true,
  }
);

const Comment =
  mongoose.models.Comment || mongoose.model<IComment>("Comment", CommentSchema);

export default Comment;
