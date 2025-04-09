"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/table";
import { Button } from "@heroui/button";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Pagination, useDisclosure } from "@heroui/react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect, useState } from "react";
import { getOrderListFromServer } from "@/redux/slice/MyAccountSlice";
import moment from "jalali-moment";
import { OrdersDataItem } from "@/redux/slice/types/myAccount.types";

const tableColumns = [
  { label: "سفارش", key: "order" },
  { label: "تاریخ", key: "date" },
  { label: "وضعیت", key: "status" },
  { label: "جمع کل", key: "total" },
  { label: "", key: "action" },
];

function UserOrdersTable() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const { ordersData } = useAppSelector((state) => state.myAccount);
  const dispatch = useAppDispatch();

  const [order, setOrder] = useState<OrdersDataItem | undefined>();
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(getOrderListFromServer({ page: currentPage }));
  }, [dispatch, currentPage]);

  const orderDataList = (ordersData?.data ?? []) as OrdersDataItem[];

  return (
    <>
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
          {orderDataList.map((order) => (
            <TableRow key={order._id}>
              <TableCell>{order.orderNumber}</TableCell>
              <TableCell>
                {moment(order.createdAt, "YYYY/MM/DD")
                  .locale("fa")
                  .format("jD jMMMM jYYYY")}
              </TableCell>
              <TableCell>
                {order.status === "PENDING"
                  ? "در انتظار تایید"
                  : order.status === "ACCEPTED"
                  ? "تایید شده"
                  : "رد شده"}
              </TableCell>
              <TableCell>{`${order.totalPrice.toLocaleString(
                "ir-fa"
              )} تومان برای ${order.totalQuantity} کالا`}</TableCell>
              <TableCell>
                <Button
                  onPress={() => {
                    onOpen();
                    setOrder(order);
                  }}
                  className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer transition ease-in-out duration-300 font-semibold text-center justify-center border-0 border-transparent rounded-md bg-palette-50 text-white px-4 py-2.5 hover:text-white hover:bg-gray-600 hover:shadow w-max"
                >
                  مشاهده
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="ltrClass my-8 flex justify-center">
        <Pagination
          color="primary"
          page={currentPage}
          total={ordersData?.totalPage as number}
          onChange={setCurrentPage}
        />
      </div>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="lg">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                جزئیات سفارش
              </ModalHeader>
              <ModalBody className="flex flex-col gap-4">
                <div className="flex items-center">
                  <h3 className="flex-1 text-palette-50 text-sm lg:text-base font-semibold">
                    شماره سفارش
                  </h3>
                  <p className="text-palette-50 text-sm lg:text-base font-medium">
                    {order?.orderNumber}
                  </p>
                </div>
                <div className="flex items-center">
                  <h3 className="flex-1 text-palette-50 text-sm lg:text-base font-semibold">
                    تاریخ پرداخت
                  </h3>
                  <p className="text-palette-50 text-sm lg:text-base font-medium">
                    {moment(order?.createdAt, "YYYY/MM/DD")
                      .locale("fa")
                      .format("jD jMMMM jYYYY")}
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="flex-1 text-palette-50 text-sm lg:text-base font-semibold">
                    جزئیات اقلام
                  </h3>
                  <div className="flex flex-col gap-4">
                    {order?.items.map((item) => (
                      <div className="flex items-center" key={item._id}>
                        <h4 className="flex-1 text-palette-50 text-sm lg:text-base font-medium">
                          {item.product.title} ({item.quantity}×)
                        </h4>
                        <div className="flex flex-col items-end">
                          <p className="text-palette-50 text-sm lg:text-base">
                            {(
                              item.product.price * item.quantity
                            ).toLocaleString("ir-fa")}{" "}
                            تومان
                          </p>
                          <p className="text-palette-50 text-sm lg:text-base">
                            {(
                              ((item.product.price * item.product.discount) /
                                100) *
                              item.quantity
                            ).toLocaleString("ir-fa")}{" "}
                            تومان تخفیف
                          </p>
                        </div>
                      </div>
                    ))}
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

export default UserOrdersTable;
