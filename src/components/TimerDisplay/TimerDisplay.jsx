import { formatTime } from '../../utils/formatTime';
import styles from './TimerDisplay.module.css';

export function TimerDisplay({ seconds }) {
  return <div className={styles['timer-display']}>{formatTime(seconds)}</div>;
}
