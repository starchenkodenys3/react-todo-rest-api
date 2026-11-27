export const formatDate = (isoString) => {
  if (!isoString) return ''; // защита на случай старых задач без даты

  const date = new Date(isoString);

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