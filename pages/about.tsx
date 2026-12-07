import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, ShoppingCart, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us | Click Shop</title>
        <meta
          name="description"
          content="Learn about Click Shop and our simple approach to online shopping."
        />
      </Head>
      <div className="container inner-page about-page">
        <div className="inner-gradient">
          <h1>Shopping made a little more delightful.</h1>
          <p>
            Discover a better way to shop for the things you love, with great
            finds
            <br className="desktop-break" /> across the categories you shop
            most.
          </p>
        </div>
        <div className="about-story">
          <div className="about-photo">
            <Image
              src="/images/about-thumb.png"
              alt="Curated beauty and fragrance collection"
              fill
              sizes="50vw"
            />
          </div>
          <div>
            <h2>Shopping should feel straightforward.</h2>
            <p>
              At clickSHOP, we believe finding the right products should feel
              easy. We bring together a considered mix of everyday essentials,
              style, technology and more, so you can discover something you’ll
              love.
            </p>
            <p>
              From discovering new favourites to keeping your picks together in
              one cart, we make every step of your shopping journey simple and
              enjoyable.
            </p>
            <Link href="/products" className="btn btn-primary">
              Explore products
            </Link>
          </div>
        </div>
        <div className="about-values">
          <article>
            <BadgeCheck />
            <h3>Considered mix</h3>
            <p>
              Beauty, fragrances, furniture and everyday groceries selected for
              quality and value.
            </p>
          </article>
          <article>
            <ShoppingCart />
            <h3>One unified cart</h3>
            <p>
              Keep favourites together across categories, with instant quantity
              updates.
            </p>
          </article>
          <article>
            <Zap />
            <h3>Zero friction</h3>
            <p>Fast search, clear pricing and clean details without clutter.</p>
          </article>
        </div>
      </div>
    </>
  );
}
