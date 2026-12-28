import { GIFT_WRAP_PRICE, PICKUP_POINTS } from '../../constants/books';
import styles from './DeliveryOptions.module.css';

export function DeliveryOptions({ delivery, onChange }) {
  return (
    <div className={styles.delivery}>
      <h3 className={styles['delivery__title']}>Способ получения</h3>

      <div className={styles['delivery__methods']}>
        <label className={styles['delivery__label']}>
          <input
            type="radio"
            name="delivery-method"
            checked={delivery.method === 'pickup'}
            onChange={() => onChange({ method: 'pickup' })}
          />
          Самовывоз
        </label>

        <label className={styles['delivery__label']}>
          <input
            type="radio"
            name="delivery-method"
            checked={delivery.method === 'courier'}
            onChange={() => onChange({ method: 'courier' })}
          />
          Курьером
        </label>
      </div>

      {delivery.method === 'pickup' ? (
        <div className={styles['delivery__fields']}>
          <select
            className={styles['delivery__select']}
            value={delivery.point}
            onChange={(e) => onChange({ point: e.target.value })}
          >
            {PICKUP_POINTS.map((point) => (
              <option key={point} value={point}>
                {point}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div className={styles['delivery__fields']}>
          <input
            type="text"
            className={styles['delivery__input']}
            placeholder="Введите адрес доставки"
            value={delivery.address}
            onChange={(e) => onChange({ address: e.target.value })}
          />

          <label className={styles['delivery__label']}>
            <input
              type="checkbox"
              checked={delivery.giftWrap}
              onChange={(e) => onChange({ giftWrap: e.target.checked })}
            />
            Подарочная упаковка (+{GIFT_WRAP_PRICE} ₽)
          </label>
        </div>
      )}
    </div>
  );
}
