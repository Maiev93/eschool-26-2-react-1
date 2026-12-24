export const CONTAINER_CARDS = [
    {
      id: 1,
      title: 'Компоненты',
      description: 'Интерфейс разбивается на независимые переиспользуемые блоки.',
      bgColor: 'blue',
      badge: 'Основа React',
    },
    {
      id: 2,
      title: 'Props',
      description: 'Данные передаются сверху вниз от родителя к дочерним компонентам.',
      bgColor: 'green',
      note: 'Только для чтения',
    },
    {
      id: 3,
      title: 'State',
      description: 'Внутреннее состояние компонента, изменение которого запускает рендер.',
      bgColor: 'yellow',
    },
    {
      id: 4,
      title: 'Children',
      description: 'Специальный пропс для передачи вложенной разметки внутрь компонента.',
      bgColor: 'purple',
      strongText: 'Аналог слотов во Vue',
    },
    {
      id: 5,
      title: 'CSS Modules',
      description: 'Локальная область видимости классов без конфликтов имён.',
      bgColor: 'pink',
    },
    {
      id: 6,
      title: 'Однонаправленный поток',
      description: 'Данные вниз через props, события вверх через колбэки.',
      bgColor: 'gray',
      badge: 'Unidirectional Data Flow',
    },
  ];
  