import { sprite } from '../../Images';
import { formatPrice } from '../../utils/PriceFormatter';

const basketList = document.querySelector('[data-js-basket-list]');

/**
 * Генерация HTML карточки товара в корзине
 * @param {{id: number, name: string, image: string, price: Object}} product
 * @returns {string}
 */
const renderCartProduct = ({ id, name, image, price }) => `
    <div class="basket__img">
      <img
        src="${image}"
        alt="${name}"
        height="60"
        width="60"
      />
    </div>
    <span class="basket__name">${name}</span>
    <span class="basket__price">${formatPrice(price.new)} руб</span>
    <button
      class="basket__item-close"
      type="button"
      data-product-id="${id}"
      data-js-remove-item
      aria-label="Удалить ${name}"
    >
      <svg class="main-menu__icon" width="24" height="24" aria-hidden="true">
        <use xlink:href="${sprite}#icon-close"></use>
      </svg>
    </button>
  `;

/**
 * Создание элемента товара
 * @param {Object} product - Товар
 * @returns {HTMLLIElement}
 */
const createProductItem = (product) => {
  const liEl = document.createElement('li');
  liEl.className = 'basket__item';
  liEl.innerHTML = renderCartProduct(product);

  return liEl;
};

/**
 * Отрисовка товаров в корзине
 * @param {Array} products - Товары для отображения
 */
export const renderCartProducts = (products) => {
  if (!basketList) {
    return;
  }

  const fragment = document.createDocumentFragment();
  const cartProductsEls = products.map((product) => createProductItem(product));

  cartProductsEls.forEach((li) => {
    fragment.appendChild(li);
  });
  basketList.replaceChildren(fragment);
};
