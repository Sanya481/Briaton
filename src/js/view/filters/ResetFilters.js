const resetFiltersBtn = document.querySelector('.catalog-form__reset');

/**
 * Обработчик сброса фильтров
 * @param {Function} resetFiltersCallback
 */
const onResetFilters = (evt, resetFiltersCallback) => {
  const resetBtn = evt.target.closest('.catalog-form__reset');

  if (resetBtn) {
    resetFiltersCallback();
  }
};

/**
 * Инициализация сброса фильтров
 * @param {Function} resetFiltersCallback - Функция сброса фильтров
 */
export const initResetFormFilters = (resetFiltersCallback) => {
  if (!resetFiltersBtn) {
    return;
  }

  resetFiltersBtn.addEventListener('click', (evt) =>
    onResetFilters(evt, resetFiltersCallback),
  );
};
