"use client";
import React, {FormEvent, useState} from "react";
import Image from "next/image";
import {Input, Textarea} from "@heroui/input";
import {Button} from "@heroui/button";
import {Form} from "@heroui/form";
import {Icon} from "@iconify/react";
import {CommentProductData} from "@/redux/slice/types/mainSlice.types";
import Swal from "sweetalert2";
import {useAppDispatch} from "@/redux/hooks";
import {sendCommentToServer} from "@/redux/slice/MainSlice";

interface CommentSectionProps {
    commentData: CommentProductData[]
    productId: string
}

function CommentSection({commentData, productId}: CommentSectionProps) {
    const dispatch = useAppDispatch()

    const [rating, setRating] = useState(0);
    const [commentBody, setCommentBody] = useState("")
    const [email, setEmail] = useState("")
    const [hover, setHover] = useState(0);

    const handleMouseEnter = function (index: number) {
        setHover(index);
    };

    const handleMouseLeave = function () {
        setHover(0);
    };

    const handleClick = function (index: number) {
        setRating(index);
    };

    const handleAddNewComment = function (e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        Swal.fire({
            title: "آیا از ثبت نظر خود اطمینان داید؟",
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
                dispatch(sendCommentToServer({
                    commentBody: commentBody,
                    rate: rating,
                    email: email,
                    productId: productId
                }));
                setRating(0)
                setCommentBody("")
                setEmail("")
                setHover(0)
            }
        });
    }

    return (
        <div className="flex flex-col gap-8">
            <Form
                className="w-full grid grid-cols-2 gap-4"
                validationBehavior="native"
                onSubmit={handleAddNewComment}
            >
                <div className="flex items-center gap-1 ltrClass col-span-2">
                    {Array.from({length: 5}, (_, index) => {
                        const starIndex = index + 1;

                        return (
                            <Icon
                                key={starIndex}
                                icon="material-symbols:star"
                                className={`cursor-pointer transition duration-200 ${
                                    starIndex <= (hover || rating)
                                        ? "text-palette-500"
                                        : "text-palette-600"
                                }`}
                                width={24}
                                height={24}
                                onMouseEnter={() => handleMouseEnter(starIndex)}
                                onMouseLeave={handleMouseLeave}
                                onClick={() => handleClick(starIndex)}
                            />
                        );
                    })}
                </div>
                <Textarea
                    className="col-span-2 font-semibold"
                    labelPlacement="outside"
                    label="متن"
                    isRequired
                    errorMessage="لطفا نظر خود را وارد کنید"
                    classNames={{
                        inputWrapper: "h-max",
                    }}
                    onValueChange={setCommentBody}
                    value={commentBody}
                />
                <Input
                    isRequired
                    errorMessage="لطفا ایمیل خود را وارد کنید"
                    label="ایمیل"
                    labelPlacement="outside"
                    name="email"
                    type="email"
                    className="col-span-2 font-semibold"
                    onValueChange={setEmail}
                    value={email}
                />
                <Button
                    type="submit"
                    variant="solid"
                    className="bg-palette-50 text-white w-1/4 py-4 px-8 font-bold"
                >
                    ارسال نظر
                </Button>
            </Form>
            <hr/>
            <div className="flex flex-col gap-8">
                {
                    commentData.map(comment => <div className="flex flex-col gap-4" key={comment._id}>
                        <div className="flex justify-between">
                            <div className="flex gap-2 items-center">
                                <div className="w-10 h-10 rounded-full overflow-hidden relative">
                                    <Image
                                        src={comment.user.avatar ?? ""}
                                        alt="logo"
                                        fill
                                        className="overflow-hidden"
                                    />
                                </div>
                                <h3 className="text-sm">{`${comment.user.firstName} ${comment.user.lastName}`}</h3>
                            </div>
                            <div className="flex items-center">
                                {Array.from({length: 5 - comment.rate}, (_, index) => {
                                    const starIndex = index + 1;

                                    return (
                                        <Icon
                                            key={starIndex}
                                            icon="material-symbols:star"
                                            className={`text-palette-600`}
                                            width={20}
                                            height={20}
                                        />
                                    );
                                })}
                                {Array.from({length: comment.rate}, (_, index) => {
                                    const starIndex = index + 1;

                                    return (
                                        <Icon
                                            key={starIndex}
                                            icon="material-symbols:star"
                                            className={`text-palette-500`}
                                            width={20}
                                            height={20}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                        <p className="text-sm">
                            {comment.commentBody}
                        </p>
                    </div>)
                }
            </div>
        </div>
    );
}

export default CommentSection;
