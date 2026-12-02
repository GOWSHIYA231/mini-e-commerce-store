const BASE_URL = 'https://dummyjson.com/products';

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export function getProducts(limit = 12, skip = 0) {
  return fetchJson(`${BASE_URL}?limit=${limit}&skip=${skip}`);
}

export function getProductById(id) {
  return fetchJson(`${BASE_URL}/${encodeURIComponent(id)}`);
}

export function searchProducts(q) {
  return fetchJson(`${BASE_URL}/search?q=${encodeURIComponent(q)}`);
}

export async function getCategories() {
  const data = await fetchJson(`${BASE_URL}/categories`);
  if (!Array.isArray(data)) return [];

  return data
    .map((item) => {
      if (typeof item === 'string') {
        const name = item
          .split('-')
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(' ');
        return { slug: item, name };
      }
      if (item && typeof item === 'object') {
        const slug = item.slug ?? String(item.name ?? '').toLowerCase().replace(/\s+/g, '-');
        const name = item.name ?? slug;
        return { slug, name };
      }
      return null;
    })
    .filter(Boolean);
}

export function getProductsByCategory(slug) {
  return fetchJson(`${BASE_URL}/category/${encodeURIComponent(slug)}`);
}
