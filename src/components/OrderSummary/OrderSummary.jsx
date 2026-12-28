import styles from './OrderSummary.module.css';

export function OrderSummary({ booksCount, total }) {
  return (
    <div className={styles.summary}>
      <p className={styles['summary__item']}>
        Выбрано книг: <span className={styles['summary__value']}>{booksCount} шт.</span>
      </p>
      <p className={styles['summary__item']}>
        Итого: <span className={styles['summary__value']}>{total} ₽</span>
      </p>
    </div>
  );
}
