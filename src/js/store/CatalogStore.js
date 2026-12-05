/**
 * Создание хранилища каталога
 * @param {Array} initialProducts - Начальные товары
 * @returns {{getState: Function, setState: Function, subscribe: Function}}
 */
export const createCatalogStore = (initialProducts = []) => {
  let state = {
    allProducts: [...initialProducts],
    currentProducts: [...initialProducts],
    currentVisibleProducts: [],
    filters: { status: 'all-item' },
    productTypeCounts: {},
    sortBy: 'default',
    currentPage: 1,
    itemsPerPage: 6,
    totalPages: 0,
  };

  let listeners = [];

  const getState = () => {
    return { ...state };
  };

  const setState = (newState) => {
    state = { ...state, ...newState };
    listeners.forEach((listener) => {
      listener(state);
    });
  };

  const subscribe = (listener) => {
    listeners.push(listener);

    return () => {
      listeners = listeners.filter((lis) => lis !== listener);
    };
  };

  return {
    getState,
    setState,
    subscribe,
  };
};
