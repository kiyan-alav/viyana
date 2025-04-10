import connectToDB from "@/configs/db";
import {cookies} from "next/headers";
import {verifyAccessToken} from "@/utils/auth";
import Product from "@/models/Product";
import Order from "@/models/Order";
import mongoose from "mongoose";
import User from "@/models/User";

interface ITokenPayload {
    id: string;
}

export async function POST(req: Request) {
    try {
        await connectToDB();
        const cookieStore = await cookies();

        const accessToken = cookieStore.get("accessToken")?.value as string;
        if (!accessToken) {
            return Response.json(
                {message: "خطا در عملیات احراز هویت"},
                {status: 400}
            );
        }

        const decoded = verifyAccessToken(accessToken) as ITokenPayload;
        if (!decoded?.id) {
            return Response.json({message: "توکن معتبر نیست"}, {status: 400});
        }

        const userId = decoded.id;
        const user = await User.findById(userId);
        if (!user || !user.isActive) {
            return Response.json(
                {message: "حساب کاربری شما غیرفعال شده است"},
                {status: 403}
            );
        }

        const body = await req.json();
        const {items} = body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return Response.json(
                {message: "آیتم‌های سفارش نامعتبر هستند"},
                {status: 400}
            );
        }

        let totalPrice = 0;
        let totalQuantity = 0;

        const populatedProducts = await Promise.all(
            items.map(async (item: { product: string; quantity: number }) => {
                const foundedProduct = await Product.findById(item.product);
                if (!foundedProduct) {
                    throw new Error("محصولی با این شناسه یافت نشد");
                }

                if (foundedProduct.stock < item.quantity) {
                    throw new Error(`موجودی محصول ${foundedProduct.title} کافی نیست`);
                }

                let itemTotal = 0;

                if (
                    typeof foundedProduct.discount === "number" &&
                    foundedProduct.discount > 0
                ) {
                    const discountedPrice =
                        foundedProduct.price * (1 - foundedProduct.discount / 100);
                    itemTotal = discountedPrice * item.quantity;
                } else {
                    itemTotal = foundedProduct.price * item.quantity;
                }

                totalPrice += itemTotal;
                totalQuantity += item.quantity;

                foundedProduct.stock -= item.quantity;
                await foundedProduct.save();

                return {
                    product: foundedProduct._id,
                    quantity: item.quantity,
                };
            })
        );

        totalPrice = Math.floor(totalPrice);

        const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        const newOrder = await Order.create({
            user: new mongoose.Types.ObjectId(userId),
            orderNumber,
            items: populatedProducts,
            totalQuantity,
            totalPrice,
        });

        await User.findOneAndUpdate(
            {_id: userId},
            {
                $push: {
                    orders: newOrder._id,
                },
            }
        );

        return Response.json(
            {message: "سفارش با موفقیت ثبت شد"},
            {status: 201}
        );
    } catch (e) {
        return Response.json({message: e}, {status: 500});
    }
}
