"use client"
import {Form} from "@heroui/form";
import {Input} from "@heroui/input";
import {Button} from "@heroui/button";
import React, {useEffect, useState} from "react";
import {Icon} from "@iconify/react";
import Image from "next/image";
import Swal from "sweetalert2";
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import {changeAccountInfoToServer} from "@/redux/slice/MyAccountSlice";

function DetailsAccount() {
    const {userInfo} = useAppSelector(state => state.auth)
    const dispatch = useAppDispatch()

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [profileImgFile, setProfileImgFile] = useState<string | File | null>(
        null
    );
    const [profileImgDisplay, setProfileImgDisplay] = useState<
        string | File | null
    >(null);

    const onFileSelectCategoryImage = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImgFile(file);
                setProfileImgDisplay(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const changeAccountInfoHandler = function (e) {
        e.preventDefault()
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
        }).then(async ({value}) => {
            if (value) {
                const formData = new FormData()

                formData.append("firstName", firstName)
                formData.append("lastName", lastName)
                formData.append("phoneNumber", mobile)
                formData.append("email", email)
                formData.append("avatarImg", profileImgFile)

                dispatch(changeAccountInfoToServer({
                    userInfoData: formData,
                    id: userInfo._id
                }))
            }
        });
    }

    useEffect(() => {
        if(userInfo){
            setFirstName(userInfo.firstName)
            setLastName(userInfo.lastName)
            setMobile(userInfo.mobile)
            setEmail(userInfo.email)
            setProfileImgDisplay(userInfo.avatar)
        }
    }, [userInfo]);

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-lg md:text-xl xl:text-2xl font-bold text-palette-50">
                جزئیات حساب
            </h2>
            <Form className="grid grid-cols-2 gap-4" validationBehavior="native" onSubmit={changeAccountInfoHandler}>
                <Input
                    label="نام"
                    labelPlacement="outside"
                    name="oldPassword"
                    type="text"
                    className="col-span-2 md:col-span-1"
                    onValueChange={setFirstName}
                    value={firstName}
                />
                <Input
                    label="نام خانوادگی"
                    labelPlacement="outside"
                    name="oldPassword"
                    type="text"
                    className="col-span-2 md:col-span-1"
                    onValueChange={setLastName}
                    value={lastName}
                />
                <Input
                    label="موبایل"
                    labelPlacement="outside"
                    name="oldPassword"
                    type="text"
                    className="col-span-2 md:col-span-1"
                    onValueChange={setMobile}
                    value={mobile}
                />
                <Input
                    label="ایمیل"
                    labelPlacement="outside"
                    name="oldPassword"
                    type="email"
                    className="col-span-2 md:col-span-1"
                    onValueChange={setEmail}
                    value={email}
                />
                <div className="col-span-2">
                    {!profileImgFile && (
                        <label
                            className="bg-white rounded-lg p-5 pt-6 border border-solid cursor-pointer flex flex-col items-center"
                            htmlFor="cateogory"
                        >
                      <span className="text-lg">
                        <Icon
                            icon="mdi:image-add-outline"
                            width="36"
                            height="36"
                        />
                      </span>
                            <span className="text-medium text-palette-50 mt-2">
                        برای بارگذاری{" "}
                                <span className="text-palette-50">کلیک</span> نمایید
                      </span>
                        </label>
                    )}
                    {profileImgFile && (
                        <div className="border border-solid rounded-lg w-44 h-28 relative">
                            <Image
                                src={profileImgDisplay as string}
                                alt="category"
                                fill
                                className="rounded-lg"
                            />
                        </div>
                    )}
                    <Input
                        type="file"
                        id="cateogory"
                        className="hidden"
                        onChange={onFileSelectCategoryImage}
                    />
                    <div className="mt-2">
                        {profileImgFile && (
                            <label
                                className="flex items-center gap-1 text-sm text-palette-50 cursor-pointer"
                                htmlFor="cateogory"
                            >
                                جایگزینی عکس پروفایل
                                <Icon
                                    icon="material-symbols:replace-image-outline"
                                    width="36"
                                    height="36"
                                />
                            </label>
                        )}
                    </div>
                </div>
                <Button
                    type="submit"
                    className="text-[13px] md:text-sm leading-4 flex items-center cursor-pointer transition ease-in-out duration-300 font-semibold text-center justify-center border-0 border-transparent rounded-md bg-palette-50 text-white px-5 md:px-6 lg:px-8 py-4 md:py-3.5 lg:py-4 hover:text-white hover:bg-gray-600 hover:shadow h-13 mt-8 w-max"
                >
                    ذخیره
                </Button>
            </Form>
        </div>
    );
}

export default DetailsAccount;
