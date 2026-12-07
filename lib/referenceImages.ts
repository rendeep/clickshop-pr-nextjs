export function getProductImage(product: {
  images?: string[];
  thumbnail?: string;
}): string {
  return (
    product.images?.find(
      (image) => typeof image === "string" && image.length > 0,
    ) ??
    product.thumbnail ??
    "/images/product-placeholder.svg"
  );
}
