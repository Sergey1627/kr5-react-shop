export default function FormField({ name, label, error, children, wide = false }) {
  return <div className={'order-form__field' + (wide ? ' order-form__field--wide' : '')}>
    <label htmlFor={name}>{label}</label>
    {children}
    {error && <span className="field-error" id={name + '-error'}>{error}</span>}
  </div>;
}
