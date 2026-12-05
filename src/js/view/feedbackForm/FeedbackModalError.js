/**
 * Открытие/закрытие модального окна ошибки
 */
export const showErrorModalFeedback = () => {
  const body = document.body;

  const errorModal = body.querySelector('.modal--error');
  if (!errorModal) {
    return;
  }

  errorModal.classList.add('modal--active');

  const scrollbarWidth =
    window.innerWidth - document.documentElement.clientWidth;
  body.style.paddingRight = `${scrollbarWidth}px`;
  body.classList.add('menu-open');

  const closeModal = () => {
    errorModal.classList.remove('modal--active');
    body.style.paddingRight = '';
    body.classList.remove('menu-open');

    document.removeEventListener('keydown', onEscKeyPress);
    errorModal.removeEventListener('click', onErrorModalClose);
  };

  const onEscKeyPress = (evt) => {
    if (evt.key === 'Escape') {
      closeModal();
    }
  };

  const onErrorModalClose = (evt) => {
    const isCloseButton = evt.target.closest('.modal__close');
    const isSecondaryButton = evt.target.closest('.modal__secondary-btn');
    const isActionButton = evt.target.closest('.modal__action-btn--error');
    const isModalOverlay = evt.target.closest('.modal--error');

    if (
      isCloseButton ||
      isSecondaryButton ||
      isActionButton ||
      isModalOverlay
    ) {
      closeModal();
    }
  };

  errorModal.addEventListener('click', onErrorModalClose);
  document.addEventListener('keydown', onEscKeyPress);
};
