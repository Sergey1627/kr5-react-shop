export function validateOrder(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Укажите имя, минимум два символа.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Укажите адрес в формате name@example.com.';
  const phone = values.phone.trim();
  if (!/^\+?[\d\s()-]+$/.test(phone) || phone.replace(/\D/g, '').length !== 11) {
    errors.phone = 'Укажите телефон из 11 цифр.';
  }
  if (!values.product) errors.product = 'Выберите товар.';
  if (!values.consent) errors.consent = 'Подтвердите согласие.';
  return errors;
}
