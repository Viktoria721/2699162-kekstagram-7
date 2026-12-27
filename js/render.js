import { showBigPicture } from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture');

// Отрисовка фотографий
const renderPictures = (photos) => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => {
    picture.remove();
  });

  const picturesFragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const { url, description, likes, comments } = photo;

    const pictureElement = pictureTemplate.content
      .querySelector('.picture')
      .cloneNode(true);

    const pictureImage = pictureElement.querySelector('.picture__img');
    const pictureLikes = pictureElement.querySelector('.picture__likes');
    const pictureComments = pictureElement.querySelector('.picture__comments');

    pictureImage.src = url;
    pictureImage.alt = description;
    pictureLikes.textContent = likes;
    pictureComments.textContent = comments.length;

    pictureElement.addEventListener('click', (evt) => {
      evt.preventDefault();
      showBigPicture(photo);
    });

    picturesFragment.append(pictureElement);
  });

  picturesContainer.append(picturesFragment);
};

export { renderPictures };
