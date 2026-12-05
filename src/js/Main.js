import { renderProducts } from '@/utils/ProductRender.js';
import getProducts from '@/api/Api.js';
import initSideMenu from '@/view/BurgerMenu.js';
import initCitySelector from '@/view/LocationMenu.js';
import { initAccordion } from '@/view/Accordion.js';
import { initDayProductsSlider } from '@/view/DayProductsSlider.js';

import '@/view/feedbackForm/FeedbackForm.js';
import { initCatalog } from '@/controller/Catalog.js';
import { initCart } from '@/controller/Cart.js';
import { createCatalogStore } from '@/store/CatalogStore.js';
import { createCartStore } from '@/store/CartStore.js';

import '../scss/style.scss';

const dayProductsList = document.querySelector('.day-products__list');

// все товары
let products = [];

const initApp = async () => {
  try {
    products = await getProducts();
    const goodsOfDay = products.filter((product) => product.goodsOfDay);
    const catalogStore = createCatalogStore(products);
    const cartStore = createCartStore();
    initCatalog(catalogStore);
    initCart(cartStore, catalogStore);

    // Товары дня
    renderProducts(
      dayProductsList,
      goodsOfDay,
      'day-products__item product-card swiper-slide',
    );

    initSideMenu();
    initCitySelector();
    // initTooltipProduct()
    initAccordion();
    setTimeout(() => {
      initDayProductsSlider(goodsOfDay);
    }, 200);
  } catch (error) {
    console.error('Ошибка при получении данных:', error.message);
  }
};

// Запуск при полной загрузке DOM
window.addEventListener('DOMContentLoaded', initApp);
