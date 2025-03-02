import AuthLayout from "@/components/layouts/AuthLayout";
import MainLayout from "@/components/layouts/MainLayout";

function RegisterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MainLayout>
      <AuthLayout />
      <div className="mt-4">{children}</div>
    </MainLayout>
  );
}

export default RegisterLayout;
