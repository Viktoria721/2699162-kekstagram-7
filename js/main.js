const GET_DATA_URL = 'https://29.javascript.htmlacademy.pro/kekstagram/data';
const SEND_DATA_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const COMMENTS_PER_STEP = 5;
const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;

const body = document.querySelector('body');
const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const uploadForm = document.querySelector('.img-upload__form');
const uploadCancel = document.querySelector('.img-upload__cancel');
const previewImage = document.querySelector('.img-upload__preview img');
const scaleValue = document.querySelector('.scale__control--value');
const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectSlider = document.querySelector('.effect-level__slider');
const effectRadios = document.querySelectorAll('.effects__radio');
const hashtagsInput = document.querySelector('.text__hashtags');
const descriptionInput = document.querySelector('.text__description');
const submitButton = document.querySelector('.img-upload__submit');
const bigPicture = document.querySelector('.big-picture');
const bigPictureCancel = document.querySelector('.big-picture__cancel');
const bigPictureImage = document.querySelector('.big-picture__img img');
const likesCount = document.querySelector('.likes-count');
const socialCaption = document.querySelector('.social__caption');
const socialComments = document.querySelector('.social__comments');
const commentCount = document.querySelector('.social__comment-count');
const commentsLoader = document.querySelector('.comments-loader');
const filters = document.querySelector('.img-filters');

let photos = [];
let shownComments = 0;
let currentComments = [];
let currentScale = SCALE_MAX;
let currentEffect = 'none';
let pristine;
let sliderCreated = false;

const effectSettings = {
  none: { filter: '', min: 0, max: 100, step: 1, start: 100 },
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, start: 1 },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, start: 1 },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, start: 100, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, start: 3, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, start: 3 }
};

const isTextFieldFocused = () => document.activeElement === hashtagsInput || document.activeElement === descriptionInput;

const onEscKeydown = (evt) => {
  if (evt.key === 'Escape' && !isTextFieldFocused()) {
    if (document.querySelector('.success, .error')) {
      closeMessage();
      return;
    }
    if (!uploadOverlay.classList.contains('hidden')) {
      closeUploadForm();
    } else if (!bigPicture.classList.contains('hidden')) {
      closeBigPicture();
    } else {
      closeMessage();
    }
  }
};

function openUploadForm() {
  uploadOverlay.classList.remove('hidden');
  body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeydown);
}

function resetEditor() {
  uploadForm.reset();
  currentScale = SCALE_MAX;
  currentEffect = 'none';
  scaleValue.value = `${SCALE_MAX}%`;
  previewImage.style.transform = 'scale(1)';
  previewImage.style.filter = '';
  effectLevelValue.value = '100';
  effectLevel.classList.add('hidden');
  effectRadios.forEach((radio) => {
    radio.checked = radio.value === 'none';
  });
  if (sliderCreated) {
    effectSlider.noUiSlider.set(100);
  }
  previewImage.src = 'img/upload-default-image.jpg';
}

function closeUploadForm() {
  uploadOverlay.classList.add('hidden');
  body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEscKeydown);
  resetEditor();
  uploadInput.value = '';
  if (pristine) {
    pristine.reset();
  }
}

function changeScale(step) {
  currentScale = Math.min(SCALE_MAX, Math.max(SCALE_MIN, currentScale + step));
  scaleValue.value = `${currentScale}%`;
  previewImage.style.transform = `scale(${currentScale / 100})`;
}

scaleSmaller.addEventListener('click', () => changeScale(-SCALE_STEP));
scaleBigger.addEventListener('click', () => changeScale(SCALE_STEP));

function applyEffect(value) {
  const settings = effectSettings[currentEffect];
  if (!settings.filter) {
    previewImage.style.filter = '';
    return;
  }
  const unit = settings.unit || '';
  previewImage.style.filter = `${settings.filter}(${value}${unit})`;
}

