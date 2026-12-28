export function getRandomItem(items, excludeItem) {
    const availableItems = excludeItem
        ? items.filter((item) => item !== excludeItem)
        : items;

    const randomIndex = Math.floor(Math.random() * availableItems.length);
    return availableItems[randomIndex];
}
