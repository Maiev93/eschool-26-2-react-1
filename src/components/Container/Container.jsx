import { useState } from 'react';
import { LOTR_NAMES } from '../../constants/names';
import { getRandomItem } from '../../utils/getRandomItem';
import { Greeting } from '../Greeting/Greeting';
import { NameChangeButton } from '../NameChangeButton/NameChangeButton';
import styles from './Container.module.css';

export function Container() {
  const [name, setName] = useState(() => getRandomItem(LOTR_NAMES));
  const [isChanged, setIsChanged] = useState(false);

  const handleNameChange = () => {
    setName((prevName) => getRandomItem(LOTR_NAMES, prevName));
    setIsChanged(true);
  };

  return (
    <section className={styles.container}>
      <div className={styles['container__top-bar']}>
        <Greeting name={name} isChanged={isChanged} />
        <NameChangeButton onNameChange={handleNameChange} />
      </div>
    </section>
  );
}
