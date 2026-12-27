import { isEscapeKey } from './util.js';

const COMMENTS_PER_STEP = 5;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsCountElement = bigPictureElement.querySelector('.comments-count');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentCountElement = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const bigPictureCancelElement = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCommentsCount = 0;

// Создание одного комментария
const createComment = ({ avatar, name, message }) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = avatar;
  avatarElement.alt = name;
  avatarElement.width = 35;
  avatarElement.height = 35;

  const messageElement = document.createElement('p');
  messageElement.classList.add('social__text');
  messageElement.textContent = message;

  commentElement.append(avatarElement);
  commentElement.append(messageElement);

  return commentElement;
};

// Отрисовка комментариев
const renderComments = () => {
  const commentsFragment = document.createDocumentFragment();

  const nextComments = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_STEP
  );

  nextComments.forEach((comment) => {
    commentsFragment.append(createComment(comment));
  });

  socialCommentsElement.append(commentsFragment);

  shownCommentsCount += nextComments.length;

  commentCountElement.textContent =
    `${shownCommentsCount} из ${currentComments.length} комментариев`;

  commentsLoaderElement.classList.toggle(
    'hidden',
    shownCommentsCount >= currentComments.length
  );
};

// Обработчик загрузки следующей порции комментариев
function onCommentsLoaderClick() {
  renderComments();
}

// Обработчик Escape
function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    closeBigPicture();
  }
}

// Закрытие полноэкранного просмотра
const closeBigPicture = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
  bigPictureCancelElement.removeEventListener('click', closeBigPicture);
};

// Открытие полноэкранного просмотра
const showBigPicture = (photo) => {
  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  bigPictureImageElement.src = photo.url;
  bigPictureImageElement.alt = photo.description;

  likesCountElement.textContent = photo.likes;
  commentsCountElement.textContent = photo.comments.length;
  socialCaptionElement.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;

  socialCommentsElement.replaceChildren();

  commentCountElement.classList.remove('hidden');
  commentsLoaderElement.classList.remove('hidden');

  renderComments();

  document.addEventListener('keydown', onDocumentKeydown);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
  bigPictureCancelElement.addEventListener('click', closeBigPicture);
};

export { showBigPicture };
