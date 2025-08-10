function getProgress() {
  const v = parseInt(localStorage.getItem('progress'));
  if (isNaN(v)) return 0;
  return Math.min(100, Math.max(0, v));
}

function setProgress(value) {
  const v = Math.min(100, Math.max(0, Math.round(value)));
  localStorage.setItem('progress', v);
  // 觸發 storage event on other tabs by setting another key (avoid same-value no-op in some browsers)
  localStorage.setItem('progress_updated_at', Date.now());
  return v;
}

function changeProgress(delta) {
  const current = getProgress();
  const next = current + delta;
  setProgress(next);
  renderProgress();
}

function resetProgress() {
  setProgress(0);
  renderProgress();
}

function renderProgress() {
  const v = getProgress();
  const fill = document.getElementById('meter-fill');
  const pct = document.getElementById('percent');
  const cur = document.getElementById('current');
  if (fill) fill.style.width = v + '%';
  if (pct) pct.textContent = v + '%';
  if (cur) cur.textContent = v + '%';
}

// Ensure there's an initial value
if (localStorage.getItem('progress') === null) {
  localStorage.setItem('progress', 0);
}
