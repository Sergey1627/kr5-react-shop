import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/productUtils.js';

export function ProductImage({ product, eager = false }) {
  const base = import.meta.env.BASE_URL + 'img/';
  return <img src={base + product.image}
    srcSet={base + 'item-' + product.id + '-small.webp 360w, ' + base + product.image + ' 720w'}
    sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, 36vw"
    alt={product.title} width="720" height="480" loading={eager ? 'eager' : 'lazy'} />;
}

export default function ProductCard({ product, add }) {
  const [added, setAdded] = useState(false);
  return <article className="product-card">
    <ProductImage product={product} />
    {product.badge && <span className="product-card__badge">{product.badge}</span>}
    <div className="product-card__body">
      <p className="eyebrow">{product.category}</p><h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__stock">{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
      <p className="product-card__price">{formatPrice(product.price)}</p>
      <Link className="button button--quiet" to={'/catalog/' + product.id}>Подробнее</Link>
      {product.isAvailable && <button className="button cart-add" type="button" onClick={() => { add(product.id); setAdded(true); }}>
        {added ? 'Добавить ещё' : 'В корзину'}
      </button>}
    </div>
  </article>;
}
