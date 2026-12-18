const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
});

export function formatPrice(price) {
  return currency.format(price);
}

export function selectProducts(items, { query, category, sort }) {
  const term = query.trim().toLocaleLowerCase('ru');
  const visible = items.filter(item =>
    item.title.toLocaleLowerCase('ru').includes(term) && (!category || item.category === category)
  );
  if (sort === 'asc') visible.sort((a, b) => a.price - b.price);
  if (sort === 'desc') visible.sort((a, b) => b.price - a.price);
  if (sort === 'name') visible.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return visible;
}
