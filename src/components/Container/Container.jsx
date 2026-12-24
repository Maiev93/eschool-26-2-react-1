import { useState } from 'react';
import { LOTR_NAMES } from '../../constants/names';
import { CONTAINER_CARDS } from '../../constants/cards';
import { getRandomItem } from '../../utils/getRandomItem';
import { Greeting } from '../Greeting/Greeting';
import { NameChangeButton } from '../NameChangeButton/NameChangeButton';
import { Card } from '../Card/Card';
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

      <div className={styles['container__cards-grid']}>
        {CONTAINER_CARDS.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            bgColor={card.bgColor}
          >
            {card.badge && <span className={styles['container__badge']}>{card.badge}</span>}
            {card.note && <small>{card.note}</small>}
            {card.strongText && <strong>{card.strongText}</strong>}
          </Card>
        ))}
      </div>
    </section>
  );
}
