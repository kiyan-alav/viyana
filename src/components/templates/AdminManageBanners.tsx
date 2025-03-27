"use client";
import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { Select, Selection, SelectItem, useDisclosure } from "@heroui/react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import AdminBannerItem from "@/components/templates/AdminBannerItem";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  getBannerListFromServer,
  postNewBannerToServer,
} from "@/redux/slice/AdminSlice";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";

const imageTypes = [
  { key: "SQUARE", label: "بنر مربع" },
  { key: "RECTANGLE", label: "بنر مستطیل" },
];

function AdminManageBanners() {
  const dispatch = useAppDispatch();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { bannerList } = useAppSelector((state) => state.admin);

  const [link, setLink] = useState("");
  const [type, setType] = useState<Selection>(new Set([]));
  const [bannerImgFile, setBannerImgFile] = useState<string | File | null>(
    null
  );
  const [bannerImgDisplay, setBannerImgDisplay] = useState<
    string | File | null
  >(null);

  const onFileSelectCategoryImage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerImgFile(file);
        setBannerImgDisplay(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitNewBanner = function () {
    const formData = new FormData();

    if (!bannerImgFile || !link || !type) {
      toast.error("لطفا تمامی فیلد ها را پر کنید", TOAST_OPTIONS);
      return;
    }

    formData.append("image", bannerImgFile);
    formData.append("link", link.includes("https") ? link : `https://${link}`);
    formData.append("type", Object.values(type)[0]);

    dispatch(postNewBannerToServer(formData));
  };

  useEffect(() => {
    dispatch(getBannerListFromServer());
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-4">
      <button
        onClick={onOpen}
        className="self-start text-[13px] md:text-sm leading-4 flex items-center gap-2 font-semibold justify-center border-2 border-blue-600 px-4 py-2 rounded text-blue-600 hover:text-white hover:bg-blue-600 transition-colors"
      >
        <Icon icon="mingcute:add-fill" width="20" height="20" />
        اضافه کردن بنر جدید
      </button>
      <div className="flex flex-col gap-8 mt-8">
        <div className="flex flex-col gap-8">
          <h2 className="border-b-3 border-b-palette-50 pb-2 text-lg font-semibold text-palette-50">
            بنر مربع
          </h2>
          <div className="flex flex-wrap gap-8">
            {bannerList
              .filter((banner) => banner.type === "SQUARE")
              .map((banner) => (
                <AdminBannerItem key={banner._id} {...banner} />
              ))}
            {bannerList.filter((banner) => banner.type === "SQUARE").length ===
              0 && (
              <h2 className="text-sm font-semibold mx-auto">
                چیزی برای نمایش وجود ندارد
              </h2>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <h2 className="border-b-3 border-b-palette-50 pb-2 text-lg font-semibold text-palette-50">
            بنر مستطیل
          </h2>
          <div className="flex flex-wrap gap-8">
            {bannerList
              .filter((banner) => banner.type === "RECTANGLE")
              .map((banner) => (
                <AdminBannerItem key={banner._id} {...banner} />
              ))}
            {bannerList.filter((banner) => banner.type === "RECTANGLE")
              .length === 0 && (
              <h2 className="text-sm font-semibold mx-auto">
                چیزی برای نمایش وجود ندارد
              </h2>
            )}
          </div>
        </div>
      </div>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        size="sm"
        onClose={() => {
          setLink("");
          setType(new Set([]));
          setBannerImgFile("");
          setBannerImgDisplay("");
        }}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                ویرایش یا افزودن دسته بندی
              </ModalHeader>
              <ModalBody className="flex flex-col gap-4">
                <Input
                  label="لینک بنر"
                  type="text"
                  value={link}
                  onValueChange={setLink}
                />
                <Select
                  label="نوع بنر"
                  onSelectionChange={setType}
                  selectedKeys={type}
                >
                  {imageTypes.map((type) => (
                    <SelectItem key={type.key}>{type.label}</SelectItem>
                  ))}
                </Select>
                <div className="">
                  {!bannerImgFile && (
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
                  {bannerImgFile && (
                    <div className="border border-solid rounded-lg w-36 h-24 relative">
                      <Image
                        src={bannerImgDisplay as string}
                        alt="category"
                        fill
                        className="rounded-lg"
                      />
                    </div>
                  )}
                  <input
                    type="file"
                    id="cateogory"
                    className="hidden"
                    onChange={onFileSelectCategoryImage}
                  />
                  <div className="mt-2">
                    {bannerImgFile && (
                      <label
                        className="flex items-center gap-1 text-sm text-palette-50 cursor-pointer"
                        htmlFor="cateogory"
                      >
                        جایگزینی بنر
                        <Icon
                          icon="material-symbols:replace-image-outline"
                          width="36"
                          height="36"
                        />
                      </label>
                    )}
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button
                  color="success"
                  onPress={() => {
                    handleSubmitNewBanner();
                    onClose();
                  }}
                  className="text-white"
                >
                  ثبت
                </Button>
                <Button
                  color="danger"
                  onPress={() => {
                    onClose();
                    setLink("");
                    setType(new Set([]));
                    setBannerImgFile("");
                    setBannerImgDisplay("");
                  }}
                >
                  بستن
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}

export default AdminManageBanners;
