// Функция для проверки длины строки
const checkStringLength = (string, maxLength) => string.length <= maxLength;

// Функция для проверки, является ли строка палиндромом
const isPalindrome = (string) => {
  const normalizedString = string.replaceAll(' ', '').toLowerCase();
  let reversedString = '';

  for (let i = normalizedString.length - 1; i >= 0; i--) {
    reversedString += normalizedString[i];
  }

  return normalizedString === reversedString;
};

// Функция для извлечения цифр из строки
const extractNumber = (string) => {
  const stringValue = string.toString();
  let result = '';

  for (let i = 0; i < stringValue.length; i++) {
    const currentNumber = parseInt(stringValue[i], 10);

    if (!Number.isNaN(currentNumber)) {
      result += currentNumber;
    }
  }

  return result === '' ? NaN : Number(result);
};

// Делаем функции доступными для проверки
window.checkStringLength = checkStringLength;
window.isPalindrome = isPalindrome;
window.extractNumber = extractNumber;
