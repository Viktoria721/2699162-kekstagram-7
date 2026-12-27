import { renderPictures } from './render.js';
import { debounce } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

// Перемешивание фотографий
const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();

  for (let index = shuffledPhotos.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [shuffledPhotos[index], shuffledPhotos[randomIndex]] =
      [shuffledPhotos[randomIndex], shuffledPhotos[index]];
  }

  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

// Сортировка по количеству комментариев
const getDiscussedPhotos = (photos) =>
  photos.slice().sort((firstPhoto, secondPhoto) =>
    secondPhoto.comments.length - firstPhoto.comments.length
  );

// Задержка перерисовки
const debouncedRender = debounce(renderPictures, RERENDER_DELAY);

// Обработчик переключения фильтров
const onFilterClick = (evt, photos) => {
  const clickedButton = evt.target.closest('.img-filters__button');

  if (!clickedButton) {
    return;
  }

  filterButtons.forEach((button) => {
    button.classList.remove('img-filters__button--active');
  });

  clickedButton.classList.add('img-filters__button--active');

  if (clickedButton.id === 'filter-random') {
    debouncedRender(getRandomPhotos(photos));
  } else if (clickedButton.id === 'filter-discussed') {
    debouncedRender(getDiscussedPhotos(photos));
  } else {
    debouncedRender(photos);
  }
};

// Инициализация фильтров
const initFilters = (photos) => {
  filtersContainer.classList.remove('img-filters--inactive');

  filtersContainer.addEventListener('click', (evt) => {
    onFilterClick(evt, photos);
  });
};

export { initFilters };
