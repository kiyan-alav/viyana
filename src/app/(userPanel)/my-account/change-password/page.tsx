"use client";
import {useState} from "react";
import {Form} from "@heroui/form";
import {Input} from "@heroui/input";
import {Button} from "@heroui/button";
import {Icon} from "@iconify/react";
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import Swal from "sweetalert2";
import {changePasswordAccountToServer} from "@/redux/slice/MyAccountSlice";
import {logoutUserToServer} from "@/redux/slice/AuthSlice";
import {MAIN_PATH} from "@/routes/path";
import {useRouter} from "next/navigation";

function ChangePassword() {
    const {userInfo} = useAppSelector(state => state.auth)
    const dispatch = useAppDispatch()

    const router = useRouter()

    const [isVisibleCurrentPassword, setIsVisibleCurrentPassword] = useState(false);
    const [isVisibleNewPassword, setIsVisibleNewPassword] = useState(false);

    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")

    const currentPasswordToggleVisibility = () =>
        setIsVisibleCurrentPassword((prev) => !prev);
    const newPasswordToggleVisibility = () =>
        setIsVisibleNewPassword((prev) => !prev);

    const handleChangePasswordAccount = function (e){
        e.preventDefault();
        Swal.fire({
            title: "آیا از تایید رمز عبور جدید اطمینان داید؟",
            icon: "warning",
            confirmButtonText: "بله",
            showCancelButton: true,
            cancelButtonText: "خیر",
            customClass: {
                confirmButton: "bg-green-600",
                cancelButton: "bg-red-600",
            },
        }).then(async  ({ value }) => {
            if (value) {
                const statusCode = await dispatch(
                    changePasswordAccountToServer({
                        currentPassword, newPassword, id: userInfo._id
                    })
                ).unwrap();

                if(statusCode === 200){
                    const status = await dispatch(logoutUserToServer()).unwrap();
                    if (status === 200) {
                        router.replace(MAIN_PATH.authEmail);
                    }
                }
            }
        });
    }

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-lg md:text-xl xl:text-2xl font-bold text-palette-50">
                تغییر رمز عبور
            </h2>
            <Form className="w-full max-w-lg" validationBehavior="native" onSubmit={handleChangePasswordAccount}>
                <Input
                    isRequired
                    errorMessage="رمز عبور فعلی الزامی است"
                    label="رمز عبور فعلی"
                    labelPlacement="outside"
                    name="currentPassword"
                    type={isVisibleCurrentPassword ? "text" : "password"}
                    endContent={
                        <button
                            className="focus:outline-none text-palette-600"
                            type="button"
                            onClick={currentPasswordToggleVisibility}
                        >
                            {isVisibleCurrentPassword ? (
                                <Icon icon="mdi:eye-off" width="24" height="24"/>
                            ) : (
                                <Icon icon="mdi:eye" width="24" height="24"/>
                            )}
                        </button>
                    }
                    onValueChange={setCurrentPassword}
                    value={currentPassword}
                />
                <Input
                    isRequired
                    errorMessage="رمز عبور جدید"
                    label="رمز عبور جدید"
                    labelPlacement="outside"
                    name="newPassword"
                    type={isVisibleNewPassword ? "text" : "password"}
                    endContent={
                        <button
                            className="focus:outline-none text-palette-600"
                            type="button"
                            onClick={newPasswordToggleVisibility}
                        >
                            {isVisibleNewPassword ? (
                                <Icon icon="mdi:eye-off" width="24" height="24"/>
                            ) : (
                                <Icon icon="mdi:eye" width="24" height="24"/>
                            )}
                        </button>
                    }
                    onValueChange={setNewPassword}
                    value={newPassword}
                />
                <Button
                    type="submit"
                    className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer transition ease-in-out duration-300 font-semibold text-center justify-center border-0 border-transparent rounded-md bg-palette-50 text-white px-5 md:px-6 lg:px-8 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-gray-600 hover:shadow h-13 mt-8"
                >
                    تغییر رمز عبور
                </Button>
            </Form>
        </div>
    );
}

export default ChangePassword;
