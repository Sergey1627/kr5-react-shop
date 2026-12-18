import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import ResourceState from '../components/ResourceState.jsx';
import { validateOrder } from '../utils/formValidation.js';

const initial = { name: '', email: '', phone: '', product: '', comment: '', consent: false };

function OrderForm({ products, selected }) {
  const [values, setValues] = useState({ ...initial, product: selected });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  function props(name) {
    return {
      id: name, name,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? name + '-error' : undefined,
      onChange: event => {
        const { value, checked, type } = event.target;
        setValues(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
        setMessage('');
      },
    };
  }
  function submit(event) {
    event.preventDefault();
    const result = validateOrder(values);
    setErrors(result);
    const first = Object.keys(result)[0];
    if (first) {
      setMessage('Проверьте выделенные поля.');
      event.currentTarget.elements.namedItem(first).focus();
      return;
    }
    setValues(initial);
    setMessage('Заявка подготовлена. Данные остались на этой странице.');
  }
  return <form className="order-form" noValidate onSubmit={submit}>
    {[['name','Имя','text','name'], ['email','Электронная почта','email','email'], ['phone','Телефон','tel','tel']].map(
      ([name,label,type,autoComplete]) => <FormField key={name} name={name} label={label} error={errors[name]}>
        <input {...props(name)} className="order-form__input" type={type} autoComplete={autoComplete} value={values[name]} required />
      </FormField>
    )}
    <FormField name="product" label="Товар" error={errors.product}>
      <select {...props('product')} className="order-form__input" value={values.product} required>
        <option value="">Выберите товар</option>{products.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>
    </FormField>
    <FormField name="comment" label="Комментарий" wide>
      <textarea {...props('comment')} className="order-form__input" rows={4} maxLength={600} value={values.comment} />
    </FormField>
    <div className="order-form__field order-form__field--wide">
      <input {...props('consent')} className="order-form__check" type="checkbox" checked={values.consent} required />
      <label htmlFor="consent"> Согласен на обработку данных для заявки</label>
      {errors.consent && <span className="field-error" id="consent-error">{errors.consent}</span>}
    </div>
    <div className="order-form__field--wide"><button className="button" type="submit">Подготовить заявку</button></div>
    <p className="order-form__field--wide" role="status">{message}</p>
  </form>;
}

export default function OrderPage({ resource }) {
  const [params] = useSearchParams();
  const available = (resource.data ?? []).filter(item => item.isAvailable);
  const requested = params.get('product');
  const selected = available.some(item => String(item.id) === requested) ? requested : '';
  return <><h1>Заявка</h1><p>Это учебная форма. Для проверки используйте вымышленные контактные данные.</p>
    <ResourceState {...resource}>
      {available.length ? <OrderForm key={selected} products={available} selected={selected} /> : <p>Пока нет товаров для заявки.</p>}
    </ResourceState></>;
}
