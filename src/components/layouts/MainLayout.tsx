import Header from "../modules/Header";
import Footer from "../modules/Footer";
import {getUserData} from "@/utils/serverHelpers";

export default async function MainLayout({
                                             children,
                                         }: Readonly<{
    children: React.ReactNode;
}>) {
    const response = await getUserData();
    const data = response?.data

    return (
        <div className="min-h-screen flex flex-col">
            <Header email={data?.email} lastName={data?.lastName} firstName={data?.firstName}/>
            <div className="max-w-[1440px] w-full mx-auto my-8 px-8 flex-1">
                {children}
            </div>
            <Footer/>
        </div>
    );
}
