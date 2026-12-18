import { useState } from 'react';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import ResourceState from '../components/ResourceState.jsx';
import { selectProducts } from '../utils/productUtils.js';

export default function CatalogPage({ resource, add }) {
  const [filters, setFilters] = useState({ query: '', category: '', sort: '' });
  const products = resource.data ?? [];
  const categories = [...new Set(products.map(product => product.category))];
  const visible = selectProducts(products, filters);
  function change(name, value) {
    setFilters(previous => ({ ...previous, [name]: value }));
  }
  return <><h1>Каталог</h1><ResourceState {...resource}>
    <div className="catalog-layout"><CatalogControls filters={filters} categories={categories} onChange={change} />
      <section aria-labelledby="catalog-heading"><h2 id="catalog-heading">Товары</h2>
        <p role="status">Найдено товаров: {visible.length}</p>
        <ProductList products={visible} add={add} />
      </section></div>
  </ResourceState></>;
}
