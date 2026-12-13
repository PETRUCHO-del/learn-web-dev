'use strict';

// 1. ДАННЫЕ
const MONTHS_NOMINATIVE = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const MONTHS_GENITIVE = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const DAYS_OF_WEEK = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда',
  'Четверг', 'Пятница', 'Суббота'];
const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const TIMES = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00',
  '16:00', '17:00', '18:00'];
const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

// 2. СОСТОЯНИЕ
const state = {
  currentMonth: today.getMonth(),
  currentYear: today.getFullYear(),
  selectedDay: today.getDate(),
  selectedTime: null,
  slots: []
};

// 3. ЧИСТЫЕ ФУНКЦИИ
function buildCalendarGrid(year, month) {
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

function compareDates(date1, date2) {
  return new Date(date1.getFullYear(), date1.getMonth(), date1.getDate())
    - new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
}

function isDateSelectable(day, month, year, reference = today) {
  return compareDates(new Date(year, month, day), reference) >= 0;
}

// Учебные данные: занятость меняется в зависимости от даты.
function getSlots(day, month, year) {
  const seed = day + month + year;
  return TIMES.map((time, index) => ({
    time,
    available: (seed + index) % 3 !== 0
  }));
}

function formatDate(date, withYear = true) {
  const weekday = DAYS_OF_WEEK[date.getDay()];
  return weekday + ', ' + date.getDate() + ' ' + MONTHS_GENITIVE[date.getMonth()]
    + (withYear ? ' ' + date.getFullYear() : '');
}

function getSelectedDate() {
  if (state.selectedDay === null) return null;
  return new Date(state.currentYear, state.currentMonth, state.selectedDay);
}

// 4. ОТРИСОВКА
function renderCalendar() {
  document.querySelector('#month-title').textContent =
    MONTHS_NOMINATIVE[state.currentMonth] + ' ' + state.currentYear;
  const container = document.querySelector('#calendar-grid');
  const headers = WEEKDAYS.map(day => '<span class="weekday">' + day + '</span>').join('');
  const cells = buildCalendarGrid(state.currentYear, state.currentMonth).flat();
  container.innerHTML = headers + cells.map(cell => {
    if (cell.otherMonth) return '<span class="day empty other-month" aria-hidden="true"></span>';
    const day = cell.day;
    const date = new Date(state.currentYear, state.currentMonth, day);
    const disabled = !isDateSelectable(day, state.currentMonth, state.currentYear);
    const selected = day === state.selectedDay && !disabled;
    const classes = ['day'];
    if (disabled) classes.push('disabled');
    if (selected) classes.push('selected');
    if (compareDates(date, today) === 0) classes.push('today');
    return '<button type="button" class="' + classes.join(' ') + '" data-day="' + day
      + '" aria-label="' + formatDate(date) + '" aria-pressed="' + selected + '"'
      + (disabled ? ' disabled' : '') + '>' + day + '</button>';
  }).join('');
  container.querySelectorAll('button:not(:disabled)').forEach(button => {
    button.addEventListener('click', onDayClick);
  });
}

function renderTimeSlots() {
  const container = document.querySelector('#time-slots');
  const date = getSelectedDate();
  const heading = document.querySelector('#selected-date-title');
  heading.textContent = date ? formatDate(date, false) : 'Выберите дату';
  if (!date) {
    container.innerHTML = '<p class="slot-message">В этом месяце нет доступных дат. Выберите другой месяц.</p>';
    return;
  }
  const groups = [
    { title: 'Утро', slots: state.slots.slice(0, 3) },
    { title: 'День', slots: state.slots.slice(3) }
  ];
  container.innerHTML = groups.map(group => {
    const buttons = group.slots.map(slot => {
      const selected = slot.time === state.selectedTime;
      return '<button type="button" class="slot' + (selected ? ' selected' : '')
        + '" data-time="' + slot.time + '" aria-pressed="' + selected + '"'
        + (slot.available ? '' : ' disabled') + '>' + slot.time + '</button>';
    }).join('');
    return '<p class="part">' + group.title + '</p><div class="slot-grid">' + buttons + '</div>';
  }).join('');
  container.querySelectorAll('button:not(:disabled)').forEach(button => {
    button.addEventListener('click', onTimeSlotClick);
  });
}

function updateBottomBar() {
  const date = getSelectedDate();
  document.querySelector('#summary-value').textContent = date
    ? formatDate(date) + ' • ' + (state.selectedTime || 'Время не выбрано')
    : 'Выберите дату и время';
  document.querySelector('#next-step').disabled = !date || !state.selectedTime;
}

function render() {
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

// 5. ОБРАБОТЧИКИ
function selectDay(day) {
  state.selectedDay = day;
  state.selectedTime = null;
  state.slots = day === null ? [] : getSlots(day, state.currentMonth, state.currentYear);
}

function onDayClick(event) {
  const day = Number(event.currentTarget.dataset.day);
  if (!isDateSelectable(day, state.currentMonth, state.currentYear)) return;
  if (day !== state.selectedDay) selectDay(day);
  render();
}

function onTimeSlotClick(event) {
  const time = event.currentTarget.dataset.time;
  if (!state.slots.some(slot => slot.time === time && slot.available)) return;
  state.selectedTime = time;
  renderTimeSlots();
  updateBottomBar();
}

function changeMonth(offset) {
  const first = new Date(state.currentYear, state.currentMonth + offset, 1);
  state.currentMonth = first.getMonth();
  state.currentYear = first.getFullYear();
  const count = new Date(state.currentYear, state.currentMonth + 1, 0).getDate();
  let firstAvailable = null;
  for (let day = 1; day <= count; day++) {
    if (isDateSelectable(day, state.currentMonth, state.currentYear)) {
      firstAvailable = day;
      break;
    }
  }
  selectDay(firstAvailable);
  render();
}

function setupMonthNavigation() {
  document.querySelector('#prev-month').addEventListener('click', () => changeMonth(-1));
  document.querySelector('#next-month').addEventListener('click', () => changeMonth(1));
}

function showDialog(title, message) {
  document.querySelector('#dialog-title').textContent = title;
  document.querySelector('#dialog-message').textContent = message;
  document.querySelector('#step-dialog').showModal();
}

// 6. ИНИЦИАЛИЗАЦИЯ
function init() {
  selectDay(today.getDate());
  render();
  setupMonthNavigation();
  document.querySelector('#next-step').addEventListener('click', () => {
    const date = getSelectedDate();
    if (!date || !state.selectedTime) return;
    showDialog('Дата и время выбраны',
      formatDate(date) + ' • ' + state.selectedTime + '. Следующий этап — контактные данные.');
  });
  document.querySelector('#back-step').addEventListener('click', () => {
    showDialog('Предыдущий этап', 'В этой практике реализована страница выбора даты и времени.');
  });
}

document.addEventListener('DOMContentLoaded', init);
