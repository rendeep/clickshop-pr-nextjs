import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
const slides = [
  {
    title: (
      <>
        It’s <span>simpler</span> on
        <br /> clickSHOP.
      </>
    ),
    text: "Curated beauty, fragrances, furniture and groceries. Compare details in seconds and keep every favourite ready in your cart.",
    image: "/images/banners/fragrances1.jpg",
    label: "New season edit",
  },
  {
    title: (
      <>
        Find your next
        <br /> favourite.
      </>
    ),
    text: "Discover thoughtful picks across the categories you shop most, all in one place.",
    image: "/images/banners/groceries.jpg",
    label: "Curated for you",
  },
];
export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setInterval(
      () => setActive((v) => (v + 1) % slides.length),
      6500,
    );
    return () => clearInterval(timer);
  }, []);
  const slide = slides[active];
  return (
    <section className="home-hero">
      <div className="hero-copy">
        <span className="hero-kicker">{slide.label}</span>
        <h1 key={active}>{slide.title}</h1>
        <p>{slide.text}</p>
        <div className="hero-actions">
          <Link href="/products" className="hero-primary">
            Shop the collection <ArrowRight size={16} />
          </Link>
          <Link href="/about" className="hero-secondary">
            About clickSHOP
          </Link>
        </div>
        <div className="hero-stats">
          <div>
            <strong>12+</strong>
            <span>Curated products</span>
          </div>
          <div>
            <strong>24h</strong>
            <span>Express dispatch</span>
          </div>
          <div>
            <strong>4.4★</strong>
            <span>Average rating</span>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <Image
          key={slide.image}
          src={slide.image}
          alt="Curated beauty and fragrance collection"
          fill
          priority
          sizes="(max-width:760px) 100vw,50vw"
        />
      </div>
      <div className="hero-controls">
        {slides.map((s, i) => (
          <button
            key={s.label}
            onClick={() => setActive(i)}
            className={active === i ? "active" : ""}
            aria-label={`Show slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
