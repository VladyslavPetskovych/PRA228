// Єдина перевірка святкового сезону: з 1 грудня до 14 січня включно.
// Усі новорічні прикраси (сніг, ялинка, кулька, шапка) вмикаються лише через неї.
export function isChristmasSeason(date = new Date()) {
  const month = date.getMonth(); // 0 — січень, 11 — грудень
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 14);
}

// Обчислюється один раз під час завантаження сторінки
export const CHRISTMAS = isChristmasSeason();
