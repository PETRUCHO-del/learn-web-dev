import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Steps from './components/Steps.jsx';
import CalendarGrid from './components/CalendarGrid.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BookingBottomBar from './components/BookingBottomBar.jsx';
import StepDialog from './components/StepDialog.jsx';
import { isDateSelectable, formatDate } from './utils/date.js';
import { fetchToday, fetchSlots } from './api.js';

function BookingScreen({ today }) {
  // Одна дата в состоянии: смена месяца и дня не создаёт лишние запросы.
  const [selection, setSelection] = useState({
    day: today.getDate(), month: today.getMonth(), year: today.getFullYear()
  });
  const [selectedTime, setSelectedTime] = useState(null);
  const [slotsResult, setSlotsResult] = useState(null);
  const [dialog, setDialog] = useState(null);
  const { day, month, year } = selection;

  const selectedDate = day === null ? null : new Date(year, month, day);
  // Пока результат не относится к текущему выбору, старые слоты не показываем.
  const currentResult = slotsResult?.selection === selection ? slotsResult : null;
  const slotsLoading = day !== null && currentResult === null;
  const slots = currentResult?.slots ?? [];
  const slotsError = currentResult?.error ?? null;

  useEffect(() => {
    if (selection.day === null) return;
    let active = true;

    async function loadSlots() {
      try {
        const data = await fetchSlots(selection);
        if (!active) return;

        // Проверяем дату ответа и не применяем ответы от старых запросов.
        if (data.date.day !== selection.day ||
            data.date.month !== selection.month ||
            data.date.year !== selection.year) {
          throw new Error('Сервер вернул слоты для другой даты.');
        }
        setSlotsResult({ selection, slots: data.slots, error: null });
      } catch (error) {
        if (active) {
          setSlotsResult({ selection, slots: [], error: error.message });
        }
      }
    }

    loadSlots();
    return () => { active = false; };
  }, [selection]);

  function selectDay(nextDay, nextMonth, nextYear) {
    setSelectedTime(null);
    setSelection({ day: nextDay, month: nextMonth, year: nextYear });
  }

  function handleDayClick(nextDay) {
    if (!isDateSelectable(nextDay, month, year, today)) return;
    if (nextDay !== day) selectDay(nextDay, month, year);
  }

  function handleTimeClick(time) {
    if (!slotsLoading && !slotsError &&
        slots.some(slot => slot.time === time && slot.available)) {
      setSelectedTime(time);
    }
  }

  function handleMonthChange(offset) {
    const first = new Date(year, month + offset, 1);
    const nextMonth = first.getMonth();
    const nextYear = first.getFullYear();
    const count = new Date(nextYear, nextMonth + 1, 0).getDate();
    let firstAvailable = null;
    for (let nextDay = 1; nextDay <= count; nextDay++) {
      if (isDateSelectable(nextDay, nextMonth, nextYear, today)) {
        firstAvailable = nextDay;
        break;
      }
    }
    selectDay(firstAvailable, nextMonth, nextYear);
  }

  function handleNext() {
    if (!selectedDate || !selectedTime || slotsLoading || slotsError) return;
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
    <>
      <div className="booking-grid">
        <CalendarGrid year={year} month={month} today={today}
          selectedDay={day} onDayClick={handleDayClick}
          onMonthChange={handleMonthChange} />
        <TimeSlots date={selectedDate} slots={slots} selectedTime={selectedTime}
          loading={slotsLoading} error={slotsError} onTimeClick={handleTimeClick} />
      </div>
      <BookingBottomBar date={selectedDate}
        selectedTime={slotsLoading || slotsError ? null : selectedTime}
        onBack={handleBack} onNext={handleNext} />
      {dialog && <StepDialog {...dialog} onClose={() => setDialog(null)} />}
    </>
  );
}

export default function App() {
  const [todayResult, setTodayResult] = useState(null);

  // Сервер определяет «сегодня». Запрос выполняется один раз при открытии.
  useEffect(() => {
    let active = true;
    async function loadToday() {
      try {
        const data = await fetchToday();
        if (active) {
          setTodayResult({
            today: new Date(data.year, data.month, data.day), error: null
          });
        }
      } catch (error) {
        if (active) setTodayResult({ today: null, error: error.message });
      }
    }
    loadToday();
    return () => { active = false; };
  }, []);

  return (
    <div className="page">
      <Header />
      <main className="main">
        <Steps />
        <p className="eyebrow">Онлайн-запись</p>
        <h1 className="h1">Выберите дату и время</h1>
        <p className="lead">Женская стрижка · Анна Морозова · 60 минут</p>
        {!todayResult ? (
          <section className="panel" role="status">Загрузка…</section>
        ) : todayResult.error ? (
          <section className="panel" role="alert">
            <p className="request-error">Не удалось загрузить календарь. {todayResult.error}</p>
          </section>
        ) : (
          <BookingScreen today={todayResult.today} />
        )}
      </main>
      <Footer />
    </div>
  );
}
