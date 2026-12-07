import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Link from "next/link";
import ProductsExplorer from "@/components/ProductsExplorer";
import { getProducts } from "@/lib/api";
import type { Product } from "@/types/product";

export const getStaticProps: GetStaticProps<{
  products: Product[];
}> = async () => {
  const products = await getProducts(100);
  return { props: { products }, revalidate: 300 };
};

export default function ProductsPage({
  products,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>Products | Click Shop</title>
        <meta
          name="description"
          content="Browse beauty, fragrances, furniture and groceries at Click Shop."
        />
      </Head>
      <div className="container products-page">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <b>Products</b>
        </div>
        <div className="products-banner">
          <h1>All products</h1>
          <p>
            Search the collection or browse by category across beauty,
            fragrances,
            <br className="desktop-break" /> furniture and groceries.
          </p>
        </div>
        <ProductsExplorer products={products} />
      </div>
    </>
  );
}
