import MainLayout from "@/components/layouts/MainLayout";
import ProductDetailsContent from "@/components/templates/ProductDetailsContent";

async function ProductDetail({params}: { params: { id: string } }) {
    const {id} = await params

    return (
        <MainLayout>
            <ProductDetailsContent productId={id}/>
        </MainLayout>
    );
}

export default ProductDetail;
