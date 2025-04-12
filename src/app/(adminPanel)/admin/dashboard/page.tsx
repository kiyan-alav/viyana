"use client";

export const dynamic = "force-static";

import { Icon } from "@iconify/react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { getDashboardDataFromServer } from "@/redux/slice/AdminSlice";
import AdminDashboardBox from "@/components/templates/AdminDashboardBox";

export default function Dashboard() {
  const { dashboardData } = useAppSelector((state) => state.admin);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getDashboardDataFromServer());
  }, [dispatch]);

  return (
    <div className="grid grid-cols-6 gap-4">
      {dashboardData && (
        <>
          <AdminDashboardBox
            title=" کاربران"
            icon={
              <Icon
                icon="material-symbols:dashboard-rounded"
                width="24"
                height="24"
              />
            }
            value={dashboardData.usersCount}
          />
          <AdminDashboardBox
            title=" سفارشات"
            icon={<Icon icon="lets-icons:order-fill" width="24" height="24" />}
            value={dashboardData.ordersCount}
          />
          <AdminDashboardBox
            title=" محصولات"
            icon={<Icon icon="dashicons:products" width="24" height="24" />}
            value={dashboardData.productsCount}
          />
          <AdminDashboardBox
            title=" دسته بندی ها"
            icon={<Icon icon="dashicons:category" width="24" height="24" />}
            value={dashboardData.categoriesCount}
          />
          <AdminDashboardBox
            title=" نظرات"
            icon={
              <Icon icon="material-symbols:comment" width="24" height="24" />
            }
            value={dashboardData?.commentsCount}
          />
          <AdminDashboardBox
            title=" پیام ها"
            icon={
              <Icon icon="flowbite:messages-solid" width="24" height="24" />
            }
            value={dashboardData?.messagesCount}
          />
        </>
      )}
    </div>
  );
}
