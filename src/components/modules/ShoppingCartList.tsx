"use client";
import React, {useEffect, useState} from "react";
import {SelectedProductTypes} from "@/components/templates/ProductDetailsContent";
import Image from "next/image";
import {Icon} from "@iconify/react";
import Swal from "sweetalert2";
import {toast} from "react-toastify";
import {TOAST_OPTIONS} from "@/utils/Toast";
import {useAppDispatch} from "@/redux/hooks";
import {applyOrderToServer} from "@/redux/slice/MainSlice";

function ShoppingCartList() {
    const dispatch = useAppDispatch()

    const [selectedProducts, setSelectedProducts] = useState<SelectedProductTypes[]>([]);
    const [isInitialLoad, setIsInitialLoad] = useState(true);

    const calculateTotalPrice = () => {
        return selectedProducts.reduce(
            (result, item) => {
                const price = item.product.price;
                const discount = item.product.discount || 0;
                const quantity = item.quantity;

                const totalOriginal = price * quantity;
                const totalWithDiscount = price * (1 - discount / 100) * quantity;
                const discountAmount = totalOriginal - totalWithDiscount;

                result.totalOriginalPrice += totalOriginal;
                result.totalDiscount += discountAmount;
                result.totalFinalPrice += totalWithDiscount;

                return result;
            },
            {
                totalOriginalPrice: 0,
                totalDiscount: 0,
                totalFinalPrice: 0,
            }
        );
    };

    const handleIncrease = (productId: string) => {
        setSelectedProducts((prev) =>
            prev.map((item) =>
                item.product.id === productId
                    ? {...item, quantity: item.quantity + 1}
                    : item
            )
        );
        window.dispatchEvent(new Event("productUpdated"));
        toast.success("سبد خرید آپدیت شد", TOAST_OPTIONS);
    };

    const handleDecrease = (productId: string) => {
        setSelectedProducts((prev) =>
            prev
                .map((item) =>
                    item.product.id === productId
                        ? {...item, quantity: item.quantity - 1}
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
        window.dispatchEvent(new Event("productUpdated"));
        toast.success("سبد خرید آپدیت شد", TOAST_OPTIONS);
    };

    const handleRemove = (productId: string) => {
        Swal.fire({
            title: "آیا مطمئنی؟",
            text: "این محصول از سبد خرید حذف می‌شود.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "بله، حذفش کن",
            cancelButtonText: "بی‌خیال",
        }).then((result) => {
            if (result.isConfirmed) {
                setSelectedProducts((prev) =>
                    prev.filter((item) => item.product.id !== productId)
                );
                Swal.fire({
                    title: "حذف شد!",
                    text: "محصول با موفقیت حذف شد.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false,
                });
            }
        });
    };

    const handleAddOrder= function (){
        const orderData = selectedProducts.map(item => ({product: item.product.id, quantity: item.quantity}))

        Swal.fire({
            title: "آیا از ثبت سفارش اطمینان دارید؟",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "بله",
            cancelButtonText: "بی‌خیال",
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(applyOrderToServer(orderData))
                localStorage.setItem("products", "[]")
                window.dispatchEvent(new Event("productUpdated"));
                setSelectedProducts([]);
            }
        });
    }

    useEffect(() => {
        const storedProduct = JSON.parse(localStorage.getItem("products") || "[]");
        setSelectedProducts(storedProduct);
        setIsInitialLoad(false);
    }, []);

    useEffect(() => {
        if (!isInitialLoad) {
            localStorage.setItem("products", JSON.stringify(selectedProducts));
        }
    }, [selectedProducts]);

    return (
        <>
            <div className="flex flex-col gap-4 my-8">
                {selectedProducts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-gray-500 py-12">
                        <Icon icon="mdi:cart-off" width="64" height="64"/>
                        <p className="mt-4 text-lg font-medium">سبد خرید شما خالی است</p>
                        <p className="text-sm mt-1">برای افزودن محصولات، به فروشگاه بازگردید.</p>
                    </div>
                ) : (
                    selectedProducts.map((item) => (
                        <div
                            key={item.product.id}
                            className="flex items-center justify-between border rounded-xl p-4 shadow-sm bg-white relative"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-20 h-20 relative rounded-lg overflow-hidden border">
                                    <Image
                                        src={item.product.image}
                                        alt="product image"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">
                                        {item.product.title}
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {item.product.price.toLocaleString("ir-fa")} تومان
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="flex items-center border rounded-md overflow-hidden h-10">
                                    <button
                                        onClick={() => handleDecrease(item.product.id)}
                                        className="w-10 h-full flex items-center justify-center text-gray-700 hover:bg-palette-50"
                                    >
                                        <Icon icon="ic:outline-minus" width="20" height="20"/>
                                    </button>
                                    <span className="w-10 text-center text-gray-800 font-semibold">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => handleIncrease(item.product.id)}
                                        className="w-10 h-full flex items-center justify-center text-gray-700 hover:bg-palette-50"
                                    >
                                        <Icon icon="ic:outline-plus" width="20" height="20"/>
                                    </button>
                                </div>

                                <button
                                    onClick={() => handleRemove(item.product.id)}
                                    className="text-red-500 hover:text-red-600 transition"
                                    title="حذف محصول"
                                >
                                    <Icon
                                        icon="ic:outline-delete-outline"
                                        width="24"
                                        height="24"
                                    />
                                </button>
                            </div>
                        </div>
                    ))
                )}

            </div>

            <div className="w-full max-w-sm mx-auto bg-white rounded-2xl shadow-lg p-6 space-y-4 text-right mt-8">
                <div className="flex justify-between items-center border-b pb-2">
                    <p className="text-gray-600">مجموع کل</p>
                    <p className="text-gray-800 font-bold">
                        {calculateTotalPrice().totalOriginalPrice.toLocaleString("ir-fa")} تومان
                    </p>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                    <p className="text-gray-600">مجموع تخفیفات</p>
                    <p className="text-red-500 font-bold">
                        {calculateTotalPrice().totalDiscount.toLocaleString("ir-fa")} تومان
                    </p>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-gray-600">قیمت نهایی</p>
                    <p className="text-green-600 font-extrabold text-lg">
                        {calculateTotalPrice().totalFinalPrice.toLocaleString("ir-fa")} تومان
                    </p>
                </div>
            </div>
            <div className="w-full max-w-sm mx-auto bg-white rounded-2xl p-6 space-y-4 text-right mt-4">
                <button onClick={handleAddOrder} className="p-6 bg-green-600 rounded-lg text-white w-full">ثبت سفاری</button>
            </div>
        </>
    );
}

export default ShoppingCartList;
