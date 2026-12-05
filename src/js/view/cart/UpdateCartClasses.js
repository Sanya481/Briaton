const headerBasket = document.querySelector('.header__basket');

/**
 * Обновление классов корзины
 * @param {boolean} isOpen - Состояние корзины
 */
export const updateCartClasses = (isOpen) => {
  if (!headerBasket) {
    return;
  }

  headerBasket.classList.toggle('basket--active', isOpen);
};
