const uploadForm = document.querySelector('.img-upload__form');
const previewImage = document.querySelector('.img-upload__preview img');
const effectsList = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');

const EFFECTS = {
  none: {
    filter: '',
    min: 0,
    max: 0,
    step: 0,
    start: 0,
    unit: ''
  },
  chrome: {
    filter: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    unit: ''
  },
  sepia: {
    filter: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    unit: ''
  },
  marvin: {
    filter: 'invert',
    min: 0,
    max: 100,
    step: 1,
    start: 100,
    unit: '%'
  },
  phobos: {
    filter: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    start: 3,
    unit: 'px'
  },
  heat: {
    filter: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    start: 3,
    unit: ''
  }
};

let currentEffect = 'none';

const updateEffect = (value) => {
  const effect = EFFECTS[currentEffect];

  if (currentEffect === 'none') {
    previewImage.style.filter = '';
    effectLevelValue.value = '100';
    return;
  }

  previewImage.style.filter =
    `${effect.filter}(${value}${effect.unit})`;

  effectLevelValue.value = value;
};

const updateSlider = () => {
  const effect = EFFECTS[currentEffect];

  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
    return;
  }

  effectLevel.classList.remove('hidden');

  sliderElement.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step,
  });

  sliderElement.noUiSlider.set(effect.start);
};

const onEffectChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    currentEffect = evt.target.value;
    updateSlider();
  }
};

const resetEffects = () => {
  currentEffect = 'none';

  const noneEffect = document.querySelector('#effect-none');
  noneEffect.checked = true;

  previewImage.style.filter = '';
  effectLevelValue.value = '100';

  effectLevel.classList.add('hidden');

  sliderElement.noUiSlider.set(0);
};

const initEffects = () => {
  noUiSlider.create(sliderElement, {
    range: {
      min: 0,
      max: 1
    },
    start: 1,
    step: 0.1,
    connect: 'lower'
  });

  sliderElement.noUiSlider.on('update', (values, handle) => {
    updateEffect(Number(values[handle]));
  });

  effectsList.addEventListener('change', onEffectChange);

  uploadForm.addEventListener('reset', resetEffects);

  effectLevel.classList.add('hidden');
};

export { initEffects };
