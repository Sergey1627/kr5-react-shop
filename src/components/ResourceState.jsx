export default function ResourceState({ loading, error, retry, children }) {
  if (loading) return <p role="status">Загрузка каталога…</p>;
  if (error) return <div><p role="alert">Не удалось загрузить каталог.</p>
    <button className="button" type="button" onClick={retry}>Повторить загрузку</button>
  </div>;
  return children;
}
