import ProductSkeleton from "@/components/ProductSkeleton";

export default function PageLoadingSkeleton({ type }: { type: "home" | "products" | "product" }) {
  if (type === "products") {
    return (
      <div className="container products-page page-loading-skeleton" aria-label="Loading products" role="status">
        <div className="skeleton loading-breadcrumb" />
        <div className="skeleton loading-products-banner" />
        <div className="loading-toolbar">
          <div className="skeleton loading-pill" />
          <div className="skeleton loading-pill" />
          <div className="skeleton loading-pill" />
          <div className="skeleton loading-pill" />
        </div>
        <ProductSkeleton />
      </div>
    );
  }

  if (type === "product") {
    return (
      <div className="container detail-page page-loading-skeleton" aria-label="Loading product details" role="status">
        <div className="skeleton loading-breadcrumb" />
        <div className="detail-loading">
          <div className="skeleton detail-loading-image" />
          <div className="detail-loading-copy">
            <div className="skeleton detail-loading-line detail-loading-short" />
            <div className="skeleton detail-loading-line detail-loading-title" />
            <div className="skeleton detail-loading-line" />
            <div className="skeleton detail-loading-line" />
            <div className="skeleton detail-loading-price" />
            <div className="skeleton detail-loading-button" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container home-container page-loading-skeleton" aria-label="Loading homepage" role="status">
      <div className="skeleton loading-home-hero" />
      <div className="loading-benefits">
        {Array.from({ length: 4 }).map((_, i) => <div className="skeleton" key={i} />)}
      </div>
      <div className="loading-section-heading">
        <div className="skeleton" />
        <div className="skeleton" />
      </div>
      <div className="loading-category-grid">
        {Array.from({ length: 4 }).map((_, i) => <div className="skeleton" key={i} />)}
      </div>
      <div className="loading-section-heading">
        <div className="skeleton" />
        <div className="skeleton" />
      </div>
      <ProductSkeleton />
    </div>
  );
}
