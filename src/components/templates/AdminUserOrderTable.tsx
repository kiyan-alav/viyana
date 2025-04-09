"use client"
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import React, {useEffect, useState} from "react";
import {getUserOrdersListFromServer, orderStatusToServer} from "@/redux/slice/AdminSlice";
import {Table, TableBody, TableCell, TableColumn, TableHeader, TableRow} from "@heroui/table";
import {UserOrderItem} from "@/redux/slice/types/adminSlice.types";
import moment from "jalali-moment";
import {Button} from "@heroui/button";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
} from "@heroui/modal";
import {Chip, Select, Selection, SelectItem, useDisclosure} from "@heroui/react";
import {Icon} from "@iconify/react";
import Swal from "sweetalert2";

const tableColumns = [
    {label: "ردیف", key: "index"},
    {label: "شماره سفارش", key: "orderNumber"},
    {label: "مبلغ پرداخت شده", key: "totalPrice"},
    {label: "تعداد کل", key: "totalQuantity"},
    {label: "تاریخ ثبت سفارش", key: "date"},
    {label: "وضعیت سفارش", key: "status"},
    {label: "تغییر وضعیت سفارش", key: "changeStatus"},
    {label: "", key: "details"},
];

const statusType = [
    {key: "PENDING", label: "در حال پردازش"},
    {key: "ACCEPTED", label: "تایید سفارش"},
    {key: "CANCELED", label: "لغو شده"},
];

type Item = {
    _id: string
    quantity: number
    product: {
        _id: string
        discount: number
        price: number
        title: string
    }
}

