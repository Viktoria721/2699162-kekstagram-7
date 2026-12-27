import { renderPictures } from './render.js';
import { debounce } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

// Перемешивает фотографии и возвращает 10 случайных без повторений
const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledPhotos[i], shuffledPhotos[j]] =
      [shuffledPhotos[j], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

// Сортирует фотографии по количеству комментариев
const getDiscussedPhotos = (photos) =>
  photos.slice().sort((firstPhoto, secondPhoto) =>
    secondPhoto.comments.length - firstPhoto.comments.length
  );

// Перерисовывает фотографии с задержкой 500 мс
const debouncedRender = debounce(renderPictures, RERENDER_DELAY);

// Подключает обработчики фильтров
const initFilters = (photos) => {
  filtersContainer.classList.remove('img-filters--inactive');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((filterButton) => {
        filterButton.classList.remove('img-filters__button--active');
      });

      button.classList.add('img-filters__button--active');

      if (button.id === 'filter-random') {
        debouncedRender(getRandomPhotos(photos));
      } else if (button.id === 'filter-discussed') {
        debouncedRender(getDiscussedPhotos(photos));
      } else {
        debouncedRender(photos);
      }
    });
  });
};

export { initFilters };
