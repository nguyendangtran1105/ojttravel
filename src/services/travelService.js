const API_BASE = 'https://dummyjson.com';

async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Request failed ${res.status}`);
  return res.json();
}

export async function getTours() {
  const data = await fetchJson(`${API_BASE}/products?limit=8&skip=0`);
  return (data.products || []).map(mapToTour);
}

export async function getTourById(id) {
  const data = await fetchJson(`${API_BASE}/products/${id}`);
  return mapToTour(data);
}

function mapToTour(p) {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    price: p.price,
    thumbnail: p.thumbnail || p.images?.[0],
    images: p.images || [],
  };
}

