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

const DEFAULT_EFFECT = 'none';
const DEFAULT_EFFECT_LEVEL = 100;

const uploadFormElement = document.querySelector('.img-upload__form');
const previewImageElement = document.querySelector('.img-upload__preview img');
const effectsListElement = document.querySelector('.effects__list');
const effectLevelElement = document.querySelector('.img-upload__effect-level');
const effectLevelValueElement = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');

let currentEffect = DEFAULT_EFFECT;

const updateEffect = (value) => {
  const effect = EFFECTS[currentEffect];

  if (currentEffect === DEFAULT_EFFECT) {
    previewImageElement.style.filter = '';
    effectLevelValueElement.value = String(DEFAULT_EFFECT_LEVEL);
    return;
  }

  previewImageElement.style.filter =
    `${effect.filter}(${value}${effect.unit})`;

  effectLevelValueElement.value = value;
};

const updateSlider = () => {
  const effect = EFFECTS[currentEffect];

  if (currentEffect === DEFAULT_EFFECT) {
    effectLevelElement.classList.add('hidden');
    previewImageElement.style.filter = '';
    effectLevelValueElement.value = String(DEFAULT_EFFECT_LEVEL);
    return;
  }

  effectLevelElement.classList.remove('hidden');

  sliderElement.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step
  });

  sliderElement.noUiSlider.set(effect.start);
};

const onEffectChange = (evt) => {
  if (!evt.target.matches('.effects__radio')) {
    return;
  }

  currentEffect = evt.target.value;
  updateSlider();
};

const onSliderUpdate = (values, handle) => {
  updateEffect(Number(values[handle]));
};

const resetEffects = () => {
  currentEffect = DEFAULT_EFFECT;

  const defaultEffectElement = document.querySelector('#effect-none');
  defaultEffectElement.checked = true;

  previewImageElement.style.filter = '';
  effectLevelValueElement.value = String(DEFAULT_EFFECT_LEVEL);

  effectLevelElement.classList.add('hidden');

  sliderElement.noUiSlider.set(EFFECTS[DEFAULT_EFFECT].start);
};

const initEffects = () => {
  noUiSlider.create(sliderElement, {
    range: {
      min: EFFECTS.chrome.min,
      max: EFFECTS.chrome.max
    },
    start: EFFECTS.chrome.start,
    step: EFFECTS.chrome.step,
    connect: 'lower'
  });

  sliderElement.noUiSlider.on('update', onSliderUpdate);

  effectsListElement.addEventListener('change', onEffectChange);
  uploadFormElement.addEventListener('reset', resetEffects);

  effectLevelElement.classList.add('hidden');
};

export { initEffects };
