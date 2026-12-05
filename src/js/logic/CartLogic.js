/**
 * Расчёт итоговых показателей корзины
 * @param {Array} products - Товары в корзине
 * @returns {{totalCount: number, totalAmount: number}}
 */
const calculateCartTotals = (products) => {
  const totalCount = products.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = products.reduce(
    (sum, item) => sum + item.price.new * item.quantity,
    0,
  );

  return { totalCount, totalAmount };
};

/**
 * Создание логики корзины
 * @param {Object} cartStore - Хранилище корзины
 * @param {Object} catalogStore - Хранилище каталога
 * @returns {{addItemToCart: Function, removeItemFromCart: Function}}
 */
export const createCartLogic = (cartStore, catalogStore) => {
  /**
   * Добавление товара в корзину
   * @param {string|number} productId - ID товара
   */
  const addItemToCart = (productId) => {
    const cartState = cartStore.getState();
    const catalogState = catalogStore.getState();

    const existingProduct = cartState.cartProducts.some(
      (product) => product.id === productId,
    );

    let newCartProducts;

    if (!existingProduct) {
      const productToAdd = catalogState.allProducts.find(
        (product) => product.id === productId,
      );

      newCartProducts = [
        ...cartState.cartProducts,
        { ...productToAdd, quantity: 1 },
      ];
    } else {
      newCartProducts = cartState.cartProducts.map((product) =>
        product.id === productId
          ? { ...product, quantity: product.quantity + 1 }
          : product,
      );
    }

    cartStore.setState({
      cartProducts: newCartProducts,
      ...calculateCartTotals(newCartProducts),
    });
  };

  /**
   * Удаление товара из корзины
   * @param {string|number} productId - ID товара
   */
  const removeItemFromCart = (productId) => {
    const cartState = cartStore.getState();

    const newCartProducts = cartState.cartProducts.filter(
      (product) => product.id !== productId,
    );

    cartStore.setState({
      cartProducts: newCartProducts,
      ...calculateCartTotals(newCartProducts),
    });
  };

  return {
    addItemToCart,
    removeItemFromCart,
  };
};
