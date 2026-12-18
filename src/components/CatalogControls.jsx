export default function CatalogControls({ filters, categories, onChange }) {
  return <aside className="filters">
    <h2>Поиск и фильтры</h2>
    <label htmlFor="query">По названию</label>
    <input type="search" id="query" value={filters.query} onChange={event => onChange('query', event.target.value)} />
    <label htmlFor="category">Категория</label>
    <select id="category" value={filters.category} onChange={event => onChange('category', event.target.value)}>
      <option value="">Все категории</option>
      {categories.map(category => <option key={category}>{category}</option>)}
    </select>
    <label htmlFor="sort">Сортировка</label>
    <select id="sort" value={filters.sort} onChange={event => onChange('sort', event.target.value)}>
      <option value="">По умолчанию</option><option value="asc">Сначала дешевле</option>
      <option value="desc">Сначала дороже</option><option value="name">По названию</option>
    </select>
  </aside>;
}
