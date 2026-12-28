import { HARDCOVER_EXTRA_PRICE } from '../../constants/books';
import styles from './BookCard.module.css';

export function BookCard({ book, onChange, onReset }) {
  const isPaper = book.type === 'paper';
  const unitPrice =
    book.price + (isPaper && book.cover === 'hard' ? HARDCOVER_EXTRA_PRICE : 0);

  const handleTypeChange = (nextType) => {
    if (nextType === 'paper') {
      onChange({ type: 'paper', cover: book.cover || 'soft' });
    } else {
      onChange({ type: 'ebook' });
    }
  };

  const handleDecrement = () => {
    if (book.qty > 0) {
      onChange({ qty: book.qty - 1 });
    }
  };

  const handleIncrement = () => {
    onChange({ qty: book.qty + 1 });
  };

  return (
    <article className={styles['book-card']}>
      <div className={styles['book-card__header']}>
        <div>
          <h3 className={styles['book-card__title']}>{book.title}</h3>
          <p className={styles['book-card__author']}>{book.author}</p>
        </div>
        <span className={styles['book-card__price']}>{unitPrice} ₽</span>
      </div>

      <div className={styles['book-card__controls']}>
        <div className={styles['book-card__group']}>
          <label className={styles['book-card__label']}>
            <input
              type="radio"
              name={`type-${book.id}`}
              checked={book.type === 'paper'}
              onChange={() => handleTypeChange('paper')}
            />
            Бумажная
          </label>
          <label className={styles['book-card__label']}>
            <input
              type="radio"
              name={`type-${book.id}`}
              checked={book.type === 'ebook'}
              onChange={() => handleTypeChange('ebook')}
            />
            Электронная
          </label>
        </div>

        {isPaper && (
          <div className={styles['book-card__group']}>
            <label className={styles['book-card__label']}>
              <input
                type="radio"
                name={`cover-${book.id}`}
                checked={book.cover === 'soft'}
                onChange={() => onChange({ cover: 'soft' })}
              />
              Мягкая обложка
            </label>
            <label className={styles['book-card__label']}>
              <input
                type="radio"
                name={`cover-${book.id}`}
                checked={book.cover === 'hard'}
                onChange={() => onChange({ cover: 'hard' })}
              />
              Твёрдая (+{HARDCOVER_EXTRA_PRICE} ₽)
            </label>
          </div>
        )}
      </div>

      <div className={styles['book-card__footer']}>
        <div className={styles['book-card__counter']}>
          <button
            type="button"
            className={styles['book-card__counter-btn']}
            onClick={handleDecrement}
            disabled={book.qty === 0}
            aria-label="Уменьшить количество"
          >
            −
          </button>
          <span className={styles['book-card__qty']}>{book.qty}</span>
          <button
            type="button"
            className={styles['book-card__counter-btn']}
            onClick={handleIncrement}
            aria-label="Увеличить количество"
          >
            +
          </button>
        </div>

        {onReset && (
          <button
            type="button"
            className={styles['book-card__reset-btn']}
            onClick={onReset}
          >
            Сбросить
          </button>
        )}
      </div>
    </article>
  );
}
