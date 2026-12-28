import styles from './TimerControls.module.css';

export function TimerControls({
  isRunning,
  seconds,
  onToggle,
  onBack,
  onForward,
  onReset,
}) {
  const toggleBtnClass = [
    styles['timer-controls__btn'],
    isRunning ? styles['_danger'] : styles['_primary'],
  ].join(' ');

  return (
    <div className={styles['timer-controls']}>
      <button type="button" className={toggleBtnClass} onClick={onToggle}>
        {isRunning ? 'Стоп' : 'Старт'}
      </button>

      <button
        type="button"
        className={styles['timer-controls__btn']}
        onClick={onBack}
        disabled={seconds === 0}
      >
        −5 сек
      </button>

      <button
        type="button"
        className={styles['timer-controls__btn']}
        onClick={onForward}
      >
        +5 сек
      </button>

      <button
        type="button"
        className={styles['timer-controls__btn']}
        onClick={onReset}
        disabled={seconds === 0 && !isRunning}
      >
        Сброс
      </button>
    </div>
  );
}
