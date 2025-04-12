export const dynamic = "force-dynamic";

import MainLayout from "@/components/layouts/MainLayout";
import MainContent from "@/components/templates/MainBanner";
import ProductSection from "@/components/templates/ProductSection";
import Services from "@/components/templates/Services";
import { MAIN_PATH } from "@/routes/path";
import AdsBanner from "@/components/templates/AdsBanner";

export default async function Home() {
  let initialData = { data: { discountProduct: [], newestProduct: [] } };

  try {
    const response = await fetch(`${process.env.SERVER_API_URL}/api/initial`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.statusText}`);
    }

    initialData = await response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
  }

  return (
    <>
      <MainLayout>
        <MainContent />
        {initialData.data.discountProduct && (
          <ProductSection
            data={initialData.data.discountProduct}
            title="محصولات تخفیف دار"
            link={MAIN_PATH.products}
          />
        )}
        <div className="mb-12 lg:mb-14 xl:mb-16 pb-0.5 lg:pb-1 xl:pb-0 h-48">
          <AdsBanner />
        </div>
        {initialData.data.newestProduct && (
          <ProductSection
            data={initialData.data.newestProduct}
            title="محصولات جدید"
            link={MAIN_PATH.products}
          />
        )}
        <Services />
      </MainLayout>
    </>
  );
}
