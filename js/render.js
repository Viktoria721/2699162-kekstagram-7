const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture');

const renderPictures = (photos) => {
  const picturesFragment = document.createDocumentFragment();

  photos.forEach(({ url, description, likes, comments }) => {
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

    picturesFragment.append(pictureElement);
  });

  picturesContainer.append(picturesFragment);
};

export { renderPictures };
