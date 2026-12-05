const catalogPagination = document.querySelector('[data-js-pagination]');

/**
 * Рендер пагинации
 * @param {number} totalPages - Общее количество страниц
 * @param {number} currentPage - Текущая страница
 */
export const renderPagination = (totalPages, currentPage) => {
  if (!catalogPagination) {
    return;
  }

  if (totalPages <= 1) {
    catalogPagination.style.display = 'none';
    catalogPagination.innerHTML = '';
    return;
  }

  catalogPagination.style.display = '';

  const fragment = document.createDocumentFragment();

  for (let page = 1; page <= totalPages; page++) {
    const paginationEl = document.createElement('li');
    paginationEl.className = 'catalog__pagination-item';
    const activeClass = currentPage === page ? 'active' : '';

    paginationEl.innerHTML = `
      <button class="catalog__pagination-link ${activeClass}" data-page="${page}">
        ${page}
      </button>
    `;
    fragment.appendChild(paginationEl);
  }

  catalogPagination.innerHTML = '';
  catalogPagination.appendChild(fragment);
};

/**
 * Обработчик кликов по пагинации
 * @param {Function} updatePageCallback
 */
const handlePaginationClick = (evt, updatePageCallback) => {
  const btn = evt.target.closest('.catalog__pagination-link');
  if (!btn) {
    return;
  }

  const clickedPage = Number(btn.dataset.page);
  updatePageCallback(clickedPage);
};

/**
 * Инициализация пагинации
 * @param {Function} updatePageCallback - Функция обновления страницы
 */
export const initPagination = (updatePageCallback) => {
  if (!catalogPagination) {
    return;
  }

  catalogPagination.addEventListener('click', (evt) => {
    handlePaginationClick(evt, updatePageCallback);
  });
};
