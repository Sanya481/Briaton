/**
 * Создаёт ловушку фокуса внутри элемента
 */
const createFocusTrap = (element) => {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  );

  if (focusableElements.length === 0) return;

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  /**
   * Обработчик нажатия клавиш
   */
  const handleKeyDown = (evt) => {
    if (evt.key !== 'Tab') return;

    if (evt.shiftKey && document.activeElement === firstElement) {
      lastElement.focus();
      evt.preventDefault();
    } else if (!evt.shiftKey && document.activeElement === lastElement) {
      firstElement.focus();
      evt.preventDefault();
    }
  };

  element.addEventListener('keydown', handleKeyDown);

  return () => {
    element.removeEventListener('keydown', handleKeyDown);
  };
};

export default createFocusTrap;
