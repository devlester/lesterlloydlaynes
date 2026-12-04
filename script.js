(function () {
  'use strict';

  var SECTIONS = ['work', 'services', 'about', 'tools', 'resources', 'testimonials', 'contact'];
  var EMAIL = 'lesterlh.laynes@gmail.com';

  /* ---------- Section switching (with #hash links) ---------- */
  var navBtns = document.querySelectorAll('[data-go]');
  var panels = document.querySelectorAll('[data-section]');
  var content = document.getElementById('content');

  function show(id, push) {
    if (SECTIONS.indexOf(id) === -1) id = 'work';
    panels.forEach(function (p) { p.hidden = p.getAttribute('data-section') !== id; });
    navBtns.forEach(function (b) {
      if (b.getAttribute('data-go') === id) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    content.scrollTop = 0;
    if (push && location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  }

  navBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      show(b.getAttribute('data-go'), true);
      if (window.matchMedia('(max-width: 820px)').matches) {
        content.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  window.addEventListener('popstate', function () { show(location.hash.slice(1), false); });
  window.addEventListener('hashchange', function () { show(location.hash.slice(1), false); });
  show(location.hash.slice(1), false);

  /* ---------- Sidebar toggle ---------- */
  var shell = document.getElementById('shell');
  var toggle = document.getElementById('sideToggle');
  toggle.addEventListener('click', function () {
    var closed = shell.classList.toggle('side-closed');
    toggle.setAttribute('aria-expanded', String(!closed));
    toggle.setAttribute('aria-label', closed ? 'Open sidebar' : 'Close sidebar');
  });

  /* ---------- Dubai clock ---------- */
  var clockEl = document.getElementById('clock');
  function tick() {
    try {
      clockEl.textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Dubai', hour: 'numeric', minute: '2-digit' });
    } catch (e) { clockEl.textContent = ''; }
  }
  tick();
  setInterval(tick, 30000);

  /* ---------- Before / After table ---------- */
  var BEFORE = [
    ['··maria·SANTOS·', 'Maria.Santos@Example.com·', '050 123 4567', 'dubai', 'AED 1,250'],
    ["John··o'neil", 'john.oneil@example.com', '+971-55-987-6543', 'Dubai·', 'AED 480'],
    ['AHMED KHAN', '·ahmed.khan@example.com', '00971 52 222 3344', 'DXB', '2,100'],
    ['priya nair', 'PRIYA.NAIR@EXAMPLE.COM', '(050) 765-4321', 'abu dhabi', 'AED 950.50'],
    ['Maria Santos', 'maria.santos@example.com', '0501234567', 'Dubai', 'AED 1,250'],
    ['liam···murphy', 'liam.murphy@example.com', '971 56 111 2233', 'Sharjah', 'AED 320']
  ];
  var AFTER = [
    ['Maria Santos', 'maria.santos@example.com', '+971 50 123 4567', 'Dubai', '1,250.00'],
    ["John O'Neil", 'john.oneil@example.com', '+971 55 987 6543', 'Dubai', '480.00'],
    ['Ahmed Khan', 'ahmed.khan@example.com', '+971 52 222 3344', 'Dubai', '2,100.00'],
    ['Priya Nair', 'priya.nair@example.com', '+971 50 765 4321', 'Abu Dhabi', '950.50'],
    ['Maria Santos', 'maria.santos@example.com', '+971 50 123 4567', 'Dubai', '1,250.00', true],
    ['Liam Murphy', 'liam.murphy@example.com', '+971 56 111 2233', 'Sharjah', '320.00']
  ];
  var tbody = document.getElementById('baRows');
  var totalHead = document.getElementById('totalHead');
  var baNote = document.getElementById('baNote');
  var baBtns = document.querySelectorAll('[data-ba]');

  function renderBA(mode) {
    var rows = mode === 'after' ? AFTER : BEFORE;
    tbody.textContent = '';
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      tr.className = r[5] ? 'dupe' : mode;
      for (var i = 0; i < 5; i++) {
        var td = document.createElement('td');
        td.textContent = r[i];
        if (i === 2) td.style.whiteSpace = 'nowrap';
        if (i === 4) td.className = 'total';
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    });
    totalHead.textContent = mode === 'after' ? 'Total (AED)' : 'Order total';
    baNote.textContent = mode === 'after'
      ? 'Rows struck through are repeat customers that were removed.'
      : 'Dots (·) show hidden extra spaces. Showing 6 of 12 rows.';
    baBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ba') === mode)); });
  }
  baBtns.forEach(function (b) { b.addEventListener('click', function () { renderBA(b.getAttribute('data-ba')); }); });
  renderBA('before');

  /* ---------- Testimonial form (opens email app) ---------- */
  var tName = document.getElementById('tName');
  var tRole = document.getElementById('tRole');
  var tMsg = document.getElementById('tMsg');
  var tSend = document.getElementById('tSend');
  var tThanks = document.getElementById('tThanks');

  function updateHref() {
    tSend.href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent('Testimonial from ' + (tName.value || 'a client')) +
      '&body=' + encodeURIComponent('Name: ' + tName.value + '\nRole & company: ' + tRole.value + '\n\n' + tMsg.value);
  }
  [tName, tRole, tMsg].forEach(function (el) { el.addEventListener('input', updateHref); });
  updateHref();
  tSend.addEventListener('click', function () { tThanks.hidden = false; });
  document.getElementById('tForm').addEventListener('submit', function (e) { e.preventDefault(); updateHref(); tSend.click(); });
})();
