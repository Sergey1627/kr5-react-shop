import { Link } from 'react-router-dom';
import { ProductImage } from '../components/ProductCard.jsx';
import ProductList from '../components/ProductList.jsx';
import ResourceState from '../components/ResourceState.jsx';

export default function HomePage({ resource, add }) {
  return <>
    <section className="hero">
      <div className="hero__text"><p className="eyebrow">Всё для домашнего кофе</p>
        <h1>Линия кофе</h1>
        <p className="hero__intro">Воронки, весы и другие вещи для тех, кто заваривает кофе дома.</p>
        <Link className="button" to="/catalog">Смотреть каталог</Link>
      </div>
      <div className="hero__media"><ProductImage product={{ id: 1, title: 'Керамическая воронка «Мох»', image: 'item-1.webp' }} eager /></div>
    </section>
    <section><h2>Популярные товары</h2><ResourceState {...resource}>
      <ProductList products={(resource.data ?? []).filter(item => [1, 2, 5].includes(item.id))} add={add} />
    </ResourceState></section>
  </>;
}
