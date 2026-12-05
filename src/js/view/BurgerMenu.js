import createFocusTrap from '@/utils/FocusTrap.js';

/**
 * Инициализация бургер-меню
 */
const initSideMenu = () => {
  const body = document.body;
  const burgerMenuBtn = document.querySelector('[data-js-burger-btn]');
  const sideMenu = document.querySelector('.main-menu');
  const mainMenuCloseBtn = document.querySelector('[data-js-menu-close]');

  if (!burgerMenuBtn || !sideMenu || !mainMenuCloseBtn) {
    return;
  }

  let isMenuOpen = false;
  let removeFocusTrap = null;

  const openSideMenu = (evt) => {
    evt.stopPropagation();
    isMenuOpen = true;

    sideMenu.classList.add('main-menu--active');
    body.classList.add('menu-open');

    sideMenu.setAttribute('aria-hidden', 'false');
    sideMenu.setAttribute('aria-modal', 'true');
    sideMenu.setAttribute('role', 'dialog');

    removeFocusTrap = createFocusTrap(sideMenu);

    const firstFocusableElement = sideMenu.querySelector(
      'button, [href], [tabindex="0"]',
    );
    if (firstFocusableElement) {
      firstFocusableElement.focus();
    }

    addEventListeners();
  };

  const closeSideMenu = () => {
    isMenuOpen = false;

    sideMenu.classList.remove('main-menu--active');
    body.classList.remove('menu-open');

    sideMenu.setAttribute('aria-hidden', 'true');
    sideMenu.removeAttribute('aria-modal');
    sideMenu.removeAttribute('role');

    if (removeFocusTrap) {
      removeFocusTrap();
      removeFocusTrap = null;
    }

    burgerMenuBtn.focus();

    removeEventListeners();
  };

  const handleEscBtn = (evt) => {
    if (evt.key === 'Escape') {
      closeSideMenu();
    }
  };

  const handleClickOutside = (evt) => {
    const isMenu = evt.target.closest('.main-menu__wrapper');

    if (isMenuOpen && !isMenu) {
      closeSideMenu();
    }
  };

  const addEventListeners = () => {
    mainMenuCloseBtn.addEventListener('click', closeSideMenu);
    document.addEventListener('keydown', handleEscBtn);
    document.addEventListener('click', handleClickOutside);
  };

  const removeEventListeners = () => {
    mainMenuCloseBtn.removeEventListener('click', closeSideMenu);
    document.removeEventListener('keydown', handleEscBtn);
    document.removeEventListener('click', handleClickOutside);
  };

  burgerMenuBtn.addEventListener('click', openSideMenu);
};

export default initSideMenu;
