import { getAllProducts, getProductDetails } from "@/services/product.service";
import type { ProductDetailsI } from "@/types/productDetails.type";
import type { productI } from "@/types/product.type";
import ProductDetailsSection from "@/components/products/productDetails/product-details-section";
import ProductInformation from "@/components/products/productDetails/product-information";
import RelatedProducts from "@/components/products/productDetails/related-products";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import ProductSlider from "@/components/products/productDetails/ProductSlider";
export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [response, productsResponse] = await Promise.all([
    getProductDetails(id),
    getAllProducts(),
  ]);
  const product: ProductDetailsI = response.data;
  const products: productI[] = productsResponse.data;
  const relatedProducts = products
    .filter((item) => item._id !== product._id)
    .slice(0, 9);

  return (
    <main className="flex-1 bg-white">
      <div className="container mx-auto px-4">
        <Breadcrumb className="py-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={`/categories/${product.category._id}`}>
                {product.category.name}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {product.subcategory[0] && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href={`/categories/${product.category._id}/${product.subcategory[0]._id}`}
                  >
                    {product.subcategory[0].name}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="max-w-[min(60vw,32rem)] truncate">
                {product.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex flex-col lg:flex-row gap-8 py-6">
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
              <ProductSlider images={product.images} />
            </div>
          </div>
          <div className="lg:w-3/4">
            <ProductDetailsSection product={product} />
          </div>
        </div>
        <ProductInformation product={product} />
        <RelatedProducts products={relatedProducts} />
      </div>
    </main>
  );
}
