const basketList = document.querySelector('.basket__list');

/**
 * Рендер пустого блока корзины
 */
export const renderEmptyBlock = () => {
  if (!basketList) {
    return;
  }

  const emptyBlockEl = document.createElement('li');
  emptyBlockEl.className = 'basket__empty-block';
  emptyBlockEl.textContent = 'Корзина пока пуста';

  basketList.replaceChildren(emptyBlockEl);
};
