import Header from "../modules/Header";
import Footer from "../modules/Footer";
import { cookies } from "next/headers";

export default async function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStorage = await cookies();
  const userToken = cookieStorage.get("accessToken")?.value;

  return (
    <div className="min-h-screen flex flex-col">
      <Header isTokenExist={Boolean(userToken)} />
      <div className="max-w-[1440px] w-full mx-auto my-8 px-8 flex-1">
        {children}
      </div>
      <Footer />
    </div>
  );
}
