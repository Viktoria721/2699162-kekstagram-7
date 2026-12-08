import { sendData } from './api.js';

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const uploadCancel = document.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const MAX_HASHTAGS_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;

const normalizeHashtags = (value) =>
  value.trim().split(/\s+/).filter(Boolean);

const isHashtagsValid = (value) => {
  const hashtags = normalizeHashtags(value);

  if (hashtags.length === 0) {
    return true;
  }

  if (hashtags.length > MAX_HASHTAGS_COUNT) {
    return false;
  }

  const hashtagPattern = /^#[a-zа-яё0-9]{1,19}$/i;

  if (!hashtags.every((hashtag) => hashtagPattern.test(hashtag))) {
    return false;
  }

  const normalizedHashtags = hashtags.map((hashtag) =>
    hashtag.toLowerCase()
  );

  return new Set(normalizedHashtags).size === normalizedHashtags.length;
};

const isCommentValid = (value) =>
  value.length <= MAX_COMMENT_LENGTH;

// Показ сообщения об успехе или ошибке
const showMessage = (templateId) => {
  const template = document.querySelector(`#${templateId}`);
  const messageElement = template.content.firstElementChild.cloneNode(true);
  const messageButton = messageElement.querySelector('button');

  const closeMessage = () => {
    messageElement.remove();
    document.removeEventListener('keydown', onMessageKeydown);
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  messageButton.addEventListener('click', closeMessage);

  messageElement.addEventListener('click', (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  });

  document.addEventListener('keydown', onMessageKeydown);
  document.body.append(messageElement);
};

const initForm = () => {
  const pristine = new Pristine(uploadForm, {
    classTo: 'img-upload__field-wrapper',
    errorClass: 'has-danger',
    successClass: 'has-success',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextTag: 'div',
    errorTextClass: 'pristine-error'
  });

  pristine.addValidator(
    hashtagsInput,
    isHashtagsValid,
    'Проверьте хэштеги: максимум 5, длина каждого до 20 символов, без повторов.'
  );

  pristine.addValidator(
    descriptionInput,
    isCommentValid,
    'Комментарий не должен превышать 140 символов.'
  );

  const closeUploadForm = () => {
    uploadOverlay.classList.add('hidden');
    document.body.classList.remove('modal-open');

    uploadForm.reset();
    fileInput.value = '';

    pristine.reset();

    document.removeEventListener('keydown', onDocumentKeydown);
  };

  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      if (document.querySelector('.error, .success')) {
        return;
      }

      closeUploadForm();
    }
  }

  const openUploadForm = () => {
    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');

    document.addEventListener('keydown', onDocumentKeydown);
  };

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      openUploadForm();
    }
  });

  uploadCancel.addEventListener('click', closeUploadForm);

  hashtagsInput.addEventListener('keydown', (evt) => {
    evt.stopPropagation();
  });

  descriptionInput.addEventListener('keydown', (evt) => {
    evt.stopPropagation();
  });

  uploadForm.addEventListener('submit', (evt) => {
    evt.preventDefault();

    if (!pristine.validate()) {
      return;
    }

    submitButton.disabled = true;

    sendData(new FormData(uploadForm))
      .then(() => {
        closeUploadForm();
        showMessage('success');
      })
      .catch(() => {
        showMessage('error');
      })
      .finally(() => {
        submitButton.disabled = false;
      });
  });
};

export { initForm };
