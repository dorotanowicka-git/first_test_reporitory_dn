const DEFAULT_ROLES = [
  { name: 'Manager', rate: 120, count: 2 },
  { name: 'Senior',  rate: 100, count: 3 },
  { name: 'Mid',     rate: 70,  count: 5 },
  { name: 'Junior',  rate: 50,  count: 1 },
];

const DEFAULT_SETTINGS = { currency: 'PLN' };

let roles = [];
let settings = {};

let startTime = null;
let pausedAt = null;
let totalPausedMs = 0;
let isRunning = false;
let renderInterval = null;

function loadData() {
  roles = JSON.parse(localStorage.getItem('meetingCost:roles')) ?? DEFAULT_ROLES.map(r => ({ ...r }));
  settings = JSON.parse(localStorage.getItem('meetingCost:settings')) ?? { ...DEFAULT_SETTINGS };
}

function saveRoles() {
  localStorage.setItem('meetingCost:roles', JSON.stringify(roles));
}

function saveSettings() {
  localStorage.setItem('meetingCost:settings', JSON.stringify(settings));
}

function getTotalHourlyRate() {
  return roles.reduce((sum, r) => sum + r.rate * r.count, 0);
}

function getTotalParticipants() {
  return roles.reduce((sum, r) => sum + r.count, 0);
}

function getElapsedMs() {
  if (!startTime) return 0;
  const now = pausedAt ?? Date.now();
  return now - startTime - totalPausedMs;
}

function getMeetingCost() {
  return getTotalHourlyRate() * getElapsedMs() / 3_600_000;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: settings.currency }).format(amount);
}

function formatElapsed(ms) {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function showView(name) {
  document.getElementById('view-main').hidden    = name !== 'main';
  document.getElementById('view-active').hidden  = name !== 'active';
  document.getElementById('view-settings').hidden = name !== 'settings';
}

function startRenderLoop() {
  stopRenderLoop();
  renderInterval = setInterval(renderActiveMeeting, 300);
}

function stopRenderLoop() {
  if (renderInterval !== null) {
    clearInterval(renderInterval);
    renderInterval = null;
  }
}

function startMeeting() {
  startTime = Date.now();
  pausedAt = null;
  totalPausedMs = 0;
  isRunning = true;
  showView('active');
  startRenderLoop();
}

function pauseMeeting() {
  pausedAt = Date.now();
  isRunning = false;
  stopRenderLoop();
  renderActiveMeeting();
}

function resumeMeeting() {
  totalPausedMs += Date.now() - pausedAt;
  pausedAt = null;
  isRunning = true;
  startRenderLoop();
}

function resetMeeting() {
  startTime = null;
  pausedAt = null;
  totalPausedMs = 0;
  isRunning = false;
  stopRenderLoop();
  showView('main');
  renderMain();
}

function renderMain() {
  const container = document.getElementById('roles-container');
  container.innerHTML = '';

  roles.forEach((role, i) => {
    const tile = document.createElement('div');
    tile.className = 'role-tile';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'role-name';
    nameSpan.textContent = role.name;

    const controls = document.createElement('div');
    controls.className = 'role-controls';

    const decBtn = document.createElement('button');
    decBtn.className = 'btn-counter';
    decBtn.dataset.i = i;
    decBtn.dataset.action = 'dec';
    decBtn.setAttribute('aria-label', `${role.name} mniej`);
    decBtn.textContent = '−';

    const countSpan = document.createElement('span');
    countSpan.className = 'role-count';
    countSpan.setAttribute('aria-live', 'polite');
    countSpan.textContent = role.count;

    const incBtn = document.createElement('button');
    incBtn.className = 'btn-counter';
    incBtn.dataset.i = i;
    incBtn.dataset.action = 'inc';
    incBtn.setAttribute('aria-label', `${role.name} więcej`);
    incBtn.textContent = '+';

    controls.appendChild(decBtn);
    controls.appendChild(countSpan);
    controls.appendChild(incBtn);
    tile.appendChild(nameSpan);
    tile.appendChild(controls);
    container.appendChild(tile);
  });

  const participants = getTotalParticipants();
  const preview = document.getElementById('total-rate-preview');
  preview.textContent = participants > 0
    ? `Łączna stawka: ${formatCurrency(getTotalHourlyRate())}/h`
    : 'Dodaj uczestników, aby rozpocząć';

  document.getElementById('btn-start').disabled = participants === 0;
}

function renderActiveMeeting() {
  const elapsed = getElapsedMs();
  document.getElementById('meeting-cost').textContent = formatCurrency(getMeetingCost());
  document.getElementById('meeting-elapsed').textContent = formatElapsed(elapsed);
  document.getElementById('meeting-participants').textContent = `${getTotalParticipants()} uczest.`;
  document.getElementById('meeting-rate').textContent = `${formatCurrency(getTotalHourlyRate())}/h`;
  document.getElementById('btn-pause-resume').textContent = isRunning ? 'Pauza' : 'Wznów';
}

function renderSettings() {
  const container = document.getElementById('settings-roles');
  container.innerHTML = '';

  roles.forEach((role, i) => {
    const row = document.createElement('div');
    row.className = 'settings-role-row';

    const nameInput = document.createElement('input');
    nameInput.className = 'settings-name';
    nameInput.type = 'text';
    nameInput.dataset.i = i;
    nameInput.dataset.field = 'name';
    nameInput.value = role.name;
    nameInput.setAttribute('aria-label', 'Nazwa roli');

    const rateInput = document.createElement('input');
    rateInput.className = 'settings-rate';
    rateInput.type = 'number';
    rateInput.dataset.i = i;
    rateInput.dataset.field = 'rate';
    rateInput.value = role.rate;
    rateInput.min = '1';
    rateInput.setAttribute('aria-label', 'Stawka godzinowa');

    const rateLabel = document.createElement('span');
    rateLabel.className = 'settings-rate-label';
    rateLabel.textContent = '/h';

    row.appendChild(nameInput);
    row.appendChild(rateInput);
    row.appendChild(rateLabel);
    container.appendChild(row);
  });

  document.getElementById('settings-currency').value = settings.currency;
}

document.getElementById('roles-container').addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const i = parseInt(btn.dataset.i, 10);
  if (btn.dataset.action === 'inc') {
    roles[i].count += 1;
  } else if (roles[i].count > 0) {
    roles[i].count -= 1;
  }
  saveRoles();
  renderMain();
});

document.getElementById('btn-start').addEventListener('click', startMeeting);

document.getElementById('btn-pause-resume').addEventListener('click', () => {
  if (isRunning) {
    pauseMeeting();
  } else {
    resumeMeeting();
  }
});

document.getElementById('btn-reset').addEventListener('click', resetMeeting);

document.getElementById('btn-settings').addEventListener('click', () => {
  renderSettings();
  showView('settings');
});

document.getElementById('btn-settings-save').addEventListener('click', () => {
  document.querySelectorAll('#settings-roles [data-i]').forEach(input => {
    const i = parseInt(input.dataset.i, 10);
    if (input.dataset.field === 'name') {
      const v = input.value.trim();
      if (v) roles[i].name = v;
    } else if (input.dataset.field === 'rate') {
      const v = parseInt(input.value, 10);
      if (v >= 1) roles[i].rate = v;
    }
  });
  settings.currency = document.getElementById('settings-currency').value;
  saveRoles();
  saveSettings();
  showView('main');
  renderMain();
});

document.getElementById('btn-settings-cancel').addEventListener('click', () => {
  showView('main');
});

loadData();
renderMain();
showView('main');
