# 💡 Briaton — Каталог интернет-магазина

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/ru/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)
[![Biome](https://img.shields.io/badge/Biome-60A5FA?style=for-the-badge&logo=biome&logoColor=white)](https://biomejs.dev/)
[![Swiper](https://img.shields.io/badge/Swiper-6332F6?style=for-the-badge&logo=swiper&logoColor=white)](https://swiperjs.com/)

> 🎓 **Дипломный проект** — Профессия «Веб-разработчик на PHP» от Skillbox.  
> 🛠️ Реализация функционала интернет-магазина на **чистом JavaScript** без использования фреймворков.  
> 📜 [Сертификат по «JavaScript»](public/docs/certificate-javascript.pdf)

---

## 💡 О проекте

**Briaton** — это страница каталога осветительных систем с полным циклом e-commerce взаимодействия: от фильтрации товаров до управления корзиной.

🔗 **[Открыть демо (GitHub Pages)](https://sanya481.github.io/Briaton/)**

![Скриншот каталога](./public/assets/images/catalog-screenshot.webp)

---

### Ключевые возможности:

- 📦 **Динамическая отрисовка** — карточки товаров формируются на основе `data.json` (Fetch API).
- 🔍 **Фильтрация и сортировка** — по типу, наличию, цене и популярности с пересчетом количества товаров.
- 🛒 **Корзина** — добавление, удаление и подсчет стоимости без перезагрузки страницы.
- 🎨 **UI-компоненты** — аккордеон, бургер-меню, кастомный селект выбора города.
- 🎞 **Слайдер** — блок «Товары дня» на базе Swiper.js.
- 📝 **Валидация формы** — с использованием Just Validate и отправкой на httpbin.org.
- ℹ️ **Тултипы** — всплывающие подсказки о наличии в городах на базе Tippy.js.

---

## 🏗️ Архитектура проекта

Проект спроектирован с разделением ответственности (похоже на MVC), чтобы код оставался читаемым и масштабируемым:

```text
src/js/
├── api/           # Слой работы с данными (Fetch API)
├── controller/    # Связующее звено между логикой и DOM
├── logic/         # Бизнес-логика (фильтрация, сортировка)
├── store/         # Хранение состояния (корзина, каталог)
├── utils/         # Вспомогательные утилиты (форматирование цен, фокус)
├── view/          # Рендеринг DOM-элементов (отрисовка карточек, модалок)
└── main.js        # Точка входа
```

## 🚀 Запуск локально

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev
```

Проект откроется на http://localhost:3000.

## 📚 Документация

- [Архитектура проекта](./ARCHITECTURE.md) — описание слоев, паттернов и потока данных

## 🧭 Проекты, выполненные в рамках этого курса

Если вам интересно посмотреть на другие мои работы в рамках этого обучения: 

👉 [Vanilla-JS-Apps](https://github.com/Sanya481/Vanilla-JS-Apps) — 11 приложений, демонстрирующих работу с DOM, LocalStorage и Promise.

👉 [TaskFlow)](https://github.com/Sanya481/TaskFlow) — менеджер задач на Vanilla JS с модульной архитектурой, фильтрацией, сортировкой и адаптивным дизайном.
