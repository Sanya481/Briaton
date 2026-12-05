const filterTypeList = document.querySelector('[data-js-filter-list]');

/**
 * Фильтрация товаров
 * @param {Array} products - массив товаров
 * @param {Object} filters - объект фильтров
 * @returns {Array} отфильтрованные товары
 */
export const applyFilters = (products, filters) => {
  const filterKeys = Object.keys(filters);
  const activeTypes = filterKeys.filter((type) => {
    if (type === 'status' || type === 'sortBy') {
      return false;
    }
    return filters[type];
  });

  const statusFilter = filters.status || 'all-item';

  return products.filter((product) => {
    const hasAvailability = Object.values(product.availability).some(
      (count) => count > 0,
    );

    let matchesStatus = true;
    if (statusFilter === 'instock') {
      matchesStatus = hasAvailability;
    }

    const matchesType =
      activeTypes.length === 0 ||
      product.type.some((type) => activeTypes.includes(type));

    return matchesStatus && matchesType;
  });
};

/**
 * Обработчик изменения фильтров
 * @param {Function} updateFiltersCallback
 */
const onChangeFilters = (evt, updateFiltersCallback) => {
  if (evt.target.type === 'checkbox') {
    const filterValue = evt.target.value;
    const isChecked = evt.target.checked;

    const filterUpdate = { [filterValue]: isChecked };
    updateFiltersCallback(filterUpdate);
  }
};

/**
 * Инициализация фильтров типов
 * @param {Function} updateFiltersCallback - Функция обновления фильтров
 */
export const initTypeFilters = (updateFiltersCallback) => {
  if (!filterTypeList) {
    return;
  }

  filterTypeList.addEventListener('change', (evt) =>
    onChangeFilters(evt, updateFiltersCallback),
  );
};
