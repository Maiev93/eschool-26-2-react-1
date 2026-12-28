import { useRef, useState } from 'react';
import { FILTER_CARDS } from '../../constants/cards';
import { filterCards } from '../../utils/filterCards';
import { CardList } from '../CardList/CardList';
import styles from './CardsUncontrolled.module.css';

export function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filteredCards = filterCards(FILTER_CARDS, query);

  const handleClear = () => {
    setQuery('');
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  return (
    <section className={styles['cards-filter']}>
      <h2 className={styles['cards-filter__title']}>
        Карточки с фильтром (неконтролируемый инпут)
      </h2>

      <div className={styles['cards-filter__controls']}>
        <input
          ref={inputRef}
          type="text"
          className={styles['cards-filter__input']}
          placeholder="Поиск по названию или описанию..."
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="button"
          className={styles['cards-filter__clear-btn']}
          onClick={handleClear}
        >
          Очистить
        </button>
      </div>

      <CardList cards={filteredCards} />
    </section>
  );
}
