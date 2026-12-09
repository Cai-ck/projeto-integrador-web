import { useId, useState } from "react";
import "./SearchBar.css";

export default function SearchBar({
  value,
  defaultValue = "",
  onChange,
  onSearch,
  placeholder = "Pesquisar candidatos",
  label = "Pesquisar candidatos",
  buttonLabel = "Buscar",
  name = "search",
  variant = "default",
  disabled = false,
  className = "",
}) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);

  const inputValue = value ?? internalValue;

  function handleChange(event) {
    const nextValue = event.target.value;

    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onChange?.(nextValue);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!disabled) {
      onSearch?.(inputValue.trim());
    }
  }

  return (
    <form
      className={`mainrh-search mainrh-search--${variant} ${className}`}
      role="search"
      aria-label={label}
      onSubmit={handleSubmit}
    >
      <label
        className="mainrh-search__label"
        htmlFor={id}
      >
        {label}
      </label>

      <svg
        className="mainrh-search__icon"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>

      <input
        id={id}
        name={name}
        type="search"
        value={inputValue}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
      />

      <button type="submit" disabled={disabled}>
        {buttonLabel}
      </button>
    </form>
  );
}