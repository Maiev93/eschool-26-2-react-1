import styles from './Card.module.css';

export function Card({ title, description, bgColor, children }) {
  const cardClassName = [styles.card, bgColor && styles[`_${bgColor}`]]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={cardClassName}>
      {title && <h3 className={styles['card__title']}>{title}</h3>}
      {description && <p className={styles['card__description']}>{description}</p>}
      {children && <div className={styles['card__extra']}>{children}</div>}
    </article>
  );
}
