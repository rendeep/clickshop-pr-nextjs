import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  Menu,
  ShoppingCart,
  X,
  Search,
  LoaderCircle,
  ArrowRight,
} from "lucide-react";
import { useAppSelector } from "@/lib/hooks";
import { searchProducts } from "@/lib/api";
import type { Product } from "@/types/product";
import CartView from "@/components/CartView";

export default function Header() {
  const router = useRouter();
  const pathname = router.asPath.split("?")[0];
  const count = useAppSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const closeCart = useCallback(() => setCartOpen(false), []);
  const links = [
    ["Home", "/"],
    ["Products", "/products"],
    ["About Us", "/about"],
    ["Contact Us", "/contact"],
  ];

  
  useEffect(() => {
    if (!router.isReady) return;
    const query = router.query.q;
    if (typeof query === "string") setSearch(query);
    else if (pathname !== "/products") setSearch("");
  }, [router.isReady, router.query.q, pathname]);

  
  useEffect(() => {
    const query = search.trim();
    setSearchError(false);

    if (query.length < 2) {
      setResults([]);
      setSearching(false);
      return;
    }

    const controller = new AbortController();
    setSearching(true);
    setShowResults(true);

    const timeout = window.setTimeout(async () => {
      try {
        const products = await searchProducts(query, 6, controller.signal);
        setResults(products);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setResults([]);
          setSearchError(true);
        }
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 300);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [search]);

  
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        searchRef.current &&
        event.target instanceof Node &&
        !searchRef.current.contains(event.target)
      ) {
        setShowResults(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowResults(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = search.trim();
    setShowResults(false);
    if (query) {
      router.push({ pathname: "/products", query: { q: query } });
    } else {
      router.push("/products");
    }
  };

  const openProduct = (productId: number) => {
    setShowResults(false);
    router.push(`/products/${productId}`);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand-logo">
            <Image
              src="/logo.jpg"
              alt="clickSHOP Online Stores"
              width={150}
              height={55}
              priority
            />
          </Link>
          <nav className="desktop-nav">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`nav-link ${pathname === href ? "active" : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div className="header-search-wrap" ref={searchRef}>
              <form
                className="header-search"
                onSubmit={submitSearch}
                role="search"
              >
                <Search size={16} aria-hidden="true" />
                <input
                  name="q"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setShowResults(true);
                  }}
                  onFocus={() => {
                    if (search.trim().length >= 2) setShowResults(true);
                  }}
                  placeholder="Search products"
                  aria-label="Search products"
                  aria-autocomplete="list"
                  aria-expanded={showResults && search.trim().length >= 2}
                  aria-controls="header-search-results"
                />
                {searching && (
                  <LoaderCircle
                    className="search-spinner"
                    size={17}
                    aria-label="Searching products"
                  />
                )}
              </form>

              {showResults && search.trim().length >= 2 && (
                <div
                  className="search-dropdown"
                  id="header-search-results"
                  role="listbox"
                  aria-label="Product search suggestions"
                >
                  {searching ? (
                    <div className="search-dropdown-status">
                      <LoaderCircle className="search-spinner" size={18} />
                      <span>Searching products...</span>
                    </div>
                  ) : searchError ? (
                    <div className="search-dropdown-status">
                      Couldn't load suggestions. Please try again.
                    </div>
                  ) : results.length > 0 ? (
                    <>
                      {results.map((product) => (
                        <button
                          className="search-result-item"
                          type="button"
                          key={product.id}
                          role="option"
                          aria-selected="false"
                          onClick={() => openProduct(product.id)}
                        >
                          <span className="search-result-image">
                            <Image
                              src={product.thumbnail}
                              alt=""
                              width={44}
                              height={44}
                              unoptimized
                            />
                          </span>
                          <span className="search-result-copy">
                            <strong>{product.title}</strong>
                            <small>${product.price.toFixed(2)}</small>
                          </span>
                        </button>
                      ))}
                      <button
                        className="search-view-all"
                        type="button"
                        onClick={() => {
                          setShowResults(false);
                          router.push({
                            pathname: "/products",
                            query: { q: search.trim() },
                          });
                        }}
                      >
                        View all results <ArrowRight size={15} />
                      </button>
                    </>
                  ) : (
                    <div className="search-dropdown-status">
                      No products found for “{search.trim()}”.
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              onClick={() => setCartOpen(true)}
              className="cart-trigger"
              aria-label={`Open cart, ${count} items`}
            >
              <ShoppingCart size={16} />
              <span>Cart</span>
              <span className="cart-count">{count}</span>
            </button>
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav container">
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      {cartOpen && <CartView onClose={closeCart} />}
    </>
  );
}
