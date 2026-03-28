/**
 * Input de texto reutilizalbe con etiqueta opcional
 */
function Input({
  id,
  label,
  value,
  onChange,
  placeholder = "",
  error = "",
  autoComplete = "off",
}) {
  return (
    <div className="field">
      {label ? (
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <input
        id={id}
        className={`field__input ${error ? "field__input--error" : ""}`}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default Input;
