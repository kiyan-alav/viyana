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
import { useDisclosure } from "@heroui/react";
import { Icon } from "@iconify/react";
import Swal from "sweetalert2";
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import {useEffect, useState} from "react";
import {deleteMessageOfServer, getMessageListFromServer} from "@/redux/slice/AdminSlice";
import moment from "moment-jalaali";

const tableColumns = [
  { label: "ردیف", key: "index" },
  { label: "فرستنده", key: "sender" },
  { label: "ایمیل", key: "email" },
  { label: "تاریخ ارسال", key: "date" },
  { label: "موضوع", key: "title" },
  { label: "", key: "action" },
];

const rows = [
  {
    index: 1,
    sender: "کیان علوی",
    email: "test@test.com",
    date: "25 دی 1403",
    title: "موضعو 1",
  },
  {
    index: 2,
    sender: "کیاوش علوی",
    email: "test@test.com",
    date: "25 دی 1403",
    title: "موضعو 2",
  },
];

moment.loadPersian({ usePersianDigits: false });

function AdminMessagesTable() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const dispatch = useAppDispatch()
  const {messageList} = useAppSelector(state => state.admin)

  const [messageBody, setMessageBody] = useState("")

  const deleteMessageHandler = function (id: string) {
    Swal.fire({
      title: "آیا میخواهید پیام مورد نظر را از لیست حذف کنید؟",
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
        dispatch(deleteMessageOfServer(id))
      }
    });
  };

  useEffect(() => {
    dispatch(getMessageListFromServer())
  }, [dispatch]);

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
        <TableBody>
          {messageList.map((message, idx) => (
            <TableRow key={idx}>
              <TableCell>{idx + 1}</TableCell>
              <TableCell>{message.sender ? message.sender : "-"}</TableCell>
              <TableCell>{message.email}</TableCell>
              <TableCell>{moment(message.createdAt).format("jD jMMMM jYYYY")}</TableCell>
              <TableCell>{message.title  ? message.title : "-"}</TableCell>
              <TableCell>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      onOpen()
                      setMessageBody(message.text  ? message.text : "-")
                    }}
                    className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer font-semibold text-center justify-center border-0 border-transparent text-blue-600"
                  >
                    <Icon icon="mdi:eye" width="24" height="24" />
                  </button>
                  <button
                    onClick={() => deleteMessageHandler(message._id)}
                    className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer font-semibold text-center justify-center border-0 border-transparent text-red-600"
                  >
                    <Icon icon="mdi:trash" width="24" height="24" />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="sm" onClose={() => {
        setMessageBody("")
      }}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                متن پیام
              </ModalHeader>
              <ModalBody className="flex flex-col gap-4">
                <p className="text-palette-50 text-sm lg:text-base font-medium">
                  {messageBody}
                </p>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" onPress={() => {
                  onClose()
                  setMessageBody("")
                }}>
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

export default AdminMessagesTable;
