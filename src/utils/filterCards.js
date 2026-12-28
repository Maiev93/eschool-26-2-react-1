export function filterCards(cards, query) {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
        return cards;
    }

    return cards.filter(
        (card) =>
            card.title.toLowerCase().includes(normalizedQuery) ||
            card.description.toLowerCase().includes(normalizedQuery)
    );
}
