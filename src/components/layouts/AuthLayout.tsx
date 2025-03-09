"use client";
import { usePathname, useRouter } from "next/navigation";
import { Tab, Tabs } from "@heroui/tabs";
import { MAIN_PATH } from "@/routes/path";
export default function AuthLayout() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex w-full flex-col">
      <Tabs
        radius="full"
        color="primary"
        variant="light"
        defaultSelectedKey={MAIN_PATH.authEmail}
        selectedKey={pathname}
        onSelectionChange={(key) => router.push(key as string)}
      >
        <Tab key={MAIN_PATH.authEmail} title="ورود با ایمیل"></Tab>
        <Tab
          key={MAIN_PATH.authOtp}
          title="ورود با رمز یکبار مصرف"
          isDisabled
        ></Tab>
        <Tab key={MAIN_PATH.authRegister} title="ثبت نام"></Tab>
      </Tabs>
    </div>
  );
}
