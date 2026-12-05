const catalogList = document.querySelector('.catalog__list');
const dayProductsList = document.querySelector('.day-products__list');

/**
 * Обработка добавления товара в корзину
 * @param {Function} updateCartProduct
 */
const onAddToCart = (evt, updateCartProduct) => {
  const addToCartBtn = evt.target.closest('[data-js-add-to-cart]');

  if (addToCartBtn) {
    const productId = Number(addToCartBtn.dataset.productId);
    updateCartProduct(productId);
  }
};

/**
 * Инициализация добавления товара в корзину
 * @param {Function} updateCartProduct
 */
export const initAddToCartProduct = (updateCartProduct) => {
  if (!catalogList) {
    console.error('Список каталога не найден');
    return;
  }

  if (!dayProductsList) {
    console.error('Список товаров дня не найден');
    return;
  }

  catalogList.addEventListener('click', (evt) =>
    onAddToCart(evt, updateCartProduct),
  );

  dayProductsList.addEventListener('click', (evt) =>
    onAddToCart(evt, updateCartProduct),
  );
};
