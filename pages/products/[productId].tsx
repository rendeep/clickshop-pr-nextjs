import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { Check, Star, Truck, RotateCcw, ShoppingCart } from "lucide-react";
import ProductPurchaseControls from "@/components/ProductPurchaseControls";
import ProductGrid from "@/components/ProductGrid";
import PageBackButton from "@/components/PageBackButton";
import PageLoadingSkeleton from "@/components/PageLoadingSkeleton";
import { getProduct, getProducts, getRelatedProducts } from "@/lib/api";
import { getProductImage } from "@/lib/referenceImages";
import type { Product } from "@/types/product";

type Props = { product: Product; related: Product[] };

export const getStaticPaths: GetStaticPaths = async () => {
  // Avoid requesting every product from DummyJSON during the Vercel build.
  // Product pages are generated on their first visit and then cached by ISR.
  return {
    paths: [],
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const productId = params?.productId;
  if (typeof productId !== "string") return { notFound: true };
  const product = await getProduct(productId);
  if (!product) return { notFound: true };
  const related = await getRelatedProducts(product.category, product.id, 4);
  return { props: { product, related }, revalidate: 300 };
};

export default function ProductDetailPage({
  product, related,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const router = useRouter();

  if (router.isFallback) {
    return <PageLoadingSkeleton type="product" />;
  }

  return (
    <>
      <Head>
        <title>{product.title} | Click Shop</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={product.title} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.thumbnail} />
      </Head>
      <div className="container detail-page">
        <div className="breadcrumb">
          <Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span>
          <span className="capitalize">{product.category}</span><span>/</span><b>{product.title}</b>
        </div>
        <PageBackButton />
        <div className="detail-layout">
          <div className="detail-image">
            <Image src={getProductImage(product)} alt={product.title} width={800} height={800} priority className="h-full w-full object-cover" />
          </div>
          <div className="detail-copy">
            <div className="detail-tags">
              <span className="detail-category">{product.category}</span>
              <span><Star size={13} fill="currentColor" /> {product.rating.toFixed(2)}</span>
              <p>{product.stock} in stock</p>
            </div>
            <h1>{product.title}</h1>
            <p className="detail-description">{product.description}</p>
            <div className="detail-price">₹{product.price.toFixed(2)} <small>Inclusive of applicable taxes</small></div>
            <div className="detail-actions">
              <ProductPurchaseControls product={product} />
              <button className="btn btn-buy"><ShoppingCart size={16} /> Buy now</button>
            </div>
            <div className="detail-benefits">
              <span><Truck size={15} /> Express delivery</span>
              <span><Check size={15} /> Quality checked</span>
              <span><RotateCcw size={15} /> 7-day returns</span>
            </div>
            <div className="detail-information">
              <div><span>Brand</span><b>{product.brand || "Click Shop"}</b></div>
              <div><span>Category</span><b className="capitalize">{product.category}</b></div>
              <div><span>Availability</span><b>{product.stock} units</b></div>
              <div><span>SKU</span><b>{product.id.toString().padStart(3, "0")}-CS-001</b></div>
            </div>
          </div>
        </div>
        {related.length > 0 && (
          <section className="related-section">
            <div className="section-heading">
              <h2>You might also like</h2>
              <Link href={`/products?category=${product.category}`} className="section-view">View all {product.category}</Link>
            </div>
            <ProductGrid products={related} />
          </section>
        )}
      </div>
    </>
  );
}