function AdminUserOrderTable({id}: { id: string }) {
    const {userOrderList} = useAppSelector(state => state.admin)
    const dispatch = useAppDispatch()

    const {
        isOpen: isOpenOrderInfo,
        onOpen: onOpenOrderInfo,
        onOpenChange: onOpenChangeOrderInfo,
    } = useDisclosure();

    const [orderInfo, setOrderInfo] = useState<Item[]>([])
    const [selectedStatuses, setSelectedStatuses] = useState<Record<string, Selection>>( {});
    const [tempStatusChange, setTempStatusChange] = useState<{
        orderId: string;
        newStatus: "PENDING" | "ACCEPTED" | "CANCELED";
    } | null>(null);



    const orderStatusText = function (status): {
        status: string,
        color: "default" | "primary" | "secondary" | "success" | "warning" | "danger" | undefined
    } {
        switch (status) {
            case "PENDING":
                return {
                    status: "در حال پردازش",
                    color: "warning"
                }
            case "ACCEPTED":
                return {
                    status: "تایید سفارش",
                    color: "success"
                }
            case "CANCELED":
                return {
                    status: "لغو شده",
                    color: "danger"
                }
        }
    }

    function getStatusColor(status: string) {
        switch (status) {
            case "ACCEPTED":
                return "bg-green-100 text-green-700";
            case "CANCELED":
                return "bg-red-100 text-red-700";
            case "PENDING":
            default:
                return "bg-[#f5a524]/50 text-yellow-700";
        }
    }

    function getStatusBgColor(status: string) {
        switch (status) {
            case "ACCEPTED":
                return "bg-green-100";
            case "CANCELED":
                return "bg-red-100";
            case "PENDING":
            default:
                return "bg-[#f5a524]/50";
        }
    }

    const confirmStatusChange = async (orderId: string, newStatus: "PENDING" | "ACCEPTED" | "CANCELED") => {
        Swal.fire({
            title: "آیا از تغییر وضعیت سفارش اطمینان داید؟",
            icon: "warning",
            confirmButtonText: "بله",
            showCancelButton: true,
            cancelButtonText: "خیر",
            customClass: {
                confirmButton: "bg-green-600",
                cancelButton: "bg-red-600",
            },
        }).then(({ value }) => {
            if (value) {
                dispatch(orderStatusToServer({
                    status: newStatus,
                    id: orderId,
                    userId: id
                }))
                setSelectedStatuses((prev) => ({
                    ...prev,
                    [orderId]: new Set([newStatus]),
                }));
            }
        })
    };


    useEffect(() => {
        if (id) {
            dispatch(getUserOrdersListFromServer(id))
        }
    }, [dispatch, id]);

    return (
        <>
            <h2 className="text-lg md:text-xl xl:text-2xl font-bold text-palette-50">
                سفارشات {`${userOrderList[0]?.user.firstName} ${userOrderList[0]?.user.lastName}`}
            </h2>
            <Table
                classNames={{
                    wrapper: "shadow-none",
                    tr: "",
                    td: "px-4 py-5 border-b border-gray-300 text-palette-50 text-sm lg:text-base font-medium",
                    th: "px-4 py-5 font-semibold bg-gray-100 text-palette-50 text-sm lg:text-base",
                }}
            >
                <TableHeader>
                    {tableColumns.map((column) => (
                        <TableColumn key={column.key}>{column.label}</TableColumn>
                    ))}
                </TableHeader>
                <TableBody emptyContent="چیزی برای نمایش وجود ندارد">
                    {userOrderList.map((order: UserOrderItem, idx) => (
                        <TableRow key={order._id}>
                            <TableCell>{idx + 1}</TableCell>
                            <TableCell>{order.orderNumber}</TableCell>
                            <TableCell>{order.totalPrice.toLocaleString("ir-fa")} تومان</TableCell>
                            <TableCell>{order.totalQuantity}</TableCell>
                            <TableCell>{moment(order.createdAt, 'YYYY/MM/DD').locale('fa').format('jD jMMMM jYYYY')}</TableCell>
                            <TableCell>
                                <Chip radius="md"
                                      color={orderStatusText(order.status).color}>{orderStatusText(order.status).status}</Chip>
                            </TableCell>
                            <TableCell>
                                <Select
                                    selectedKeys={selectedStatuses[order._id] || new Set([order.status])}
                                    onSelectionChange={(selected) => {
                                        const newStatus = Array.from(selected)[0] as "PENDING" | "ACCEPTED" | "CANCELED";
                                        setTempStatusChange({ orderId: order._id, newStatus });
                                        confirmStatusChange(order._id, newStatus); // تایید گرفتن از کاربر
                                    }}
                                    classNames={{
                                        trigger: `${getStatusColor(order.status)} data-[hover=true]:${getStatusBgColor(order.status)}`
                                    }}
                                >
                                    {statusType.map((type) => (
                                        <SelectItem key={type.key}>{type.label}</SelectItem>
                                    ))}
                                </Select>
                            </TableCell>
                            <TableCell>
                                <button className="text-blue-600" onClick={() => {
                                    onOpenOrderInfo()
                                    setOrderInfo(order.items)
                                }}>
                                    <Icon icon="mdi:eye" width="24" height="24"/>
                                </button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <Modal isOpen={isOpenOrderInfo} onOpenChange={onOpenChangeOrderInfo}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                جزئیات سفارشات
                            </ModalHeader>
                            <ModalBody className="flex flex-col gap-4">
                                <div className="flex flex-col gap-4">
                                    <h3 className="flex-1 text-palette-50 text-sm lg:text-base font-semibold">
                                        جزئیات اقلام
                                    </h3>
                                    <div className="flex flex-col gap-4">
                                        {
                                            orderInfo?.map(item => <div className="flex items-center">
                                                <h4 className="flex-1 text-palette-50 text-sm lg:text-base font-medium">
                                                    {item.product.title} ({item.quantity}×)
                                                </h4>
                                                <div className="flex flex-col items-end">
                                                    <p className="text-palette-50 text-sm lg:text-base">
                                                        {(item.product.price * item.quantity).toLocaleString("ir-fa")} تومان
                                                    </p>
                                                    <p className="text-palette-50 text-sm lg:text-base">
                                                        {(item.product.price * item.product.discount / 100 * item.quantity).toLocaleString("ir-fa")} تومان تخفیف
                                                    </p>
                                                </div>
                                            </div>)
                                        }
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" onPress={onClose}>
                                    بستن
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </>
    );
}

export default AdminUserOrderTable;