import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, add }) {
  if (!products.length) return <p>Товары не найдены. Измените запрос или категорию.</p>;
  return <div className="product-grid">
    {products.map(product => <ProductCard key={product.id} product={product} add={add} />)}
  </div>;
}
