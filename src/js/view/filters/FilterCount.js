const customCheckboxList = document.querySelectorAll('.custom-checkbox');

/**
 * Словарь для отображения счётчиков фильтров
 */
const filterCounts = {};

customCheckboxList.forEach((checkbox) => {
  const type = checkbox.querySelector('.custom-checkbox__field').value;
  const element = checkbox.querySelector('.custom-checkbox__count');

  if (element) {
    filterCounts[type] = element;
  }
});

/**
 * Обновление счётчиков фильтров
 * @param {Object} counts - Объект с количеством товаров по типам
 */
export const updateFilterCounts = (counts) => {
  Object.keys(counts).forEach((type) => {
    if (filterCounts[type]) {
      filterCounts[type].textContent = counts[type];
    }
  });
};
