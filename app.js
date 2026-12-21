(function () {
  const TODAY = '2026-12-21';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const LABELS = {
    open: 'Open now', upcoming: 'Upcoming', closed: 'Closed', check: 'Check status'
  };
  const FY_LABELS = {
    yes: 'Final-year: yes', conditional: 'Final-year: conditional', no: 'Final-year: no', unclear: 'Final-year: unclear'
  };

  const state = { cat: 'All', status: 'All', fyOnly: false, q: '' };

  const $ = (id) => document.getElementById(id);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function fmt(iso) {
    const [y, m, d] = iso.split('-');
    return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
  }

  function fyOk(e) { return e.fy === 'yes' || e.fy === 'conditional'; }

  function matches(e) {
    if (state.cat !== 'All' && e.cat !== state.cat) return false;
    if (state.status !== 'All' && e.status !== state.status) return false;
    if (state.fyOnly && !fyOk(e)) return false;
    if (state.q) {
      const hay = `${e.name} ${e.org} ${e.cat} ${e.eligibility}`.toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  }

  function renderStats() {
    const fy = EXAMS.filter(fyOk).length;
    const live = EXAMS.filter((e) => e.status === 'open' || e.status === 'upcoming').length;
    $('stats').innerHTML = `
      <div class="stat"><b>${EXAMS.length}</b><span>exams tracked</span></div>
      <div class="stat"><b>${fy}</b><span>open to final-year students</span></div>
      <div class="stat"><b>${live}</b><span>open or upcoming</span></div>`;
  }

  function chip(label, value, group) {
    const on = state[group] === value;
    return `<button class="chip" type="button" data-group="${group}" data-value="${esc(value)}" aria-pressed="${on}">${esc(label)}</button>`;
  }

  function renderChips() {
    const cats = ['All', ...new Set(EXAMS.map((e) => e.cat))];
    $('catChips').innerHTML = cats.map((c) => chip(c, c, 'cat')).join('');
    const statuses = [['All', 'All'], ['open', 'Open now'], ['upcoming', 'Upcoming'], ['closed', 'Closed'], ['check', 'Check status']];
    $('statusChips').innerHTML = statuses.map(([v, l]) => chip(l, v, 'status')).join('');
  }

  function card(e) {
    const dates = [...e.dates].sort((a, b) => a.d.localeCompare(b.d));
    const dateList = dates.length
      ? `<ul class="dates">${dates.map((x) => `
          <li><time>${fmt(x.d)}</time><span class="${x.tentative ? 'tent' : ''}">${esc(x.t)}${x.tentative ? ' (tentative)' : ''}</span></li>`).join('')}</ul>`
      : '';
    return `
      <article class="card">
        <div class="card-head">
          <div>
            <p class="org">${esc(e.org)}</p>
            <h3>${esc(e.name)}</h3>
          </div>
        </div>
        <div class="badges">
          <span class="badge s-${e.status}">${esc(LABELS[e.status])}</span>
          <span class="badge f-${e.fy}">${esc(FY_LABELS[e.fy])}</span>
          <span class="badge">${esc(e.cat)}</span>
        </div>
        <p class="elig"><b>Eligibility:</b> ${esc(e.eligibility)}</p>
        ${dateList}
        ${e.note ? `<p class="note">${esc(e.note)}</p>` : ''}
        <a class="card-link" href="${esc(e.link)}" target="_blank" rel="noopener noreferrer">Official site ↗</a>
      </article>`;
  }

  function renderGrid() {
    const list = EXAMS.filter(matches);
    $('count').textContent = `Showing ${list.length} of ${EXAMS.length} exams`;
    $('grid').innerHTML = list.length
      ? list.map(card).join('')
      : '<p class="empty">No exam matches these filters. Try clearing one of them.</p>';
  }

  function renderTimeline() {
    const events = [];
    EXAMS.forEach((e) => e.dates.forEach((x) => events.push({ ...x, exam: e.name, status: e.status })));
    events.sort((a, b) => a.d.localeCompare(b.d));
    $('timelineList').innerHTML = events.map((x) => {
      const past = x.d < TODAY;
      const cls = [x.tentative ? 'tent' : '', past ? 'past' : ''].join(' ').trim();
      return `<li class="${cls}">
        <span class="when">${fmt(x.d)}${x.tentative ? ' · tentative' : ''}${past ? ' · passed' : ''}</span>
        <span class="what"><b>${esc(x.exam)}</b>: ${esc(x.t)}</span>
      </li>`;
    }).join('');
  }

  function bindEvents() {
    document.body.addEventListener('click', (ev) => {
      const b = ev.target.closest('button.chip');
      if (!b) return;
      state[b.dataset.group] = b.dataset.value;
      renderChips();
      renderGrid();
    });
    $('search').addEventListener('input', (ev) => {
      state.q = ev.target.value.trim().toLowerCase();
      renderGrid();
    });
    $('fyOnly').addEventListener('change', (ev) => {
      state.fyOnly = ev.target.checked;
      renderGrid();
    });
    $('theme').addEventListener('click', toggleTheme);
  }

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    $('theme').textContent = t === 'dark' ? 'Light' : 'Dark';
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('examoo-theme', next); } catch (e) { /* storage blocked in embeds */ }
    applyTheme(next);
  }

  function init() {
    $('asOn').textContent = AS_ON;
    let saved = 'light';
    try { saved = localStorage.getItem('examoo-theme') || 'light'; } catch (e) { /* storage blocked */ }
    applyTheme(saved);
    renderStats();
    renderChips();
    renderGrid();
    renderTimeline();
    bindEvents();
  }

  init();
})();
