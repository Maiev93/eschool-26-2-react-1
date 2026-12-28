const BASE_URL = '/api';

export async function getQuote({ category, isInitial, signal }) {
    let endpoint = `${BASE_URL}/quoteoftheday`;

    if (category) {
        endpoint = `${BASE_URL}/randomquotes?categories=${encodeURIComponent(category)}`;
    } else if (!isInitial) {
        endpoint = `${BASE_URL}/randomquotes`;
    }

    const response = await fetch(endpoint, { signal });

    if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
    }

    const data = await response.json();
    const firstQuote = Array.isArray(data) ? data[0] : null;

    if (!firstQuote) {
        throw new Error('Цитата не найдена');
    }

    return firstQuote;
}
