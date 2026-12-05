/**
 * Форматирует цену с разделителями тысяч
 * @param {number} price - Цена для форматирования
 * @returns {string} Отформатированная цена
 */
export const formatPrice = (price) => {
  if (typeof price !== 'number' || Number.isNaN(price)) {
    return '0';
  }

  return new Intl.NumberFormat('ru-RU', {
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};
