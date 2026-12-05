import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

/**
 * Инициализация слайдера товаров дня
 * @param {Array} products - Товары для слайдера
 * @returns {Swiper|null}
 */
export const initDayProductsSlider = (products) => {
  if (!products || products.length === 0) {
    return null;
  }

  const dayProductsSlider = document.querySelector('.day-products__slider');
  if (!dayProductsSlider) {
    return null;
  }

  const swiperBlock = new Swiper(dayProductsSlider, {
    modules: [Navigation],

    loop: true,
    slidesPerView: 1,
    slidesPerGroup: 1,
    spaceBetween: 10,
    grabCursor: true,

    centeredSlides: false,
    speed: 400,
    watchOverflow: true,

    navigation: {
      nextEl: '.day-products__navigation-btn--next',
      prevEl: '.day-products__navigation-btn--prev',
    },

    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
      1280: {
        slidesPerView: 4,
        spaceBetween: 30,
      },
    },
  });

  return swiperBlock;
};
