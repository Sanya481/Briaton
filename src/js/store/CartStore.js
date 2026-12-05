/**
 * Создание хранилища корзины
 * @param {Array} initialProducts - Начальные товары
 * @returns {{getState: Function, setState: Function, subscribe: Function}}
 */
export const createCartStore = (initialProducts = []) => {
  let state = {
    allProducts: [...initialProducts],
    cartProducts: [],
    totalCount: 0,
    totalAmount: 0,
    isOpen: false,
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
