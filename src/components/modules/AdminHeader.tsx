import { useAppSelector } from "@/redux/hooks";
import { User } from "@heroui/user";
import { Icon } from "@iconify/react";

interface AdminHeaderProps {
  onOpenSidebar: VoidFunction;
}

function AdminHeader({ onOpenSidebar }: AdminHeaderProps) {
  const { userInfo } = useAppSelector((state) => state.auth);

  return (
    <div className="p-8 flex items-center justify-between border-b">
      <button onClick={onOpenSidebar}>
        <Icon icon="mdi:hamburger-menu" width="32" height="32" />
      </button>
      <div className="ltrClass">
        <User
          avatarProps={{
            src: userInfo?.avatar,
          }}
          description="مدیر سایت"
          name={`${userInfo?.firstName} ${userInfo?.lastName}`}
        />
      </div>
    </div>
  );
}

export default AdminHeader;
