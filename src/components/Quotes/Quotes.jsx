import { useEffect, useState } from 'react';
import { getQuote } from '../../api/quotesApi';
import { QuoteCard } from '../QuoteCard/QuoteCard';
import { CategorySelect } from '../CategorySelect/CategorySelect';
import styles from './Quotes.module.css';

export function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadQuote() {
      setStatus('loading');
      setErrorMessage('');

      try {
        const result = await getQuote({
          category,
          isInitial: requestId === 0,
          signal: controller.signal,
        });

        setQuote(result);
        setStatus('success');
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }
        setErrorMessage(error.message || 'Не удалось загрузить цитату');
        setStatus('error');
      }
    }

    loadQuote();

    return () => {
      controller.abort();
    };
  }, [category, requestId]);

  const handleRandomClick = () => {
    setCategory('');
    setRequestId((prev) => prev + 1);
  };

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    setRequestId((prev) => prev + 1);
  };

  const handleRetry = () => {
    setRequestId((prev) => prev + 1);
  };

  const isLoading = status === 'loading';

  return (
    <section className={styles.quotes}>
      <h2 className={styles['quotes__title']}>Цитаты</h2>

      <div className={styles['quotes__controls']}>
        <button
          type="button"
          className={styles['quotes__btn']}
          onClick={handleRandomClick}
          disabled={isLoading}
        >
          Получить случайную цитату
        </button>

        <CategorySelect
          value={category}
          onChange={handleCategoryChange}
          disabled={isLoading}
        />
      </div>

      {status === 'loading' && (
        <p className={styles['quotes__status']}>Загрузка...</p>
      )}

      {status === 'error' && (
        <div className={styles['quotes__error']}>
          <span>Ошибка: {errorMessage}</span>
          <button
            type="button"
            className={styles['quotes__retry-btn']}
            onClick={handleRetry}
          >
            Повторить
          </button>
        </div>
      )}

      {status === 'success' && <QuoteCard quote={quote} />}
    </section>
  );
}
