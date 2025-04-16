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
import { Chip, Pagination, useDisclosure } from "@heroui/react";
import { Icon } from "@iconify/react";
import Swal from "sweetalert2";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect, useState } from "react";
import {
  acceptCommentToServer,
  getCommentListFromServer,
  rejectCommentToServer,
} from "@/redux/slice/AdminSlice";
import moment from "moment-jalaali";
import { CommentItem } from "@/redux/slice/types/adminSlice.types";

moment.loadPersian({ usePersianDigits: false });

const tableColumns = [
  { label: "ردیف", key: "index" },
  { label: "فرستنده", key: "sender" },
  { label: "محصول", key: "product" },
  { label: "امتیاز", key: "rate" },
  { label: "تاریخ ارسال", key: "date" },
  { label: "", key: "action" },
];

function AdminCommentTable() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const { commentList } = useAppSelector((state) => state.admin);
  const dispatch = useAppDispatch();

  const [commentBody, setCommentBody] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const approveCommentHandler = function (id: string) {
    Swal.fire({
      title: "آیا از تایید نظر مورد نظر اطمینان دارید؟",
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
        dispatch(acceptCommentToServer(id));
      }
    });
  };

  const rejectCommentHandler = function (id: string) {
    Swal.fire({
      title: "آیا از رد نظر مورد نظر اطمینان دارید؟",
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
        dispatch(rejectCommentToServer(id));
      }
    });
  };

  useEffect(() => {
    dispatch(getCommentListFromServer({ page: currentPage }));
  }, [dispatch, currentPage]);

  const commentData = (commentList?.data ?? []) as CommentItem[];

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
          {commentData.map((comment, index) => (
            <TableRow key={comment._id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{`${comment.user?.firstName} ${comment.user?.lastName}`}</TableCell>
              <TableCell>{`${comment.product?.title ?? ""} ${
                comment.product?.category.name ?? ""
              }`}</TableCell>
              <TableCell>
                <div className="flex flex-row-reverse justify-center">
                  {Array.from({ length: 5 }, (_, index) => {
                    const starIndex = index + 1;

                    return (
                      <Icon
                        key={starIndex}
                        icon="material-symbols:star"
                        className={`${
                          starIndex <= comment.rate
                            ? "text-palette-500"
                            : "text-palette-600"
                        }`}
                        width={20}
                        height={20}
                      />
                    );
                  })}
                </div>
              </TableCell>
              <TableCell>
                {moment(comment.createdAt).format("jD jMMMM jYYYY")}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      setCommentBody(comment.commentBody);
                      onOpen();
                    }}
                    className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer font-semibold text-center justify-center border-0 border-transparent text-blue-600"
                  >
                    <Icon icon="mdi:eye" width="24" height="24" />
                  </button>
                  {comment.status === "PENDING" && (
                    <>
                      <button
                        onClick={() => approveCommentHandler(comment._id)}
                        className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer font-semibold text-center justify-center border-0 border-transparent text-green-600"
                      >
                        <Icon
                          icon="material-symbols:check-rounded"
                          width="36"
                          height="36"
                        />
                      </button>
                      <button
                        onClick={() => rejectCommentHandler(comment._id)}
                        className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer font-semibold text-center justify-center border-0 border-transparent text-red-600"
                      >
                        <Icon icon="maki:cross" width="24" height="24" />
                      </button>
                    </>
                  )}
                  {comment.status === "ACCEPTED" && (
                    <Chip color="success">تایید شده</Chip>
                  )}
                  {comment.status === "REJECTED" && (
                    <Chip color="danger">رد شده</Chip>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="ltrClass my-8 flex justify-center">
        <Pagination
          color="primary"
          page={currentPage}
          total={commentList?.totalPage as number}
          onChange={setCurrentPage}
        />
      </div>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="sm">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                متن پیام
              </ModalHeader>
              <ModalBody className="flex flex-col gap-4">
                <p className="text-palette-50 text-sm lg:text-base font-medium">
                  {commentBody}
                </p>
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

export default AdminCommentTable;
