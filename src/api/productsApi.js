const base = import.meta.env.BASE_URL;

export async function getProducts(signal) {
  const response = await fetch(base + 'products.json', { signal });
  if (!response.ok) throw new Error('Не удалось загрузить каталог.');
  const products = await response.json();
  if (!Array.isArray(products)) throw new Error('Каталог содержит неожиданные данные.');
  return products;
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find(item => String(item.id) === productId) ?? null;
}
