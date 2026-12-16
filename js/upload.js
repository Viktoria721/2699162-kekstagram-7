const fileInput = document.querySelector('.img-upload__input');
const uploadForm = document.querySelector('.img-upload__form');
const previewImage = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');

const DEFAULT_IMAGE = previewImage.getAttribute('src');

let currentObjectUrl = null;

// Обновляет основное изображение и миниатюры эффектов
const updatePreview = (imageUrl) => {
  previewImage.src = imageUrl;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${imageUrl}")`;
  });
};

// Освобождает временный адрес изображения
const revokeObjectUrl = () => {
  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
  }
};

// Показывает выбранную фотографию
const onFileInputChange = () => {
  const file = fileInput.files[0];

  if (!file || !file.type.startsWith('image/')) {
    return;
  }

  revokeObjectUrl();

  currentObjectUrl = URL.createObjectURL(file);

  updatePreview(currentObjectUrl);
};

// Возвращает изображение к исходному состоянию
const resetPreview = () => {
  revokeObjectUrl();
  updatePreview(DEFAULT_IMAGE);
};

// Инициализирует загрузку фотографии
const initUpload = () => {
  fileInput.addEventListener('change', onFileInputChange);

  uploadForm.addEventListener('reset', resetPreview);
};

export { initUpload };
