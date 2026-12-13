import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Steps from './components/Steps.jsx';
import CalendarGrid from './components/CalendarGrid.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BookingBottomBar from './components/BookingBottomBar.jsx';
import StepDialog from './components/StepDialog.jsx';
import { isDateSelectable, getSlots, formatDate } from './utils/date.js';

export default function App() {
  // Дата начала сеанса и пять значений, которые изменяются при кликах.
  const [today] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  });
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() => getSlots(today.getDate(), today.getMonth(), today.getFullYear()));
  const [dialog, setDialog] = useState(null);

  const selectedDate = selectedDay === null
    ? null : new Date(currentYear, currentMonth, selectedDay);

  function selectDay(day, month, year) {
    setSelectedDay(day);
    setSelectedTime(null);
    setSlots(day === null ? [] : getSlots(day, month, year));
  }

  function handleDayClick(day) {
    if (!isDateSelectable(day, currentMonth, currentYear, today)) return;
    if (day !== selectedDay) selectDay(day, currentMonth, currentYear);
  }

  function handleTimeClick(time) {
    if (slots.some(slot => slot.time === time && slot.available)) {
      setSelectedTime(time);
    }
  }

  function handleMonthChange(offset) {
    const first = new Date(currentYear, currentMonth + offset, 1);
    const month = first.getMonth();
    const year = first.getFullYear();
    setCurrentMonth(month);
    setCurrentYear(year);
    const count = new Date(year, month + 1, 0).getDate();
    let firstAvailable = null;
    for (let day = 1; day <= count; day++) {
      if (isDateSelectable(day, month, year, today)) {
        firstAvailable = day;
        break;
      }
    }
    selectDay(firstAvailable, month, year);
  }

  function handleNext() {
    if (!selectedDate || !selectedTime) return;
    setDialog({
      title: 'Дата и время выбраны',
      message: formatDate(selectedDate) + ' • ' + selectedTime
        + '. Следующий этап — контактные данные.'
    });
  }

  function handleBack() {
    setDialog({
      title: 'Предыдущий этап',
      message: 'В этой практике реализована страница выбора даты и времени.'
    });
  }

  return (
    <div className="page">
      <Header />
      <main className="main">
        <Steps />
        <p className="eyebrow">Онлайн-запись</p>
        <h1 className="h1">Выберите дату и время</h1>
        <p className="lead">Женская стрижка · Анна Морозова · 60 минут</p>
        <div className="booking-grid">
          <CalendarGrid year={currentYear} month={currentMonth} today={today}
            selectedDay={selectedDay} onDayClick={handleDayClick}
            onMonthChange={handleMonthChange} />
          <TimeSlots date={selectedDate} slots={slots} selectedTime={selectedTime}
            onTimeClick={handleTimeClick} />
        </div>
        <BookingBottomBar date={selectedDate} selectedTime={selectedTime}
          onBack={handleBack} onNext={handleNext} />
      </main>
      <Footer />
      {dialog && <StepDialog {...dialog} onClose={() => setDialog(null)} />}
    </div>
  );
}
