import { renderProducts } from '@/utils/ProductRender.js';
import { createCatalogLogic } from '@/logic/CatalogLogic.js';
import { initPagination, renderPagination } from '@/view/Pagination.js';
import { initSort } from '@/view/Sort.js';
import { initTypeFilters } from '@/view/filters/FilterTypes.js';
import { initStatusFilters } from '@/view/filters/FilterStatus.js';
import { initResetFormFilters } from '@/view/filters/ResetFilters.js';
import { updateFilterCounts } from '@/view/filters/FilterCount.js';

const catalogList = document.querySelector('.catalog__list');

let catalogStore;
let catalogLogic;

/**
 * Инициализация каталога
 * @param {Object} receivedStore - Хранилище каталога
 */
export const initCatalog = (receivedStore) => {
  catalogStore = receivedStore;
  catalogLogic = createCatalogLogic(catalogStore);

  catalogLogic.calculateFilterCounts();
  updateFilterCounts(catalogStore.getState().productTypeCounts);

  initTypeFilters((newFilters) => {
    catalogLogic.applyFilters(newFilters);
  });

  initStatusFilters((newFilters) => {
    catalogLogic.applyFilters(newFilters);
  });

  initSort((newSortBy) => {
    catalogLogic.applySort(newSortBy);
  });

  initPagination((pageNumber) => {
    catalogLogic.updatePagination(pageNumber);
  });

  catalogStore.subscribe(() => {
    updateCatalog();
  });

  catalogLogic.updatePagination(1);
  initResetFormFilters(() => {
    catalogLogic.resetFilters();
  });
};

/**
 * Обновление отображения каталога
 */
export const updateCatalog = () => {
  const state = catalogStore.getState();

  renderProducts(
    catalogList,
    state.currentVisibleProducts || [],
    'catalog__item product-card',
  );
  renderPagination(state.totalPages, state.currentPage);
};
