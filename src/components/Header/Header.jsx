import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles['header__title']}>Это мой React-проект!</h1>
    </header>
  );
}
