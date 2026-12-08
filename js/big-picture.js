const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const bigPictureCancel = bigPicture.querySelector('.big-picture__cancel');

const COMMENTS_PER_STEP = 5;

let currentComments = [];
let shownCommentsCount = 0;

const renderComments = () => {
  const commentsFragment = document.createDocumentFragment();

  const nextComments = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_STEP
  );

  nextComments.forEach(({ avatar, name, message }) => {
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

    commentsFragment.append(commentElement);
  });

  socialComments.append(commentsFragment);

  shownCommentsCount += nextComments.length;

  commentCountBlock.textContent =
    `${shownCommentsCount} из ${currentComments.length} комментариев`;

  commentsLoader.classList.toggle(
    'hidden',
    shownCommentsCount >= currentComments.length
  );
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

const showBigPicture = (photo) => {
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;

  likesCount.textContent = photo.likes;
  commentsCount.textContent = photo.comments.length;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;

  socialComments.replaceChildren();

  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  renderComments();

  document.addEventListener('keydown', onDocumentKeydown);
};

commentsLoader.addEventListener('click', () => {
  renderComments();
});

bigPictureCancel.addEventListener('click', closeBigPicture);

export { showBigPicture };
