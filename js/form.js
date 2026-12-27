import { sendData } from './api.js';
import { isEscapeKey } from './util.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const ERROR_MESSAGES = {
  invalid: 'Хэштег должен начинаться с # и содержать только буквы и цифры. Максимум 20 символов.',
  count: `Нельзя указывать больше ${MAX_HASHTAGS_COUNT} хэштегов.`,
  duplicate: 'Хэштеги не должны повторяться.',
  comment: `Комментарий не должен превышать ${MAX_COMMENT_LENGTH} символов.`
};

const uploadFormElement = document.querySelector('.img-upload__form');
const fileInputElement = document.querySelector('.img-upload__input');
const uploadOverlayElement = document.querySelector('.img-upload__overlay');
const uploadCancelElement = document.querySelector('.img-upload__cancel');
const hashtagsInputElement = uploadFormElement.querySelector('.text__hashtags');
const descriptionInputElement = uploadFormElement.querySelector('.text__description');
const submitButtonElement = uploadFormElement.querySelector('.img-upload__submit');

const pristine = new Pristine(uploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'pristine-error'
});

const normalizeHashtags = (value) =>
  value.trim().split(/\s+/).filter(Boolean);

const getHashtagError = (value) => {
  const hashtags = normalizeHashtags(value);

  if (hashtags.length > MAX_HASHTAGS_COUNT) {
    return ERROR_MESSAGES.count;
  }

  if (!hashtags.every((hashtag) =>
    hashtag.length <= MAX_HASHTAG_LENGTH &&
    HASHTAG_PATTERN.test(hashtag)
  )) {
    return ERROR_MESSAGES.invalid;
  }

  const normalizedHashtags = hashtags.map((hashtag) =>
    hashtag.toLowerCase()
  );

  if (new Set(normalizedHashtags).size !== normalizedHashtags.length) {
    return ERROR_MESSAGES.duplicate;
  }

  return true;
};

const isHashtagsValid = (value) => getHashtagError(value) === true;

const getHashtagErrorMessage = (value) => {
  const error = getHashtagError(value);
  return error === true ? '' : error;
};

const isCommentValid = (value) =>
  value.length <= MAX_COMMENT_LENGTH;

// Закрытие сообщения об успехе или ошибке
const showMessage = (templateId) => {
  const templateElement = document.querySelector(`#${templateId}`);
  const messageElement = templateElement.content.firstElementChild.cloneNode(true);
  const messageButtonElement = messageElement.querySelector('button');

  const closeMessage = () => {
    messageElement.remove();
    document.removeEventListener('keydown', onMessageKeydown);
    messageElement.removeEventListener('click', onMessageClick);
    messageButtonElement.removeEventListener('click', closeMessage);
  };

  function onMessageKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  function onMessageClick(evt) {
    if (evt.target === messageElement) {
      closeMessage();
    }
  }

  messageButtonElement.addEventListener('click', closeMessage);
  messageElement.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onMessageKeydown);

  document.body.append(messageElement);
};

// Закрытие формы загрузки
const closeUploadForm = () => {
  uploadOverlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadFormElement.reset();
  fileInputElement.value = '';

  pristine.reset();

  document.removeEventListener('keydown', onDocumentKeydown);
};

// Обработчик клавиши Escape
function onDocumentKeydown(evt) {
  if (!isEscapeKey(evt)) {
    return;
  }

  if (document.querySelector('.error, .success')) {
    return;
  }

  if (
    document.activeElement === hashtagsInputElement ||
    document.activeElement === descriptionInputElement
  ) {
    return;
  }

  closeUploadForm();
}

// Открытие формы загрузки
const openUploadForm = () => {
  uploadOverlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

// Обработчик выбора файла
const onFileInputChange = () => {
  if (fileInputElement.files.length > 0) {
    openUploadForm();
  }
};

// Обработчик закрытия формы
const onCancelButtonClick = () => {
  closeUploadForm();
};

// Общий обработчик клавиатуры для полей ввода
const onTextInputKeydown = (evt) => {
  evt.stopPropagation();
};

// Отправка формы
const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButtonElement.disabled = true;

  sendData(new FormData(uploadFormElement))
    .then(() => {
      closeUploadForm();
      showMessage('success');
    })
    .catch(() => {
      showMessage('error');
    })
    .finally(() => {
      submitButtonElement.disabled = false;
    });
};

// Настройка валидации
const initValidation = () => {
  pristine.addValidator(
    hashtagsInputElement,
    isHashtagsValid,
    getHashtagErrorMessage
  );

  pristine.addValidator(
    descriptionInputElement,
    isCommentValid,
    ERROR_MESSAGES.comment
  );
};

// Инициализация формы
const initForm = () => {
  initValidation();

  fileInputElement.addEventListener('change', onFileInputChange);
  uploadCancelElement.addEventListener('click', onCancelButtonClick);

  hashtagsInputElement.addEventListener('keydown', onTextInputKeydown);
  descriptionInputElement.addEventListener('keydown', onTextInputKeydown);

  uploadFormElement.addEventListener('submit', onFormSubmit);
};

export { initForm };
