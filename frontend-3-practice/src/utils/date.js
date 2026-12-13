export const MONTHS_NOMINATIVE = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
export const MONTHS_GENITIVE = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
export const DAYS_OF_WEEK = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда',
  'Четверг', 'Пятница', 'Суббота'];
export const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
export const TIMES = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00',
  '16:00', '17:00', '18:00'];

export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;
  const cells = [];
  for (let i = 0; i < offset; i++) cells.push({ otherMonth: true });
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ day, otherMonth: false });
  }
  while (cells.length % 7 !== 0) cells.push({ otherMonth: true });
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export function compareDates(date1, date2) {
  return new Date(date1.getFullYear(), date1.getMonth(), date1.getDate())
    - new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
}

export function isDateSelectable(day, month, year, reference) {
  return compareDates(new Date(year, month, day), reference) >= 0;
}

// Учебные данные: занятость меняется в зависимости от даты.
export function getSlots(day, month, year) {
  const seed = day + month + year;
  return TIMES.map((time, index) => ({
    time,
    available: (seed + index) % 3 !== 0
  }));
}

export function formatDate(date, withYear = true) {
  const weekday = DAYS_OF_WEEK[date.getDay()];
  return weekday + ', ' + date.getDate() + ' ' + MONTHS_GENITIVE[date.getMonth()]
    + (withYear ? ' ' + date.getFullYear() : '');
}

