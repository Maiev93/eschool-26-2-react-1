import { QUOTE_CATEGORIES } from '../../constants/quotes';
import styles from './CategorySelect.module.css';

export function CategorySelect({ value, onChange, disabled }) {
  return (
    <select
      className={styles['category-select']}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      aria-label="Категория цитаты"
    >
      {QUOTE_CATEGORIES.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
}
