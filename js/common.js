// MortgagesCalc — Shared helpers

function getNum(id) {
  const el = document.getElementById(id);
  if (!el) return NaN;
  const v = parseFloat(el.value);
  return isNaN(v) ? NaN : v;
}

function getSel(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

function showResult(boxId) {
  const box = document.getElementById(boxId);
  if (!box) return;
  box.classList.add('show');
  setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
}

function fmtMoney(val) {
  if (!isFinite(val)) return '—';
  return '$' + Number(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtMoneyRound(val) {
  if (!isFinite(val)) return '—';
  return '$' + Math.round(Number(val)).toLocaleString('en-US');
}

function fmtPct(val, digits) {
  if (!isFinite(val)) return '—';
  return Number(val).toFixed(digits == null ? 1 : digits) + '%';
}

// Standard amortization formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
function monthlyPayment(principal, annualRate, months) {
  if (!(principal > 0) || !(months > 0)) return 0;
  if (annualRate <= 0) return principal / months;
  const r = annualRate / 100 / 12;
  const f = Math.pow(1 + r, months);
  return principal * (r * f) / (f - 1);
}

function showError(boxId, msg) {
  const box = document.getElementById(boxId);
  if (!box) return;
  box.textContent = msg;
  box.classList.add('show');
  box.style.display = 'block';
}

function clearError(boxId) {
  const box = document.getElementById(boxId);
  if (!box) return;
  box.textContent = '';
  box.style.display = 'none';
}

// Live tool search filter on index page
document.addEventListener('DOMContentLoaded', function () {
  const search = document.getElementById('toolSearch');
  if (!search) return;
  search.addEventListener('input', function () {
    const q = search.value.trim().toLowerCase();
    const cards = document.querySelectorAll('.tool-card');
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = (q === '' || text.includes(q)) ? '' : 'none';
    });
    // Hide empty section headings
    document.querySelectorAll('.section-heading').forEach(heading => {
      const grid = heading.nextElementSibling;
      if (!grid || !grid.classList.contains('tool-grid')) return;
      const visible = Array.from(grid.querySelectorAll('.tool-card')).some(c => c.style.display !== 'none');
      heading.style.display = visible ? '' : 'none';
      grid.style.display = visible ? '' : 'none';
    });
  });
});
