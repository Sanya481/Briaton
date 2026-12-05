export const initAccordion = () => {
  const accordionBlock = document.querySelector('[data-js-accordion]');
  if (!accordionBlock) return null;

  const accordionElements = accordionBlock.querySelectorAll(
    '.accordion__element',
  );

  const handleAccordionView = (evt) => {
    const btn = evt.target.closest('.accordion__btn');
    if (!btn) return;

    const element = btn.closest('.accordion__element');
    const content = element.querySelector('.accordion__content');
    const isOpen = element.classList.contains('open');

    accordionElements.forEach((el) => {
      if (el !== element && el.classList.contains('open')) {
        el.classList.remove('open');
        el.querySelector('.accordion__content').style.height = '0';
        el.querySelector('.accordion__btn').setAttribute(
          'aria-expanded',
          'false',
        );
      }
    });

    if (isOpen) {
      element.classList.remove('open');
      content.style.height = '0';
      btn.setAttribute('aria-expanded', 'false');
    } else {
      element.classList.add('open');
      content.style.height = `${content.scrollHeight}px`;
      btn.setAttribute('aria-expanded', 'true');
    }
  };

  accordionBlock.addEventListener('click', handleAccordionView);

  // Возвращаем cleanup
  return () => {
    accordionBlock.removeEventListener('click', handleAccordionView);
  };
};
