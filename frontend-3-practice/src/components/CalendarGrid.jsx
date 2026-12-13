import {
  MONTHS_NOMINATIVE, WEEKDAYS, buildCalendarGrid, compareDates,
  isDateSelectable, formatDate
} from '../utils/date.js';

export default function CalendarGrid({
  year, month, today, selectedDay, onDayClick, onMonthChange
}) {
  const cells = buildCalendarGrid(year, month).flat();
  return (
    <section className="panel calendar">
      <h2 className="h2">Календарь</h2>
      <div className="month">
        <button className="arrow" type="button" aria-label="Предыдущий месяц"
          onClick={() => onMonthChange(-1)}>‹</button>
        <span className="month-title" aria-live="polite">
          {MONTHS_NOMINATIVE[month]} {year}
        </span>
        <button className="arrow" type="button" aria-label="Следующий месяц"
          onClick={() => onMonthChange(1)}>›</button>
      </div>
      <div className="cal-grid">
        {WEEKDAYS.map(day => <span className="weekday" key={day}>{day}</span>)}
        {cells.map((cell, index) => {
          if (cell.otherMonth) {
            return <span className="day empty other-month" key={'empty-' + index} aria-hidden="true" />;
          }
          const day = cell.day;
          const date = new Date(year, month, day);
          const disabled = !isDateSelectable(day, month, year, today);
          const selected = day === selectedDay && !disabled;
          const className = [
            'day', disabled && 'disabled', selected && 'selected',
            compareDates(date, today) === 0 && 'today'
          ].filter(Boolean).join(' ');
          return (
            <button type="button" key={day} className={className}
              disabled={disabled} aria-label={formatDate(date)} aria-pressed={selected}
              onClick={() => onDayClick(day)}>{day}</button>
          );
        })}
      </div>
    </section>
  );
}
