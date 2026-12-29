// ===================== КАЛЕНДАРЬ СЕЗОНА 2026/27 =====================
(function () {
  const MONTHS = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  const EVENTS = {
    start: { date: '2026-09-13', label: 'Старт сезона', cls: 'cal-start' },
    preseason: { from: '2026-09-17', to: '2026-09-25', label: 'Предсезонка', cls: 'cal-preseason' },
    regular: { from: '2026-10-04', to: '2027-04-10', label: 'Регулярный чемпионат', cls: 'cal-regular' },
    deadline: { date: '2027-03-01', label: 'Дедлайн обменов', cls: 'cal-deadline' },
    playoff: { from: '2027-04-11', to: '2027-06-04', label: 'Плей-офф', cls: 'cal-playoff' },
    lottery: { date: '2027-04-17', label: 'Лотерея драфта', cls: 'cal-lottery' },
    combine: { date: '2027-06-10', label: 'Комбайн', cls: 'cal-combine' },
    retire: { date: '2027-06-23', label: 'Завершение карьеры игроков', cls: 'cal-retire' },
    draft: { date: '2027-06-25', label: 'Драфт: день выбора', cls: 'cal-draft' }
  };

  const SEASON_MONTHS = [
    [2026, 8], [2026, 9], [2026, 10], [2026, 11],
    [2027, 0], [2027, 1], [2027, 2], [2027, 3],
    [2027, 4], [2027, 5], [2027, 6], [2027, 7]
  ];

  function iso(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }

  function between(day, from, to) {
    return day >= from && day <= to;
  }

  function dayClass(dateString) {
    if (dateString === EVENTS.start.date) return EVENTS.start.cls;
    if (between(dateString, EVENTS.preseason.from, EVENTS.preseason.to)) return EVENTS.preseason.cls;
    if (dateString === EVENTS.deadline.date) return EVENTS.deadline.cls;
    if (dateString === EVENTS.lottery.date) return EVENTS.lottery.cls;
    if (dateString === EVENTS.combine.date) return EVENTS.combine.cls;
    if (dateString === EVENTS.retire.date) return EVENTS.retire.cls;
    if (dateString === EVENTS.draft.date) return EVENTS.draft.cls;
    if (between(dateString, EVENTS.playoff.from, EVENTS.playoff.to)) return EVENTS.playoff.cls;
    if (between(dateString, EVENTS.regular.from, EVENTS.regular.to)) return EVENTS.regular.cls;
    return '';
  }

  function eventFor(dateString) {
    for (const [key, event] of Object.entries(EVENTS)) {
      if (event.date === dateString || (event.from && between(dateString, event.from, event.to))) {
        return event.label;
      }
    }
    return '';
  }

  function renderCalendar(container) {
    if (!container) throw new Error('Не найден контейнер календаря');
    let html = `<div class="eyebrow">Сезон 2026/27</div><h2>Календарь сезона</h2>`;
    html += `<div class="cal-legend">
      <span class="cal-chip cal-start">Старт сезона</span>
      <span class="cal-chip cal-preseason">Предсезонка</span>
      <span class="cal-chip cal-deadline">Дедлайн</span>
      <span class="cal-chip cal-lottery">Лотерея</span>
      <span class="cal-chip cal-combine">Комбайн</span>
      <span class="cal-chip cal-retire">Завершение карьеры</span>
      <span class="cal-chip cal-draft">Драфт</span>
    </div>`;

    for (const [year, month] of SEASON_MONTHS) {
      const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
      const offset = (firstDay + 6) % 7;
      const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
      html += `<section class="card cal-month"><h3>${MONTHS[month]} ${year}</h3>
        <div class="cal-weekdays"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div>
        <div class="cal-grid">`;
      for (let i = 0; i < offset; i++) html += `<div class="cal-empty"></div>`;
      for (let d = 1; d <= days; d++) {
        const dateString = iso(year, month, d);
        const cls = dayClass(dateString);
        const label = eventFor(dateString);
        html += `<div class="cal-day ${cls}"${label ? ` title="${label}" aria-label="${d}: ${label}"` : ''}>${d}${label ? `<span class="cal-dot"></span>` : ''}</div>`;
      }
      html += `</div></section>`;
    }
    html += `<div class="card cal-event-list"><h3>Ключевые даты</h3><ul>
      <li><b>13 сентября 2026</b> — старт сезона</li>
      <li><b>17–25 сентября 2026</b> — предсезонка</li>
      <li><b>4 октября 2026 – 10 апреля 2027</b> — регулярный чемпионат</li>
      <li><b>1 марта 2027</b> — дедлайн обменов</li>
      <li><b>11 апреля – 4 июня 2027</b> — плей-офф</li>
      <li><b>17 апреля 2027</b> — лотерея драфта</li>
      <li><b>10 июня 2027</b> — комбайн</li>
      <li><b>23 июня 2027</b> — завершение карьеры игроков</li>
      <li><b>25 июня 2027</b> — драфт</li>
    </ul></div>`;
    container.innerHTML = html;
  }

  window.HGM_Calendar = { renderCalendar, EVENTS, dayClass };
})();
