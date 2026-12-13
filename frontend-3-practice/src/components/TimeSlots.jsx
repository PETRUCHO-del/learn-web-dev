import { formatDate } from '../utils/date.js';

export default function TimeSlots({ date, slots, selectedTime, onTimeClick }) {
  const groups = [
    { title: 'Утро', slots: slots.slice(0, 3) },
    { title: 'День', slots: slots.slice(3) }
  ];
  return (
    <section className="panel times">
      <h2 className="h2">{date ? formatDate(date, false) : 'Выберите дату'}</h2>
      <p className="lead">Выберите удобное время</p>
      <div>
        {date ? groups.map(group => (
          <div key={group.title}>
            <p className="part">{group.title}</p>
            <div className="slot-grid">
              {group.slots.map(slot => (
                <button type="button" key={slot.time}
                  className={'slot' + (slot.time === selectedTime ? ' selected' : '')}
                  disabled={!slot.available} aria-pressed={slot.time === selectedTime}
                  onClick={() => onTimeClick(slot.time)}>{slot.time}</button>
              ))}
            </div>
          </div>
        )) : (
          <p className="slot-message">В этом месяце нет доступных дат. Выберите другой месяц.</p>
        )}
      </div>
      <div className="legend">
        <span className="legend-item"><span className="dot" />Свободно</span>
        <span className="legend-item"><span className="dot busy" />Занято</span>
        <span className="legend-item"><span className="dot active" />Выбрано</span>
      </div>
    </section>
  );
}
