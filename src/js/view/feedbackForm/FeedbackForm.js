import JustValidate from 'just-validate';
import { showSuccessModalFeedback } from './FeedbackModalSuccess.js';
import { showErrorModalFeedback } from './FeedbackModalError.js';

const feedbackForm = document.querySelector('.questions__form');
const fieldName = feedbackForm.querySelector('.custom-input__field--name');
const fieldEmail = feedbackForm.querySelector('.custom-input__field--email');
const fieldPendant = feedbackForm.querySelector(
  '.custom-checkbox__field--pendant',
);

const validator = new JustValidate(feedbackForm, {
  validateBeforeSubmitting: true,
});

validator
  .addField(
    fieldName,
    [
      {
        rule: 'required',
        errorMessage: 'Имя обязательно для заполнения',
      },
      {
        rule: 'minLength',
        value: 3,
        errorMessage: 'Имя должно быть длиннее 3 символов',
      },
      {
        rule: 'maxLength',
        value: 20,
        errorMessage: 'Слишком длинное имя - максимум 20 символов',
      },
    ],
    {
      successFieldCssClass: ['valid'],
    },
  )
  .addField(
    fieldEmail,
    [
      {
        rule: 'required',
        errorMessage: 'Email обязателен для заполнения',
      },
      {
        rule: 'email',
        errorMessage: 'Проверьте формат email: должно быть имя@домен.ру',
      },
      {
        rule: 'customRegexp',
        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        errorMessage: 'Email содержит недопустимые символы',
      },
    ],
    {
      successFieldCssClass: ['valid'],
    },
  )
  .addField(
    fieldPendant,
    [
      {
        rule: 'required',
        errorMessage: 'Нужно ваше согласие на обработку данных',
      },
    ],
    {
      successMessage: 'Спасибо за согласие 🙌',
      successFieldCssClass: ['valid'],
    },
  )
  .onSuccess(async () => {
    const formData = new FormData(feedbackForm);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://httpbin.org/post', {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Ошибка сервера');
      }

      const dataRespHttpbin = await response.json();
      const dataResp = dataRespHttpbin.json;

      showSuccessModalFeedback(dataResp);
      feedbackForm.reset();
      validator.refresh();
    } catch (error) {
      console.error('Ошибка формы обратной связи', error);
      showErrorModalFeedback();
    }
  });
