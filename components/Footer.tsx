import Link from "next/link";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/">
            <Image src="/logo.jpg" alt="clickSHOP" width={150} height={55} />
          </Link>
          <p>
            Everyday favourites, thoughtful finds and a little something for
            everyone.
          </p>
        </div>
        <div>
          <h3>Shop</h3>
          <Link href="/products?category=beauty">Beauty</Link>
          <Link href="/products?category=fragrances">Fragrances</Link>
          <Link href="/products?category=furniture">Furniture</Link>
          <Link href="/products?category=groceries">Groceries</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div className="footer-news">
          <h3>Get offers in your inbox</h3>
          <p>New arrivals and member-only deals.</p>
          <form>
            <input
              type="email"
              placeholder="you@example.com"
              aria-label="Email address"
            />
            <button type="button">Subscribe</button>
          </form>
          <p>
            hi@clickshop.com · +91 98470 54321
            <br />
            Mon–Sat, 9:00 AM–7:00 PM IST
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>
            © {new Date().getFullYear()} Click Shop. All rights reserved.
          </span>
          <span>Secure payments · Cash on delivery</span>
        </div>
      </div>
    </footer>
  );
}
