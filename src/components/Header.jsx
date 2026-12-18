import { Link, NavLink } from 'react-router-dom';

const links = [['/', 'Главная'], ['/catalog', 'Каталог'], ['/order', 'Заявка'], ['/cart', 'Корзина']];

export default function Header({ cartSize }) {
  return <header className="site-header">
    <div className="site-header__inner wrap">
      <Link className="site-header__logo" to="/">Линия кофе</Link>
      <nav className="site-nav" aria-label="Основная навигация">
        {links.map(([to, label]) => <NavLink key={to} end={to === '/'} to={to}
          className={({ isActive }) => 'site-nav__link' + (isActive ? ' site-nav__link--active' : '')}>
          {label}{to === '/cart' && cartSize > 0 ? ' (' + cartSize + ')' : ''}
        </NavLink>)}
      </nav>
    </div>
  </header>;
}
