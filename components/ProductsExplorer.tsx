import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import type { Product } from "@/types/product";
import ProductGrid from "@/components/ProductGrid";
import { ShoppingCart } from "lucide-react";
const categoryNames = ["all", "beauty", "fragrances", "furniture", "groceries"];
const PAGE_SIZE = 20;
export default function ProductsExplorer({
  products,
}: {
  products: Product[];
}) {
  const router = useRouter();
  const query = router.query;
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!router.isReady) return;
    setSearch(typeof query.q === "string" ? query.q : "");
    setCategory(typeof query.category === "string" ? query.category : "all");
  }, [router.isReady, query.q, query.category]);
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => {
    const result = products.filter(
      (p) =>
        (category === "all" || p.category.toLowerCase() === category) &&
        `${p.title} ${p.description} ${p.category}`
          .toLowerCase()
          .includes(search.toLowerCase().trim()),
    );
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [products, category, search, sort]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category, search, sort]);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || visibleCount >= filtered.length) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleCount((count) => Math.min(count + PAGE_SIZE, filtered.length));
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [filtered.length, visibleCount]);

  const visibleProducts = filtered.slice(0, visibleCount);
  return (
    <>
      <div className="products-toolbar">
        <div className="category-pills">
          {categoryNames.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "selected" : ""}
            >
              {item === "all" ? "All" : item[0].toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
        <div className="products-sort">
          <span>
            {filtered.length} of {products.length} products
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>
      {search && (
        <div className="search-results-note">
          Search results for “{search}”{" "}
          <button onClick={() => setSearch("")}>Clear</button>
        </div>
      )}
      {filtered.length ? (
        <>
          <ProductGrid products={visibleProducts} />
          {visibleCount < filtered.length && (
            <div ref={loadMoreRef} className="load-more-sentinel" aria-label="Loading more products">
              <span>Scroll to load more products</span>
            </div>
          )}
        </>
      ) : (
        <div className="empty-results">
          <div className="empty-cart-icon">
            <ShoppingCart size={28} />
          </div>
          <h2 className="mt-5">No products found</h2>
          <p>Try another search or category.</p>
          <button
            className="btn btn-outline mt-5"
            onClick={() => {
              setSearch("");
              setCategory("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
