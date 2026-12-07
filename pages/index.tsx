import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import {
  Truck, RotateCcw, LockKeyhole, MessageCircle, ArrowRight,
} from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/api";
import { getProductImage } from "@/lib/referenceImages";
import type { Product } from "@/types/product";

type HomeProps = {
  products: Product[];
  all: Product[];
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const all = await getProducts(100);
  return { props: { products: all.slice(0, 8), all }, revalidate: 300 };
};

export default function HomePage({
  products, all,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const categoryDefinitions = [
    { name: "Beauty", slug: "beauty" },
    { name: "Fragrances", slug: "fragrances" },
    { name: "Furniture", slug: "furniture" },
    { name: "Groceries", slug: "groceries" },
  ];
  const categoryItems = categoryDefinitions.map((category) => {
    const matchingProducts = all.filter((product) => product.category === category.slug);
    return {
      ...category,
      count: matchingProducts.length,
      image: matchingProducts[0] ? getProductImage(matchingProducts[0]) : undefined,
    };
  });

  return (
    <>
      <Head>
        <title>Home | Click Shop</title>
        <meta name="description" content="Discover beauty, fragrances, furniture and groceries at Click Shop." />
      </Head>
      <div className="container home-container">
        <div className="home-hero-wrap"><HeroCarousel /></div>
        <section className="benefit-grid">
          <div><span><Truck size={17} /></span><div><b>Free delivery</b><small>On orders above ₹500</small></div></div>
          <div><span><RotateCcw size={17} /></span><div><b>Easy returns</b><small>7-day return window</small></div></div>
          <div><span><LockKeyhole size={17} /></span><div><b>Secure payments</b><small>UPI, cards and COD</small></div></div>
          <div><span><MessageCircle size={17} /></span><div><b>Friendly support</b><small>Replies in under 2 hours</small></div></div>
        </section>
        <section className="home-section">
          <div className="section-heading"><div><h2>Shop by category</h2><p>Four aisles, one cart.</p></div></div>
          <div className="category-grid">
            {categoryItems.map((c) => (
              <Link key={c.name} href={`/products?category=${encodeURIComponent(c.slug)}`} className="category-tile">
                <Image src={c.image || "/logo.jpg"} alt={c.name} fill sizes="25vw" />
                <span><b>{c.name}</b><small>{c.count} items</small></span>
              </Link>
            ))}
          </div>
        </section>
        <section className="home-section featured-section">
          <div className="section-heading">
            <div><h2>Featured products</h2><p>Customer favourites to get you started.</p></div>
            <Link href="/products" className="section-view">View all <ArrowRight size={15} /></Link>
          </div>
          <ProductGrid products={products} />
        </section>
        <section className="discover-banner">
          <div>
            <h2>Find what you need, all in one place.</h2>
            <p>Explore a wide range of products, check the details and add your favourites to one cart.</p>
            <Link href="/products" className="btn btn-primary">Discover clickSHOP</Link>
          </div>
          <div className="discover-image">
            <Image src="/images/banners/gadget-new.jpg" alt="Curated beauty and fragrance collection" fill sizes="50vw" />
          </div>
        </section>
      </div>
    </>
  );
}
