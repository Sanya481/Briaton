const filterStatusList = document.querySelector('[data-js-filter-status]');

/**
 * Обработка изменения статуса фильтра
 * @param {Function} updateStatusCallback
 */
const onChangeStatusFilters = (evt, updateStatusCallback) => {
  const radioField = evt.target.closest('.custom-radio__field');

  if (radioField?.checked) {
    updateStatusCallback({ status: radioField.value });
  }
};

/**
 * Инициализация фильтров статуса
 * @param {Function} updateStatusCallback - Функция обновления статуса
 */
export const initStatusFilters = (updateStatusCallback) => {
  if (!filterStatusList) {
    return;
  }

  filterStatusList.addEventListener('change', (evt) =>
    onChangeStatusFilters(evt, updateStatusCallback),
  );
};
