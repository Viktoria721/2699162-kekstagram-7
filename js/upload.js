const fileInput = document.querySelector('.img-upload__input');
const previewImage = document.querySelector('.img-upload__preview img');
const uploadForm = document.querySelector('.img-upload__form');

const DEFAULT_IMAGE = 'img/upload-default-image.jpg';

let previewUrl = null;

const onFileInputChange = () => {
  const file = fileInput.files[0];

  if (!file) {
    return;
  }

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;
};

const resetUpload = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewImage.src = DEFAULT_IMAGE;
};

const initUpload = () => {
  fileInput.addEventListener('change', onFileInputChange);
  uploadForm.addEventListener('reset', resetUpload);
};

export { initUpload };
