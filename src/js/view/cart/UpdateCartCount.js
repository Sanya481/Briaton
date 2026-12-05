const cartCountEl = document.querySelector('[data-js-cart-count]');

/**
 * Обновление счётчика товаров в корзине
 * @param {string} cartCount - Количество товаров
 */
export const updateCartCount = (cartCount) => {
  if (!cartCountEl) {
    return;
  }
  cartCountEl.textContent = cartCount;
};