function updateSlider(effect) {
  currentEffect = effect;
  const settings = effectSettings[effect];
  if (effect === 'none') {
    effectLevel.classList.add('hidden');
    previewImage.style.filter = '';
    effectLevelValue.value = '100';
    return;
  }
  effectLevel.classList.remove('hidden');
  if (!sliderCreated) {
    noUiSlider.create(effectSlider, {
      range: { min: settings.min, max: settings.max },
      start: settings.start,
      step: settings.step,
      connect: 'lower'
    });
    sliderCreated = true;
    effectSlider.noUiSlider.on('update', (values, handle) => {
      const value = Number(values[handle]);
      effectLevelValue.value = String(value);
      applyEffect(value);
    });
  } else {
    effectSlider.noUiSlider.updateOptions({
      range: { min: settings.min, max: settings.max },
      start: settings.start,
      step: settings.step
    });
  }
  effectSlider.noUiSlider.set(settings.start);
}

effectRadios.forEach((radio) => {
  radio.addEventListener('change', () => updateSlider(radio.value));
});

function validateHashtags(value) {
  const tags = value.trim().split(/\s+/).filter(Boolean);
  if (tags.length > MAX_HASHTAGS) {
    return false;
  }
  const normalizedTags = tags.map((tag) => tag.toLowerCase());
  if (new Set(normalizedTags).size !== normalizedTags.length) {
    return false;
  }
  return tags.every((tag) => /^#[a-zа-яё0-9]{1,19}$/i.test(tag));
}

function initValidation() {
  if (typeof Pristine === 'undefined') {
    return;
  }
  pristine = new Pristine(uploadForm, {
    classTo: 'img-upload__field-wrapper',
    errorClass: 'has-danger',
    successClass: 'has-success',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextTag: 'div',
    errorTextClass: 'form__error'
  });
  pristine.addValidator(hashtagsInput, validateHashtags, 'Хэш-теги должны начинаться с #, содержать только буквы и цифры, не повторяться и не превышать 5 штук (до 20 символов каждый).');
  pristine.addValidator(descriptionInput, (value) => value.length <= MAX_COMMENT_LENGTH, 'Комментарий не должен превышать 140 символов.');
}

uploadInput.addEventListener('change', () => {
  const file = uploadInput.files[0];
  if (!file) {
    return;
  }
  if (!file.type.startsWith('image/')) {
    showMessage('error', 'Выберите файл изображения.');
    uploadInput.value = '';
    return;
  }
  const reader = new FileReader();
  reader.addEventListener('load', () => {
    previewImage.src = reader.result;
    document.querySelectorAll('.effects__preview').forEach((preview) => {
      preview.style.backgroundImage = `url('${reader.result}')`;
    });
    openUploadForm();
  });
  reader.readAsDataURL(file);
});

uploadCancel.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadForm();
});

function showMessage(type, customText) {
  const template = document.querySelector(`#${type}`);
  if (!template) {
    return;
  }
  closeMessage();
  const message = template.content.cloneNode(true);
  const messageElement = message.querySelector(`.${type}`);
  if (customText) {
    const title = message.querySelector(`.${type}__title`);
    if (title) {
      title.textContent = customText;
    }
  }
  body.append(message);
  const button = document.querySelector(`.${type}__button`);
  const onOutsideClick = (evt) => {
    if (!evt.target.closest(`.${type}__inner`)) {
      closeMessage();
    }
  };
  button.addEventListener('click', closeMessage, { once: true });
  document.addEventListener('click', onOutsideClick);
  document.addEventListener('keydown', onEscMessage);
  function onEscMessage(evt) {
    if (evt.key === 'Escape') {
      closeMessage();
    }
  }
  window.closeCurrentMessage = () => {
    document.removeEventListener('click', onOutsideClick);
    document.removeEventListener('keydown', onEscMessage);
    if (messageElement && messageElement.isConnected) {
      messageElement.remove();
    }
  };
}

