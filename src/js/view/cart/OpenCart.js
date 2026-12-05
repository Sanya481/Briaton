const cartBtn = document.querySelector('[data-js-cart-btn]');

/**
 * Обработка клика вне корзины
 * @param {Function} closeCartCallback
 */
const onOutsideClick = (evt, closeCartCallback) => {
  const btnCart = evt.target.closest('[data-js-cart-btn]');
  const headerBasketBlock = evt.target.closest('.header__basket');
  const addToCartBtn = evt.target.closest('[data-js-add-to-cart]');
  const removeFromCartBtn = evt.target.closest('[data-js-remove-item]');

  if (!headerBasketBlock && !btnCart && !addToCartBtn && !removeFromCartBtn) {
    closeCartCallback();
  }
};

/**
 * Обработка открытия корзины
 * @param {Function} toggleCartCallback
 */
const onCartOpen = (evt, toggleCartCallback) => {
  const cartBtnEl = evt.target.closest('[data-js-cart-btn]');

  if (cartBtnEl) {
    toggleCartCallback();
  }
};

/**
 * Инициализация действий с корзиной
 * @param {Function} toggleCartCallback - Переключение состояния корзины
 * @param {Function} closeCartCallback - Закрытие корзины
 */
export const initCartAction = (toggleCartCallback, closeCartCallback) => {
  if (!cartBtn) {
    return;
  }

  cartBtn.addEventListener('click', (evt) =>
    onCartOpen(evt, toggleCartCallback),
  );

  document.addEventListener('click', (evt) =>
    onOutsideClick(evt, closeCartCallback),
  );
};
