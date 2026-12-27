const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const uploadFormElement = document.querySelector('.img-upload__form');
const previewImageElement = document.querySelector('.img-upload__preview img');
const scaleValueElement = document.querySelector('.scale__control--value');
const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');

let currentScale = MAX_SCALE;

const updateScale = () => {
  scaleValueElement.value = `${currentScale}%`;
  previewImageElement.style.transform = `scale(${currentScale / 100})`;
};

const onSmallerButtonClick = () => {
  if (currentScale > MIN_SCALE) {
    currentScale -= SCALE_STEP;
    updateScale();
  }
};

const onBiggerButtonClick = () => {
  if (currentScale < MAX_SCALE) {
    currentScale += SCALE_STEP;
    updateScale();
  }
};

const resetScale = () => {
  currentScale = MAX_SCALE;
  updateScale();
};

const initScale = () => {
  smallerButtonElement.addEventListener('click', onSmallerButtonClick);
  biggerButtonElement.addEventListener('click', onBiggerButtonClick);
  uploadFormElement.addEventListener('reset', resetScale);
  resetScale();
};

export { initScale };
