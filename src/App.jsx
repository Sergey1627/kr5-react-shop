import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { getProducts } from './api/productsApi.js';
import { useResource } from './api/useResource.js';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import CartPage from './pages/CartPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

const storageKey = 'line-coffee-kr5-cart';
const loadProducts = (_, signal) => getProducts(signal);

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (!data || Array.isArray(data) || typeof data !== 'object') return {};
    return Object.fromEntries(Object.entries(data).filter(([id, quantity]) =>
      /^\d+$/.test(id) && Number.isInteger(quantity) && quantity >= 1 && quantity <= 99
    ));
  } catch {
    return {};
  }
}

export default function App() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previousPath = useRef(pathname);
  const [cart, setCart] = useState(loadCart);
  const resource = useResource(loadProducts, 'catalog');
  const cartSize = (resource.data ?? []).reduce((sum, product) => sum + (product.isAvailable ? cart[product.id] ?? 0 : 0), 0);
  function change(id, delta) {
    setCart(previous => {
      const record = { ...previous };
      const next = Math.min(99, (record[id] ?? 0) + delta);
      if (next > 0) record[id] = next;
      else delete record[id];
      return record;
    });
  }
  const add = id => change(id, 1);
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch { /* Корзина остаётся в памяти. */ }
  }, [cart]);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
  }, [pathname]);
  return <>
    <a className="skip-link" href="#main" onClick={event => {
      event.preventDefault();
      main.current?.focus();
      main.current?.scrollIntoView();
    }}>К основному содержанию</a>
    <Header cartSize={cartSize} />
    <main className="wrap" id="main" tabIndex={-1} ref={main}>
      <Routes>
        <Route path="/" element={<HomePage resource={resource} add={add} />} />
        <Route path="/catalog" element={<CatalogPage resource={resource} add={add} />} />
        <Route path="/catalog/:productId" element={<ProductPage add={add} />} />
        <Route path="/order" element={<OrderPage resource={resource} />} />
        <Route path="/cart" element={<CartPage resource={resource} cart={cart} change={change} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
    <footer className="site-footer"><div className="wrap"><p>Линия кофе · Учебный каталог</p></div></footer>
  </>;
}
