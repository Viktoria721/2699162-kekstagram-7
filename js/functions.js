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
  const stringValue = String(string);
  let result = '';

  for (let i = 0; i < stringValue.length; i++) {
    const currentNumber = Number.parseInt(stringValue[i], 10);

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

// Перевод времени в минуты
const getTimeInMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);

  return hours * 60 + minutes;
};

// Проверка, помещается ли встреча в рабочее время
const isMeetingWithinWorkingHours = (
  workingDayStart,
  workingDayEnd,
  meetingStart,
  meetingDuration
) => {
  const startTime = getTimeInMinutes(workingDayStart);
  const endTime = getTimeInMinutes(workingDayEnd);
  const meetingStartTime = getTimeInMinutes(meetingStart);
  const meetingEndTime = meetingStartTime + meetingDuration;

  return meetingStartTime >= startTime && meetingEndTime <= endTime;
};

window.isMeetingWithinWorkingHours = isMeetingWithinWorkingHours;
