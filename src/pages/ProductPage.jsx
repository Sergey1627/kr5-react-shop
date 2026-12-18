import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';
import { useResource } from '../api/useResource.js';
import { ProductImage } from '../components/ProductCard.jsx';
import ResourceState from '../components/ResourceState.jsx';
import { formatPrice } from '../utils/productUtils.js';

export default function ProductPage({ add }) {
  const { productId } = useParams();
  const resource = useResource(getProductById, productId);
  const product = resource.data;
  if (resource.loading || resource.error) return <><h1>Карточка товара</h1><ResourceState {...resource} /></>;
  if (!product) return <><h1>Товар не найден</h1><Link className="button" to="/catalog">В каталог</Link></>;
  return <article className="product-detail">
    <div className="product-detail__media"><ProductImage product={product} eager /></div>
    <div><p className="eyebrow">{product.category}</p><h1>{product.title}</h1><p>{product.description}</p>
      <p>Рейтинг {product.rating.toFixed(1).replace('.', ',')} из 5</p>
      <p>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p><p className="product-card__price">{formatPrice(product.price)}</p>
      <div className="actions"><Link className="button button--quiet" to="/catalog">В каталог</Link>
        {product.isAvailable && <><Link className="button" to={'/order?product=' + product.id}>Оставить заявку</Link>
          <button type="button" className="button button--quiet" onClick={() => add(product.id)}>В корзину</button></>}
      </div>
    </div></article>;
}
