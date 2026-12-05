import createFocusTrap from '@/utils/FocusTrap.js';

/**
 * Инициализация меню выбора города
 */
const initCitySelector = () => {
  const locationCityBtn = document.querySelector('[data-js-location-btn]');
  const locationCityName = document.querySelector('.location__city-name');
  const locationSublist = document.querySelector('.location__sublist');

  if (!locationCityBtn || !locationCityName || !locationSublist) {
    return;
  }

  let removeFocusTrap = null;

  const handleSelectCity = ({ target }) => {
    const cityBtn = target.classList.contains('location__sublink');
    if (!cityBtn) {
      return;
    }

    const selectedCity = target.textContent;
    locationCityName.textContent = selectedCity;

    closeCityMenu();
  };

  const handleEscKey = (evt) => {
    if (
      locationCityBtn.classList.contains('location__city--active') &&
      evt.key === 'Escape'
    ) {
      closeCityMenu();
    }
  };

  const handleClickOutside = (evt) => {
    const isMenuOpen = locationCityBtn.classList.contains(
      'location__city--active',
    );

    const isClickInside =
      evt.target.contains(locationSublist) ||
      locationCityBtn.contains(evt.target);

    if (isMenuOpen && !isClickInside) {
      closeCityMenu();
    }
  };

  const closeCityMenu = () => {
    locationCityBtn.classList.remove('location__city--active');

    locationCityBtn.setAttribute('aria-expanded', 'false');
    locationSublist.setAttribute('aria-hidden', 'true');

    const items = locationSublist.querySelectorAll('.location__sublink');
    items.forEach((item) => {
      item.tabIndex = -1;
    });

    if (removeFocusTrap) {
      removeFocusTrap();
      removeFocusTrap = null;
    }

    locationCityBtn.focus();

    removeEventListeners();
  };

  const openCityMenu = () => {
    locationCityBtn.classList.add('location__city--active');

    locationCityBtn.setAttribute('aria-expanded', 'true');
    locationSublist.setAttribute('aria-hidden', 'false');

    const items = locationSublist.querySelectorAll('.location__sublink');
    items.forEach((item) => {
      item.tabIndex = 0;
    });

    removeFocusTrap = createFocusTrap(locationSublist);

    const firstFocusableElement = locationSublist.querySelector(
      'button, [href], [tabindex="0"]',
    );
    if (firstFocusableElement) {
      firstFocusableElement.focus();
    }

    addEventListeners();
  };

  const addEventListeners = () => {
    locationSublist.addEventListener('click', handleSelectCity);
    document.addEventListener('keydown', handleEscKey);
    document.addEventListener('click', handleClickOutside);
  };

  const removeEventListeners = () => {
    locationSublist.removeEventListener('click', handleSelectCity);
    document.removeEventListener('keydown', handleEscKey);
    document.removeEventListener('click', handleClickOutside);
  };

  locationCityBtn.addEventListener('click', (evt) => {
    evt.stopPropagation();

    if (!locationCityBtn.classList.contains('location__city--active')) {
      openCityMenu();
    } else {
      closeCityMenu();
    }
  });
};

export default initCitySelector;
