import { Link } from 'react-router-dom';
import ResourceState from '../components/ResourceState.jsx';
import { formatPrice } from '../utils/productUtils.js';

export default function CartPage({ resource, cart, change }) {
  const items = (resource.data ?? []).filter(product => product.isAvailable && cart[product.id]);
  const total = items.reduce((sum, item) => sum + item.price * cart[item.id], 0);
  return <><h1>Корзина</h1><ResourceState {...resource}>
    {items.length === 0 ? <p>Корзина пока пуста.</p> : <>
      <div>{items.map(item => <div className="cart-line" key={item.id}>
        <strong><Link to={'/catalog/' + item.id}>{item.title}</Link></strong>
        <span>{cart[item.id]} шт. · {formatPrice(item.price * cart[item.id])}</span>
        <button className="button button--quiet" type="button" onClick={() => change(item.id, -1)} aria-label={'Уменьшить количество: ' + item.title}>−</button>
        <button className="button button--quiet" type="button" onClick={() => change(item.id, 1)} aria-label={'Увеличить количество: ' + item.title} disabled={cart[item.id] >= 99}>+</button>
      </div>)}</div>
      <p role="status">Итого: {formatPrice(total)}</p>
      <Link className="button" to={'/order?product=' + items[0].id}>К заявке</Link>
    </>}
    <p><Link to="/catalog">В каталог</Link></p>
  </ResourceState></>;
}
