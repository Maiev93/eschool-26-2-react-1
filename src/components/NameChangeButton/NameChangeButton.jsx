import styles from './NameChangeButton.module.css';

export function NameChangeButton({ onNameChange }) {
  return (
    <button type="button" className={styles.button} onClick={onNameChange}>
      Сменить имя
    </button>
  );
}
