// Серверные данные страницы ÉLAIRE. Месяцы нумеруются с нуля.
// Для проверки оставлена фиксированная учебная дата: 17 октября 2026.
export const database = {
  today: { day: 17, month: 9, year: 2026 },

  // Время из предыдущей практики; разная занятость для чётных и нечётных дат.
  slotsEvenDay: [
    { time: '10:00', available: true },
    { time: '11:00', available: true },
    { time: '12:00', available: false },
    { time: '13:00', available: true },
    { time: '14:00', available: true },
    { time: '15:00', available: false },
    { time: '16:00', available: true },
    { time: '17:00', available: true },
    { time: '18:00', available: false },
  ],
  slotsOddDay: [
    { time: '10:00', available: false },
    { time: '11:00', available: true },
    { time: '12:00', available: true },
    { time: '13:00', available: false },
    { time: '14:00', available: true },
    { time: '15:00', available: true },
    { time: '16:00', available: false },
    { time: '17:00', available: true },
    { time: '18:00', available: true },
  ],
};
