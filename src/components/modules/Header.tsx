"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getMeFromServer } from "@/redux/slice/AuthSlice";
import { MAIN_PATH, USER_PANEL_PATH } from "@/routes/path";
import { Badge } from "@heroui/badge";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
} from "@heroui/drawer";
import { useDisclosure } from "@heroui/use-disclosure";
import { User } from "@heroui/user";
import { Icon } from "@iconify/react";
import HorizontalProductCard from "./HorizontalProductCard";
import logo from "@/public/images/logo.png";
import { SelectedProductTypes } from "../templates/ProductDetailsContent";

interface IHeaderProps {
  isTokenExist: boolean;
}

function Header({ isTokenExist }: IHeaderProps) {
  const dispatch = useAppDispatch();
  const {
    isOpen: isOpenSidebar,
    onOpen: onOpenSidebar,
    onClose: onCloseSidebar,
  } = useDisclosure();
  const {
    isOpen: isOpenShoppingCard,
    onOpen: onOpenShoppingCard,
    onClose: onCloseShoppingCard,
  } = useDisclosure();

  const { userInfo } = useAppSelector((state) => state.auth);

  const [productsCount, setProductCount] = useState(0);
  const [productList, setProductList] = useState<SelectedProductTypes[]>([]);

  useEffect(() => {
    if (isTokenExist) {
      dispatch(getMeFromServer());
    }
  }, [dispatch, isTokenExist]);

  useEffect(() => {
    const updateCount = () => {
      const storedProducts = JSON.parse(
        localStorage.getItem("products") || "[]"
      );
      setProductList(storedProducts);
      setProductCount(storedProducts.length);
    };

    updateCount();

    window.addEventListener("productUpdated", updateCount);

    return () => window.removeEventListener("productUpdated", updateCount);
  }, []);

  useEffect(() => {
    if (isOpenShoppingCard) {
      const storedProducts = JSON.parse(
        localStorage.getItem("products") || "[]"
      );
      setProductList(storedProducts);
      setProductCount(storedProducts.length);
    }
  }, [isOpenShoppingCard]);

  return (
    <>
      <div className="bg-white shadow-md py-8 flex items-center justify-around">
        <div className="flex items-center gap-8">
          <div className="w-24">
            <Image src={logo} alt="logo" className="w-full h-full" />
          </div>
          <div className="hidden md:flex md:items-center md:gap-4">
            <Link
              href={MAIN_PATH.home}
              className="transition-all hover:border-b-4 hover:border-b-black hover:font-medium"
            >
              خانه
            </Link>
            <Link
              href={MAIN_PATH.products}
              className="transition-all hover:border-b-4 hover:border-b-black hover:font-medium"
            >
              محصولات
            </Link>
            <Link
              href={MAIN_PATH.contactUs}
              className="transition-all hover:border-b-4 hover:border-b-black hover:font-medium"
            >
              تماس با ما
            </Link>
            <Link
              href={MAIN_PATH.aboutUs}
              className="transition-all hover:border-b-4 hover:border-b-black hover:font-medium"
            >
              درباره ما
            </Link>
          </div>
          <button onClick={onOpenSidebar} className="block md:hidden">
            <Icon
              icon="material-symbols:menu-rounded"
              width="24"
              height="24"
              style={{ color: "#000" }}
            />
          </button>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onOpenShoppingCard}>
            <Badge color="primary" content={productsCount}>
              <span>
                <Icon
                  icon="icon-park-outline:shopping"
                  width="36"
                  height="36"
                  style={{ color: "#000" }}
                />
              </span>
            </Badge>
          </button>
          {userInfo &&
          (userInfo.email || userInfo.firstName || userInfo.lastName) ? (
            <Link href={USER_PANEL_PATH.detailsAccount} className="block">
              <User
                avatarProps={{
                  src: userInfo.avatar,
                }}
                name={`${userInfo.firstName} ${userInfo.lastName}`}
                description={`${userInfo.email.split("@")[0]}`}
              />
            </Link>
          ) : (
            <Link href={MAIN_PATH.auth}>ورود / ثبت نام</Link>
          )}
        </div>
      </div>
      <Drawer
        isOpen={isOpenSidebar}
        size="xs"
        onClose={onCloseSidebar}
        backdrop="blur"
      >
        <DrawerContent>
          {() => (
            <>
              <DrawerHeader className="flex flex-col gap-1"></DrawerHeader>
              <DrawerBody>
                <div className="flex flex-col gap-4">
                  <Link
                    href={MAIN_PATH.home}
                    className="transition-all hover:pr-4 hover:font-medium"
                  >
                    خانه
                  </Link>
                  <Link
                    href={MAIN_PATH.products}
                    className="transition-all hover:pr-4 hover:font-medium"
                  >
                    محصولات
                  </Link>
                  <Link
                    href={MAIN_PATH.contactUs}
                    className="transition-all hover:pr-4 hover:font-medium"
                  >
                    تماس با ما
                  </Link>
                  <Link
                    href={MAIN_PATH.aboutUs}
                    className="transition-all hover:pr-4 hover:font-medium"
                  >
                    درباره ما
                  </Link>
                </div>
              </DrawerBody>
            </>
          )}
        </DrawerContent>
      </Drawer>
      <Drawer
        isOpen={isOpenShoppingCard}
        size="lg"
        onClose={onCloseShoppingCard}
        placement="left"
        backdrop="blur"
      >
        <DrawerContent>
          {() => (
            <>
              <DrawerHeader className="flex flex-col gap-1"></DrawerHeader>
              <DrawerBody className="mt-16">
                {productList.length !== 0 ? (
                  <div className="flex flex-col gap-8">
                    {productList.map((item) => (
                      <HorizontalProductCard key={item.product.id} {...item} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-4 h-full">
                    <div className="w-48">
                      <Image
                        src="/images/not-found-alt.svg"
                        alt="logo"
                        layout="responsive"
                        width={96}
                        height={96}
                        className="w-full h-full"
                      />
                    </div>
                    <h3 className="">سبد خرید خالی است</h3>
                  </div>
                )}
              </DrawerBody>
              <DrawerFooter className="flex justify-center py-12">
                <Link
                  href={MAIN_PATH.shoppingCart}
                  className="bg-slate-900 flex-1 text-white text-center py-4 rounded-lg"
                >
                  مشاهده سبد خرید
                </Link>
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
}

export default Header;
