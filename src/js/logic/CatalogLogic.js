import { applyFilters } from '@/view/filters/FilterTypes.js';
import { applySort } from '@/view/Sort.js';

/**
 * Пересчёт пагинации
 * @param {Array} products - Товары
 * @param {number} pageNumber - Текущая страница
 * @param {number} itemsPerPage - Товаров на страницу
 * @returns {{currentVisibleProducts: Array, currentPage: number, totalPages: number}}
 */
const recalculatePagination = (products, pageNumber, itemsPerPage) => {
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (pageNumber - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pageProducts = products.slice(startIndex, endIndex);

  return {
    currentVisibleProducts: pageProducts,
    currentPage: pageNumber,
    totalPages,
  };
};

/**
 * Создание логики каталога
 * @param {Object} store - Хранилище каталога
 * @returns {{applyFilters: Function, applySort: Function, calculateFilterCounts: Function, resetFilters: Function, updatePagination: Function}}
 */
export const createCatalogLogic = (store) => {
  /**
   * Применение фильтров
   * @param {Object} newFilters - Новые фильтры
   */
  const applyFiltersToStore = (newFilters) => {
    const currentState = store.getState();
    const combinedFilters = { ...currentState.filters, ...newFilters };

    const filteredProducts = applyFilters(
      currentState.allProducts,
      combinedFilters,
    );
    const sortedProducts = applySort(filteredProducts, currentState.sortBy);
    const paginationData = recalculatePagination(
      sortedProducts,
      1,
      currentState.itemsPerPage,
    );

    store.setState({
      currentProducts: sortedProducts,
      filters: combinedFilters,
      ...paginationData,
    });
  };

  /**
   * Применение сортировки
   * @param {string} newSortBy - Тип сортировки
   */
  const applySortToStore = (newSortBy) => {
    const currentState = store.getState();

    let sortedProducts;
    if (newSortBy === 'default') {
      sortedProducts = applyFilters(
        currentState.allProducts,
        currentState.filters,
      );
    } else {
      sortedProducts = applySort(currentState.currentProducts, newSortBy);
    }

    const paginationData = recalculatePagination(
      sortedProducts,
      1,
      currentState.itemsPerPage,
    );

    store.setState({
      currentProducts: sortedProducts,
      sortBy: newSortBy,
      ...paginationData,
    });
  };

  /**
   * Сброс фильтров
   */
  const resetFilters = () => {
    const currentState = store.getState();

    const sortedProducts = applySort(
      currentState.allProducts,
      currentState.sortBy,
    );

    const paginationData = recalculatePagination(
      sortedProducts,
      1,
      currentState.itemsPerPage,
    );

    store.setState({
      currentProducts: sortedProducts,
      filters: { status: 'all-item' },
      ...paginationData,
    });
  };

  /**
   * Подсчёт количества товаров по типам
   */
  const calculateFilterCounts = () => {
    const currentState = store.getState();
    const counts = {};

    currentState.allProducts.forEach((product) => {
      product?.type.forEach((typeProduct) => {
        counts[typeProduct] = (counts[typeProduct] || 0) + 1;
      });
    });

    store.setState({ productTypeCounts: counts });
  };

  /**
   * Обновление пагинации
   * @param {number} newPage - Новая страница
   */
  const updatePagination = (newPage) => {
    const currentState = store.getState();

    const paginationData = recalculatePagination(
      currentState.currentProducts,
      newPage,
      currentState.itemsPerPage,
    );

    store.setState(paginationData);
  };

  return {
    applyFilters: applyFiltersToStore,
    applySort: applySortToStore,
    calculateFilterCounts,
    resetFilters,
    updatePagination,
  };
};
