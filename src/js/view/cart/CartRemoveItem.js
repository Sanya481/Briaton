const basketList = document.querySelector('.basket__list');

/**
 * Обработка удаления товара из корзины
 * @param {Function} updateCartCallback
 */
const onRemoveProductInCart = (evt, updateCartCallback) => {
  const removeBtn = evt.target.closest('[data-js-remove-item]');

  if (!removeBtn) {
    return;
  }

  const productId = Number(removeBtn.dataset.productId);
  updateCartCallback(productId);
};

/**
 * Инициализация удаления товара из корзины
 * @param {Function} updateCartCallback - Функция обновления корзины
 */
export const initRemoveCartProduct = (updateCartCallback) => {
  if (!basketList) {
    return;
  }

  basketList.addEventListener('click', (evt) =>
    onRemoveProductInCart(evt, updateCartCallback),
  );
};
