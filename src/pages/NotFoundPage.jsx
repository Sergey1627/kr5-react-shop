import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <><h1>Страница не найдена</h1><p>Проверьте адрес или выберите товар в каталоге.</p>
    <Link to="/catalog" className="button">В каталог</Link></>;
}
