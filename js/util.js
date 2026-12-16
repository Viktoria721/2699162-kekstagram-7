// Возвращает случайное целое число в заданном диапазоне
const getRandomInteger = (min, max) => {
  if (min < 0 || max < 0 || min > max) {
    return 0;
  }

  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Возвращает случайный элемент массива
const getRandomArrayElement = (elements) =>
  elements[getRandomInteger(0, elements.length - 1)];

// Создаёт генератор уникальных идентификаторов
const createIdGenerator = () => {
  let lastGeneratedId = 0;

  return () => {
    lastGeneratedId += 1;
    return lastGeneratedId;
  };
};

// Устранение дребезга
const debounce = (callback, timeoutDelay = 500) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => callback(...rest), timeoutDelay);
  };
};
export {
  getRandomInteger,
  getRandomArrayElement,
  createIdGenerator,
  debounce
};
