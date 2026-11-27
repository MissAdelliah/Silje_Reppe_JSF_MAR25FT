import type { ApiListResponse, ApiResponse } from '../types/api';
import type { Product } from '../types/product';

const API_BASE_URL = 'https://v2.api.noroff.dev';

async function fetchJson<T>(
  endpoint: string,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status}).`);
  }

  return (await response.json()) as T;
}
export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const products: Product[] = [];
  let nextPage: number | null = 1;

  while (nextPage !== null) {
    const response: ApiListResponse<Product> = await fetchJson<
      ApiListResponse<Product>
    >(`/online-shop?page=${nextPage}&limit=100`, signal);

    products.push(...response.data);
    nextPage = response.meta.nextPage;
  }

  return products;
}

export async function getProduct(
  id: string,
  signal?: AbortSignal,
): Promise<Product> {
  const response = await fetchJson<ApiResponse<Product>>(
    `/online-shop/${encodeURIComponent(id)}`,
    signal,
  );

  return response.data;
}
