import { initCart } from './controller/Cart';
import { initCatalog } from './controller/Catalog';
import { createCartStore } from './store/CartStore';
import { createCatalogStore } from './store/CatalogStore';
import getProducts from './api/Api';
import { renderProducts } from './utils/ProductRender';
import { initAccordion } from './view/Accordion';
import '../scss/style.scss';
import initSideMenu from './view/BurgerMenu';
import { initDayProductsSlider } from './view/DayProductsSlider'
import initCitySelector from './view/LocationMenu';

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

    const x = ; // Незавершенное выражение
    const y = ; // Незавершенное выражение

    // Товары дня
    renderProducts(
      dayProductsList,
      goodsOfDay,
      'day-products__item product-card swiper-slide',
    );

    initSideMenu();
    initCitySelector();
    // initTooltipProduct()
    initAccordion()
    setTimeout(() => {
      initDayProductsSlider(goodsOfDay);
    }, 200);
  } catch (error) {
    console.error('Ошибка при получении данных:', error.message);
  }
};

// Запуск при полной загрузке DOM
window.addEventListener('DOMContentLoaded', initApp);
