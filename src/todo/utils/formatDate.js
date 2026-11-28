export const formatDate = (dateValue) => {
  if (!dateValue) return '';

  // Если сервер прислал Unix timestamp в секундах (как MockAPI), переводим в миллисекунды
  const timestamp = typeof dateValue === 'number' && dateValue < 1e11 
    ? dateValue * 1000 
    : dateValue;

  const date = new Date(timestamp);

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(date)
    .replace(',', ''); // убираем стандартную запятую между датой и временем
};