import { images } from '@/Images.js';

const API_URL = '/data/data.json';

/**
 * Получение списка товаров
 * @returns {Promise<Array>}
 */
const getProducts = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }
    const data = await response.json();
    const processedData = data.map((product) => ({
      ...product,
      image: images[product.image.replace('../images/', '')] || product.image,
    }));

    return processedData;
  } catch (error) {
    console.error('Ошибка при получении данных с сервера:', error.message);
    return [];
  }
};

export default getProducts;
