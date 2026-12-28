import styles from './QuoteCard.module.css';

export function QuoteCard({ quote }) {
  if (!quote) return null;

  return (
    <blockquote className={styles['quote-card']}>
      <p className={styles['quote-card__text']}>«{quote.quote}»</p>
      <footer className={styles['quote-card__footer']}>
        <cite className={styles['quote-card__author']}>— {quote.author}</cite>
        {quote.categories?.length > 0 && (
          <span className={styles['quote-card__category']}>
            {quote.categories.join(', ')}
          </span>
        )}
      </footer>
    </blockquote>
  );
}
