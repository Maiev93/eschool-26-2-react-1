import styles from './GiftSection.module.css';

export function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <div className={styles.gift}>
      <label className={styles['gift__label']}>
        <input
          type="checkbox"
          checked={isGift}
          onChange={(e) => onChange({ isGift: e.target.checked })}
        />
        Это подарок
      </label>

      {isGift && (
        <textarea
          className={styles['gift__textarea']}
          placeholder="Текст подписи на открытке..."
          value={giftNote}
          onChange={(e) => onChange({ giftNote: e.target.value })}
        />
      )}
    </div>
  );
}
