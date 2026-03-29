// ── PROGRESS BAR ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('progressBar').style.width = '1.67%';
  }, 400);
});

// ── AMOUNT SELECTION ──
let selectedAmount = null;

function selectAmount(amount) {
  selectedAmount = amount;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById('customWrap').style.display = 'none';
  updateKaspiBtn(amount);
}

function selectCustom() {
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');
  const wrap = document.getElementById('customWrap');
  wrap.style.display = 'block';
  document.getElementById('customInput').focus();
  updateKaspiBtn(null);
}

function updateCustom(val) {
  selectedAmount = val ? parseInt(val) : null;
  updateKaspiBtn(selectedAmount);
}

// ── KASPI BUTTON ──
function updateKaspiBtn(amount) {
  const btn = document.getElementById('kaspiBtn');
  const txt = document.getElementById('kaspiBtnText');
  const phone = '87014329445';

  if (amount && amount > 0) {
    btn.href = `https://kaspi.kz/transfers/send/?phone=${phone}&amount=${amount}`;
    txt.textContent = `Перевести ${amount.toLocaleString('ru')} ₸ через Kaspi`;
  } else {
    btn.href = `https://kaspi.kz/transfers/send/?phone=${phone}`;
    txt.textContent = 'Перевести через Kaspi';
  }
}

// ── COPY TO CLIPBOARD ──
function copyText(text, msg) {
  navigator.clipboard.writeText(text)
    .then(() => showToast(msg))
    .catch(() => {
      // Fallback для старых браузеров
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      showToast(msg);
    });
}

// ── TOAST NOTIFICATION ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = '✓ ' + msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ── SHARE ──
function shareStory() {
  if (navigator.share) {
    navigator.share({
      title: 'Помогите Жансель сделать первый шаг',
      text: 'Жансель 14 лет. Каждый шаг даётся ей с болью. Нужна операция в США — 30 млн тенге. Kaspi: 4400 4302 9252 7204',
      url: window.location.href
    });
  } else {
    copyText(window.location.href, 'Ссылка скопирована!');
  }
}
