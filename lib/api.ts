import type { Product, ProductsResponse } from "@/types/product";

const API = "https://dummyjson.com";

export async function getProducts(limit = 30): Promise<Product[]> {
  const response = await fetch(`${API}/products?limit=${limit}`);
  if (!response.ok) throw new Error("Unable to load products");
  const data = (await response.json()) as ProductsResponse;
  return data.products;
}

export async function getProduct(id: string | number): Promise<Product | null> {
  const response = await fetch(`${API}/products/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Unable to load product");
  return (await response.json()) as Product;
}

export async function getRelatedProducts(
  category: string,
  excludeId: number,
  limit = 4,
): Promise<Product[]> {
  try {
    const response = await fetch(
      `${API}/products/category/${encodeURIComponent(category)}?limit=${limit + 1}`,
    );

    if (!response.ok) {
      console.warn(
        `Related products unavailable for category "${category}" (HTTP ${response.status}). Continuing without related products.`,
      );
      return [];
    }

    const data = (await response.json()) as ProductsResponse;
    return data.products
      .filter((product) => product.id !== excludeId)
      .slice(0, limit);
  } catch (error) {
    console.warn(
      `Related products request failed for category "${category}". Continuing without related products.`,
      error,
    );
    return [];
  }
}

export async function searchProducts(
  query: string,
  limit = 6,
  signal?: AbortSignal,
): Promise<Product[]> {
  const trimmedQuery = query.trim();
  if (trimmedQuery.length < 2) return [];

  const params = new URLSearchParams({
    q: trimmedQuery,
    limit: String(limit),
  });
  const response = await fetch(`${API}/products/search?${params.toString()}`, {
    signal,
  });

  if (!response.ok) throw new Error("Unable to search products");
  const data = (await response.json()) as ProductsResponse;
  return data.products;
}
