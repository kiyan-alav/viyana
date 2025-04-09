import connectToDB from "@/configs/db";
import User from "@/models/User";
import Product from "@/models/Product";
import Category from "@/models/Category";
import Comment from "@/models/Comment";
import Message from "@/models/Message";
import Order from "@/models/Order";

export async function GET() {
  try {
    await connectToDB();
    const entitiesCount = {
      usersCount: await User.countDocuments(),
      productsCount: await Product.countDocuments(),
      categoriesCount: await Category.countDocuments(),
      commentsCount: await Comment.countDocuments(),
      messagesCount: await Message.countDocuments(),
      ordersCount: await Order.countDocuments(),
    };

    return Response.json({ data: entitiesCount }, { status: 200 });
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
