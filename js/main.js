// Массив описаний фотографий
const DESCRIPTIONS = [
  'Прекрасный день на природе!',
  'Незабываемое путешествие.',
  'Моменты, которые хочется сохранить.',
  'Красота вокруг нас.',
  'Мой любимый отдых.',
  'Немного ярких впечатлений.'
];

// Массив имён пользователей
const NAMES = [
  'Артём',
  'Мария',
  'Александр',
  'Анна',
  'Дмитрий',
  'Екатерина',
  'Максим',
  'Виктория',
  'Иван',
  'Анастасия'
];

// Массив предложений для комментариев
const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

// Счётчик идентификаторов комментариев
let commentId = 0;

// Функция получения случайного целого числа
const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));

  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
};

// Функция получения случайного элемента массива
const getRandomArrayElement = (elements) =>
  elements[getRandomInteger(0, elements.length - 1)];

// Функция создания комментария
const createComment = () => {
  const messageCount = getRandomInteger(1, 2);
  const availableMessages = [...MESSAGES];
  const messages = [];

  for (let i = 0; i < messageCount; i++) {
    const index = getRandomInteger(0, availableMessages.length - 1);
    messages.push(availableMessages[index]);
    availableMessages.splice(index, 1);
  }

  commentId++;

  return {
    id: commentId,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: messages.join(' '),
    name: getRandomArrayElement(NAMES)
  };
};

// Функция создания массива комментариев
const createComments = () => {
  const commentsCount = getRandomInteger(0, 30);
  const comments = [];

  for (let i = 0; i < commentsCount; i++) {
    comments.push(createComment());
  }

  return comments;
};

// Функция создания одной фотографии
const createPhoto = (id) => ({
  id: id,
  url: `photos/${id}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(15, 200),
  comments: createComments()
});

// Функция создания массива из 25 фотографий
const createPhotos = () => {
  const photos = [];

  for (let i = 1; i <= 25; i++) {
    photos.push(createPhoto(i));
  }

  return photos;
};

// Генерируем 25 фотографий
window.photos = createPhotos();
