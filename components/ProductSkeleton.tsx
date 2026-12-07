export default function ProductSkeleton() {
  return (
    <div className="product-grid product-skeleton" aria-label="Loading products" role="status">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="product-skeleton-card"
        >
          <div className="skeleton product-skeleton-image" />
          <div className="product-skeleton-details">
            <div className="skeleton product-skeleton-line product-skeleton-category" />
            <div className="skeleton product-skeleton-line" />
            <div className="skeleton product-skeleton-line product-skeleton-short" />
            <div className="skeleton product-skeleton-button" />
          </div>
        </div>
      ))}
    </div>
  );
}