function closeMessage() {
  if (typeof window.closeCurrentMessage === 'function') {
    window.closeCurrentMessage();
    window.closeCurrentMessage = null;
  }
  document.querySelectorAll('.success, .error').forEach((element) => element.remove());
}

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  if (pristine && !pristine.validate()) {
    return;
  }
  submitButton.disabled = true;
  fetch(SEND_DATA_URL, {
    method: 'POST',
    body: new FormData(uploadForm)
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
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не удалось отправить фотографию. Попробуйте ещё раз.');
      }
      closeUploadForm();
      showMessage('success');
    })
    .catch(() => showMessage('error', 'Не удалось отправить фотографию. Попробуйте ещё раз.'))
    .finally(() => {
      submitButton.disabled = false;
    });
});

function createComment(comment) {
  const item = document.createElement('li');
  item.classList.add('social__comment');
  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  avatar.width = 35;
  avatar.height = 35;
  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = comment.message;
  item.append(avatar, text);
  return item;
}

function renderComments() {
  const fragment = document.createDocumentFragment();
  const nextComments = currentComments.slice(shownComments, shownComments + COMMENTS_PER_STEP);
  nextComments.forEach((comment) => fragment.append(createComment(comment)));
  socialComments.append(fragment);
  shownComments += nextComments.length;
  commentCount.innerHTML = `${shownComments} из <span class="comments-count">${currentComments.length}</span> комментариев`;
  commentsLoader.classList.toggle('hidden', shownComments >= currentComments.length);
}

function openBigPicture(photo) {
  bigPicture.classList.remove('hidden');
  body.classList.add('modal-open');
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;
  currentComments = photo.comments || [];
  shownComments = 0;
  socialComments.innerHTML = '';
  commentsLoader.classList.remove('hidden');
  renderComments();
  document.addEventListener('keydown', onEscKeydown);
}

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEscKeydown);
}

bigPictureCancel.addEventListener('click', closeBigPicture);
commentsLoader.addEventListener('click', renderComments);

function renderPictures(data) {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
  const fragment = document.createDocumentFragment();
  data.forEach((photo) => {
    const picture = pictureTemplate.content.cloneNode(true);
    const link = picture.querySelector('.picture');
    const image = picture.querySelector('.picture__img');
    image.src = photo.url;
    image.alt = photo.description;
    picture.querySelector('.picture__likes').textContent = photo.likes;
    picture.querySelector('.picture__comments').textContent = photo.comments.length;
    link.addEventListener('click', (evt) => {
      evt.preventDefault();
      openBigPicture(photo);
    });
    fragment.append(picture);
  });
  picturesContainer.append(fragment);
}

function debounce(callback, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => callback(...args), delay);
  };
}

const debouncedRender = debounce((data) => renderPictures(data), RERENDER_DELAY);

function getRandomPhotos(data) {
  const shuffled = data.slice().sort(() => Math.random() - 0.5);
  return shuffled.slice(0, RANDOM_PHOTOS_COUNT);
}

function activateFilters(data) {
  filters.classList.remove('img-filters--inactive');
  const buttons = filters.querySelectorAll('.img-filters__button');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((item) => item.classList.remove('img-filters__button--active'));
      button.classList.add('img-filters__button--active');
      if (button.id === 'filter-random') {
        debouncedRender(getRandomPhotos(data));
      } else if (button.id === 'filter-discussed') {
        debouncedRender(data.slice().sort((a, b) => b.comments.length - a.comments.length));
      } else {
        debouncedRender(data.slice());
      }
    });
  });
}

function showLoadError() {
  const message = document.createElement('div');
  message.className = 'data-error';
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу.';
  picturesContainer.prepend(message);
}

fetch(GET_DATA_URL)
  .then((response) => {
    if (!response.ok) {
      throw new Error('Ошибка загрузки данных');
    }
    return response.json();
  })
  .then((data) => {
    photos = data;
    renderPictures(photos);
    activateFilters(photos);
  })
  .catch(showLoadError);

initValidation();
