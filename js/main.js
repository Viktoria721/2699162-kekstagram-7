import { initFilters } from './filters.js';
import { getData } from './api.js';
import { renderPictures } from './render.js';
import { initForm } from './form.js';
import { initScale } from './scale.js';
import { initEffects } from './effects.js';
import { initUpload } from './upload.js';

initForm();
initScale();
initEffects();
initUpload();

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => {
    const errorMessage = document.createElement('div');

    errorMessage.classList.add('data-error');
    errorMessage.textContent =
      'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

    document.body.append(errorMessage);
  });
