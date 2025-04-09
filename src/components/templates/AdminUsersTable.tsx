"use client";
import {
    Table,
    TableBody,
    TableCell,
    TableColumn,
    TableHeader,
    TableRow,
} from "@heroui/table";
import {Icon} from "@iconify/react";
import Swal from "sweetalert2";
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import {useEffect} from "react";
import {banUserToServer, getUserListFromServer} from "@/redux/slice/AdminSlice";
import {UserItem} from "@/redux/slice/types/adminSlice.types";
import moment from "jalali-moment";
import Link from "next/link";
import {ADMIN_PANEL_PATH} from "@/routes/path";

const tableColumns = [
    {label: "ردیف", key: "index"},
    {label: "کاربر", key: "user"},
    {label: "ایمیل", key: "email"},
    {label: "موبایل", key: "mobile"},
    {label: "تاریخ ثبت نام", key: "date"},
    {label: "", key: "action"},
];

function AdminUsersTable() {
    const {userList} = useAppSelector(state => state.admin)
    const dispatch = useAppDispatch()

    const banUserHandler = function (id: string, isActive: boolean) {
        Swal.fire({
            title: !isActive ? "آیا از مسدود کردن کاربر مورد نظر اطمینان دارید؟" : "آیا از رفع مسدودیت کاربر مورد نظر اطمینان دارید؟",
            icon: "warning",
            confirmButtonText: "بله",
            showCancelButton: true,
            cancelButtonText: "خیر",
            customClass: {
                confirmButton: "bg-green-600",
                cancelButton: "bg-red-600",
            },
        }).then(({value}) => {
            if (value) {
                dispatch(banUserToServer(id))
            }
        });
    };

    useEffect(() => {
        dispatch(getUserListFromServer())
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
                <TableBody emptyContent="چیزی برای نمایش وجود ندارد">
                    {userList.map((user: UserItem, idx) => (
                        <TableRow key={user._id}>
                            <TableCell>{idx + 1}</TableCell>
                            <TableCell>{`${user.firstName} ${user.lastName}`}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.mobile}</TableCell>
                            <TableCell>{moment(user.createdAt, 'YYYY/MM/DD').locale('fa').format('jD jMMMM jYYYY')}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-4">
                                    <Link
                                        href={ADMIN_PANEL_PATH.userOrders(user._id)}
                                        className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer font-semibold text-center justify-center border-0 border-transparent text-slate-600"
                                    >
                                        <Icon
                                            icon="icon-park-outline:shopping"
                                            width="24"
                                            height="24"
                                        />
                                    </Link>
                                    {
                                        user.role !== "ADMIN" && <button
                                            onClick={() => banUserHandler(user._id, user.isActive)}
                                            className={`text-[13px] md:text-sm leading-4 flex items-center cursor-pointer font-semibold text-center justify-center border-0 border-transparent ${!user.isActive ? "text-green-600" : "text-red-600"}`}
                                        >
                                            {
                                                !user.isActive ? <Icon icon="ri:user-fill" width="24" height="24"/> :
                                                    <Icon icon="mingcute:user-x-fill" width="24" height="24"/>
                                            }
                                        </button>
                                    }
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    );
}

export default AdminUsersTable;
