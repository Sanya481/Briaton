/**
 * Генерация HTML модального окна успеха
 * @param {string} name - Имя пользователя
 * @param {string} email - Email пользователя
 * @returns {string}
 */
const createModalSuccess = (name, email) => `
      <div class="modal__content">
          <button class="modal__close" type="button" aria-label="Закрыть">
            <svg width="20" height="20" viewBox="0 0 20 20">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" stroke-width="2"/>
            </svg>
          </button>

          <!-- Добавим иконку-лампочку -->
          <div class="modal__icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V16c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-1.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z"
                    fill="#FFB74D" stroke="#FF9800" stroke-width="1.5"/>
              <path d="M9 20h6v1c0 .55-.45 1-1 1h-4c-.55 0-1-.45-1-1v-1z"
                    fill="#FFB74D" stroke="#FF9800" stroke-width="1.5"/>
              <circle cx="12" cy="9" r="2" fill="#FFE082"/>
            </svg>
          </div>

          <h2 class="modal__title">
            <span class="modal__greeting">Спасибо, ${name}!</span>
            <span class="modal__subtitle">Ваш свет уже в пути</span>
          </h2>

          <p class="modal__text">
            Мы отправили подтверждение на <strong>${email}</strong>
          </p>

          <p class="modal__hint">
            ✨ Скоро зажжется новая лампочка в вашем интерьере
          </p>

          <button class="modal__action-btn" type="button">Отлично, жду!</button>
      </div>
  `;

/**
 * Добавление модального окна успеха на страницу
 * @param {Object} data - Объект с данными пользователя
 * @param {string} data.feedbackName - Имя пользователя
 * @param {string} data.feedbackEmail - Email пользователя
 */
export const showSuccessModalFeedback = (data) => {
  const body = document.body;

  const existModalSuccess = body.querySelector('.modal--success');
  if (existModalSuccess) {
    existModalSuccess.remove();
  }

  const { feedbackName, feedbackEmail } = data;

  const modalWrapperEl = document.createElement('div');
  modalWrapperEl.className = 'modal modal--success modal--active';
  modalWrapperEl.id = 'success-modal';

  modalWrapperEl.innerHTML = createModalSuccess(feedbackName, feedbackEmail);
  body.appendChild(modalWrapperEl);

  const scrollbarWidth =
    window.innerWidth - document.documentElement.clientWidth;
  body.style.paddingRight = `${scrollbarWidth}px`;
  body.classList.add('menu-open');

  const closeModal = () => {
    modalWrapperEl.remove();
    body.style.paddingRight = '';
    body.classList.remove('menu-open');
    document.removeEventListener('keydown', onKeyDown);
  };

  const onKeyDown = (evt) => {
    if (evt.key === 'Escape') {
      closeModal();
    }
  };

  const onCloseModal = (evt) => {
    const isBtnCloseClick =
      evt.target.closest('.modal__close') ||
      evt.target.closest('.modal__action-btn');
    const isOutsideClick = evt.target === modalWrapperEl;

    if (isBtnCloseClick || isOutsideClick) {
      closeModal();
    }
  };

  document.addEventListener('keydown', onKeyDown);
  modalWrapperEl.addEventListener('click', onCloseModal);
};
