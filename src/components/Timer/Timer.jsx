import { useEffect, useState } from 'react';
import { TimerDisplay } from '../TimerDisplay/TimerDisplay';
import { TimerControls } from '../TimerControls/TimerControls';
import styles from './Timer.module.css';

const STEP_SECONDS = 5;

export function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  const handleToggle = () => {
    setIsRunning((prev) => !prev);
  };

  const handleBack = () => {
    setSeconds((prev) => Math.max(0, prev - STEP_SECONDS));
  };

  const handleForward = () => {
    setSeconds((prev) => prev + STEP_SECONDS);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <section className={styles.timer}>
      <h2 className={styles['timer__title']}>Таймер</h2>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        seconds={seconds}
        onToggle={handleToggle}
        onBack={handleBack}
        onForward={handleForward}
        onReset={handleReset}
      />
    </section>
  );
}
