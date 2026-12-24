import styles from './Greeting.module.css';

export function Greeting({ name, isChanged }) {
  const message = isChanged
    ? `Привет, у тебя поменялось имя, теперь ты ${name}!`
    : `Привет, ${name}!`;

  return <p className={styles.greeting}>{message}</p>;
}
