import tippy from 'tippy.js';
import { v4 as uuidv4 } from 'uuid';

import 'tippy.js/dist/tippy.css';
import { sprite } from '../Images.js';
import { formatPrice } from './PriceFormatter.js';

const CITY = {
  moscow: 'Москва',
  orenburg: 'Оренбург',
  saintPetersburg: 'Санкт-Петербург',
};

/**
 * Создает HTML для визуальной части карточки товара
 * @param {Object} productData - Данные товара
 * @param {string} productData.name - Название товара
 * @param {string} productData.image - URL изображения товара
 * @param {string} productData.id - id товара
 * @returns {string} HTML-строка визуальной части карточки
 */
const createProductCardVisual = ({ id, name, image }) => {
  return `
  <div class="product-card__visual" tabindex="0" role="button" aria-label="${name}">
    <img
      class="product-card__img"
      src="${image}"
      height="436"
      width="290"
      alt="${name}"
      loading="lazy"
    />
    <div class="product-card__more">
      <button
        type="button"
        class="product-card__link btn btn--icon"
        data-product-id=${id}
        data-js-add-to-cart
        aria-label="Добавить ${name} в корзину">
          <span class="btn__text">В корзину</span>
          <svg width="24" height="24" aria-hidden="true">
            <use xlink:href="${sprite}#icon-basket"></use>
          </svg>
      </button>
      <a href="#" class="product-card__link btn btn--secondary">
        <span class="btn__text">Подробнее</span>
      </a>
    </div>
  </div>
  `;
};

/**
 * Создает HTML для информационной части карточки товара
 * @param {Object} productData - Данные товара
 * @param {string} productData.name - Название товара
 * @param {Object} productData.price - Цены товара
 * @param {number} productData.price.old - Старая цена
 * @param {number} productData.price.new - Новая цена
 * @param {Object} productData.availability - Наличие в городах
 * @returns {string} HTML-строка информационной части карточки
 */
const createProductCardInfo = ({ name, price, availability }) => {
  const tooltipId = uuidv4();
  const contentId = uuidv4();

  return `
  <div class="product-card__info">
    <h2 class="product-card__title">${name}</h2>
    <div class="product-card__price-info">
      <span class="product-card__old">
        <span class="product-card__old-number">${formatPrice(price.old)}</span>
        <span class="product-card__old-add">₽</span>
      </span>    
      <span class="product-card__price">
        <span class="product-card__price-number">${formatPrice(price.new)}</span>
        <span class="product-card__price-add">₽</span>
      </span>
    </div>
    <div class="product-card__tooltip tooltip">
      <button class="tooltip__btn" data-tooltip-id=${tooltipId} aria-describedby=${contentId} aria-label="Показать подсказку">
        <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
          <use xlink:href="${sprite}#icon-i"></use>
        </svg>
      </button>
      <div class="tooltip__content day-product" id=${contentId}>
        <span class="tooltip__text">Наличие товара по городам:</span>
        <ul class="tooltip__list">
           ${Object.entries(availability)
             .map(
               ([city, count]) => `
            <li class="tooltip__item">
              <span class="tooltip__text">
                ${CITY[city]}: <span class="tooltip__count">${count}</span>
              </span>
            </li>
          `,
             )
             .join('')}
        </ul>
      </div>
    </div>
  </div>
  `;
};

const initTooltips = () => {
  const tooltipBtns = document.querySelectorAll('[data-tooltip-id]');

  tooltipBtns.forEach((btn) => {
    const contentId = btn.getAttribute('aria-describedby');
    const contentElement = document.getElementById(contentId);

    if (contentElement) {
      tippy(btn, {
        content: contentElement.innerHTML,
        allowHTML: true,
        aria: {
          content: 'describedby',
        },
        theme: 'light',
        placement: 'top-end',
      });
    }
  });
};

/**
 * Создает DOM-элемент товара для каталога
 * @param {Object} product - Данные товара
 * @returns {HTMLLIElement} Элемент списка каталога
 */
const createProductItem = (product, className) => {
  const li = document.createElement('li');
  li.className = className;

  li.innerHTML = `          
      ${createProductCardInfo(product)}
      ${createProductCardVisual(product)}          
      `;
  return li;
};

/**
 * Рендер товаров в контейнере
 * @param {HTMLElement} container - Контейнер для рендера
 * @param {Array} products - Товары для отображения
 * @param {string} className - Класс элементов
 */
export const renderProducts = (container, products, className) => {
  if (!container) {
    return;
  }

  const fragment = document.createDocumentFragment();

  const productsElements = products.map((product) =>
    createProductItem(product, className),
  );

  productsElements.forEach((li) => {
    fragment.appendChild(li);
  });

  container.replaceChildren(fragment);

  initTooltips();
};
