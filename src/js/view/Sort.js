const sortBlock = document.querySelector('[data-js-sort]');

/**
 * Сортировка товаров по заданному критерию
 * @param {Array} products - Исходный массив (не мутируется)
 * @param {string} sortType - 'price-min' | 'price-max' | 'rating-max' | 'default'
 * @returns {Array} Новый отсортированный массив
 */
export const applySort = (products, sortType) => {
  if (!sortType) {
    return [...products];
  }

  const sorted = [...products];
  switch (sortType) {
    case 'price-min':
      sorted.sort((a, b) => a.price.new - b.price.new);
      break;
    case 'price-max':
      sorted.sort((a, b) => b.price.new - a.price.new);
      break;
    case 'rating-max':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    default:
      return sorted;
  }

  return sorted;
};

/**
 * Обработчик изменения сортировки
 * @param {Function} updateSortCallback
 */
const onChangeSort = (evt, updateSortCallback) => {
  const sortValue = evt.target.value;
  updateSortCallback(sortValue);
};

/**
 * Инициализация сортировки
 * @param {Function} updateSortCallback - Функция обновления сортировки
 */
export const initSort = (updateSortCallback) => {
  if (!sortBlock) {
    return;
  }

  sortBlock.addEventListener('change', (evt) =>
    onChangeSort(evt, updateSortCallback),
  );
};
