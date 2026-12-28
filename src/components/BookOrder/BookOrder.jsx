import { useState } from 'react';
import {
  GIFT_WRAP_PRICE,
  HARDCOVER_EXTRA_PRICE,
  INITIAL_BOOKS,
  INITIAL_DELIVERY,
} from '../../constants/books';
import { BookCard } from '../BookCard/BookCard';
import { DeliveryOptions } from '../DeliveryOptions/DeliveryOptions';
import { GiftSection } from '../GiftSection/GiftSection';
import { OrderSummary } from '../OrderSummary/OrderSummary';
import styles from './BookOrder.module.css';

export function BookOrder() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [delivery, setDelivery] = useState(INITIAL_DELIVERY);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);

  const handleBookChange = (bookId, patch) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) => (book.id === bookId ? { ...book, ...patch } : book))
    );
    setSent(false);
  };

  const handleBookReset = (bookId) => {
    const initialBook = INITIAL_BOOKS.find((item) => item.id === bookId);
    if (!initialBook) return;

    setBooks((prevBooks) =>
      prevBooks.map((book) => (book.id === bookId ? { ...initialBook } : book))
    );
    setSent(false);
  };

  const handleDeliveryChange = (patch) => {
    setDelivery((prevDelivery) => ({ ...prevDelivery, ...patch }));
    setSent(false);
  };

  const handleGiftChange = (patch) => {
    if ('isGift' in patch) {
      setIsGift(patch.isGift);
    }
    if ('giftNote' in patch) {
      setGiftNote(patch.giftNote);
    }
    setSent(false);
  };

  const handleResetAll = () => {
    setBooks(INITIAL_BOOKS);
    setDelivery(INITIAL_DELIVERY);
    setIsGift(false);
    setGiftNote('');
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (booksCount === 0) return;
    setSent(true);
  };

  const booksCount = books.reduce((sum, book) => sum + book.qty, 0);

  const booksTotal = books.reduce((sum, book) => {
    const extraCover =
      book.type === 'paper' && book.cover === 'hard' ? HARDCOVER_EXTRA_PRICE : 0;
    return sum + book.qty * (book.price + extraCover);
  }, 0);

  const wrapCost =
    delivery.method === 'courier' && delivery.giftWrap ? GIFT_WRAP_PRICE : 0;
  const total = booksTotal + wrapCost;

  const orderData = {
    books: books.filter((book) => book.qty > 0),
    delivery:
      delivery.method === 'pickup'
        ? { method: 'pickup', point: delivery.point }
        : {
            method: 'courier',
            address: delivery.address,
            giftWrap: delivery.giftWrap,
          },
    isGift,
    ...(isGift ? { giftNote } : {}),
    booksCount,
    total,
  };

  return (
    <section className={styles['book-order']}>
      <h2 className={styles['book-order__title']}>Заказ книг</h2>

      <form onSubmit={handleSubmit} className={styles['book-order']}>
        <div className={styles['book-order__books']}>
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onChange={(patch) => handleBookChange(book.id, patch)}
              onReset={() => handleBookReset(book.id)}
            />
          ))}
        </div>

        <div className={styles['book-order__sections']}>
          <DeliveryOptions delivery={delivery} onChange={handleDeliveryChange} />
          <GiftSection
            isGift={isGift}
            giftNote={giftNote}
            onChange={handleGiftChange}
          />
        </div>

        <OrderSummary booksCount={booksCount} total={total} />

        <div className={styles['book-order__actions']}>
          <button
            type="submit"
            className={styles['book-order__submit-btn']}
            disabled={booksCount === 0}
          >
            Оформить заказ
          </button>
          <button
            type="button"
            className={styles['book-order__reset-btn']}
            onClick={handleResetAll}
          >
            Сбросить
          </button>
        </div>
      </form>

      {sent && (
        <div className={styles['book-order__result']}>
          <p className={styles['book-order__result-title']}>Заказ оформлен!</p>
          <pre className={styles['book-order__pre']}>
            {JSON.stringify(orderData, null, 2)}
          </pre>
        </div>
      )}
    </section>
  );
}
