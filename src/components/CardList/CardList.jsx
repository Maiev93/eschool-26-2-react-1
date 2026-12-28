import { Card } from '../Card/Card';
import styles from './CardList.module.css';

export function CardList({ cards }) {
  if (cards.length === 0) {
    return <p className={styles['card-list__empty']}>Ничего не найдено</p>;
  }

  return (
    <div className={styles['card-list']}>
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          bgColor={card.bgColor}
        />
      ))}
    </div>
  );
}
