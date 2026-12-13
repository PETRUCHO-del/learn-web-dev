import { formatDate } from '../utils/date.js';

export default function BookingBottomBar({ date, selectedTime, onBack, onNext }) {
  const summary = date
    ? formatDate(date) + ' • ' + (selectedTime || 'Время не выбрано')
    : 'Выберите дату и время';
  return (
    <section className="summary-bar">
      <div className="summary-info">
        <p className="summary-label">Выбранная дата и время</p>
        <p className="summary-value" aria-live="polite">{summary}</p>
      </div>
      <div className="actions">
        <button className="btn secondary" type="button" onClick={onBack}>← Назад</button>
        <button className="btn" type="button" disabled={!date || !selectedTime}
          onClick={onNext}>Далее</button>
      </div>
    </section>
  );
}
