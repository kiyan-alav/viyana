import MainLayout from "@/components/layouts/MainLayout";
import ProductsFilter from "@/components/templates/ProductsFilter";
import PublicProductSection from "@/components/templates/PublicProductSection";

function Products() {
  return (
    <MainLayout>
      <div className="grid grid-cols-4 gap-4">
        <ProductsFilter />
        <div className="col-span-4 md:col-span-3">
          <PublicProductSection />
        </div>
      </div>
    </MainLayout>
  );
}

export default Products;
