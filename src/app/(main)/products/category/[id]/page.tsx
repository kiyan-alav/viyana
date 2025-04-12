import MainLayout from "@/components/layouts/MainLayout";
import ProductsFilter from "@/components/templates/ProductsFilter";
import PublicProductSection from "@/components/templates/PublicProductSection";

async function CategoryProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <MainLayout>
      <div className="grid grid-cols-4 gap-4">
        <ProductsFilter categoryId={id} />
        <div className="col-span-4 md:col-span-3">
          <PublicProductSection categoryId={id} />
        </div>
      </div>
    </MainLayout>
  );
}

export default CategoryProductDetail;
