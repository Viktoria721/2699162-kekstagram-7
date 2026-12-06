import {
  getRandomInteger,
  getRandomArrayElement,
  createIdGenerator
} from './util.js';

// Предложения для комментариев
const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

// Имена комментаторов
const NAMES = [
  'Артём',
  'Мария',
  'Александр',
  'Анна',
  'Дмитрий',
  'Екатерина',
  'Иван',
  'Ольга'
];

// Описания фотографий
const DESCRIPTIONS = [
  'Прекрасный день!',
  'Незабываемые моменты.',
  'Моё любимое место.',
  'Красота вокруг нас.',
  'Отличная прогулка!'
];

// Генератор идентификаторов комментариев
const generateCommentId = createIdGenerator();

// Создание одного комментария
const createComment = () => {
  const messageCount = getRandomInteger(1, 2);
  const messages = [];

  for (let i = 0; i < messageCount; i++) {
    messages.push(getRandomArrayElement(MESSAGES));
  }

  return {
    id: generateCommentId(),
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: messages.join(' '),
    name: getRandomArrayElement(NAMES)
  };
};

// Создание одной фотографии
const createPhoto = (id) => {
  const commentsCount = getRandomInteger(0, 30);

  return {
    id: id,
    url: `photos/${id}.jpg`,
    description: getRandomArrayElement(DESCRIPTIONS),
    likes: getRandomInteger(15, 200),
    comments: Array.from(
      { length: commentsCount },
      createComment
    )
  };
};

// Создание массива из 25 фотографий
const createPhotos = () =>
  Array.from({ length: 25 }, (_, index) => createPhoto(index + 1));

export { createPhotos };
