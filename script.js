// ---------- Date ----------
const dateEl = document.getElementById('todayDate');
dateEl.textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

// ---------- Nav switching ----------
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(i => i.classList.remove('is-active'));
    item.classList.add('is-active');
  });
});

// ---------- Status toggle ----------
const statusToggle = document.getElementById('statusToggle');
statusToggle.addEventListener('click', () => {
  const isOnline = statusToggle.dataset.status === 'online';
  statusToggle.dataset.status = isOnline ? 'away' : 'online';
  statusToggle.querySelector('.status-label').textContent = isOnline ? 'Away' : 'Online';
});

// ---------- Count-up stat animation ----------
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const prefix = el.dataset.prefix || '';
  const duration = 900;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = prefix + value.toLocaleString('en-NG');
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

document.querySelectorAll('.stat-value[data-count]').forEach(el => {
  setTimeout(() => animateCount(el), 150);
});

// ---------- Animate reply-time bars on load ----------
window.addEventListener('load', () => {
  document.querySelectorAll('.bar i').forEach(bar => {
    const w = bar.style.width;
    bar.style.width = '0';
    requestAnimationFrame(() => {
      setTimeout(() => { bar.style.width = w; }, 200);
    });
  });
});

// ---------- Search filter over order thread ----------
const searchInput = document.getElementById('searchInput');
const thread = document.getElementById('thread');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  thread.querySelectorAll('.bubble').forEach(bubble => {
    const text = bubble.textContent.toLowerCase();
    bubble.style.display = text.includes(q) ? '' : 'none';
  });
});

// ---------- Simulate new order ----------
const simulateBtn = document.getElementById('simulateBtn');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
const ordersBadge = document.getElementById('ordersBadge');

const namePool = ['Chinedu K.', 'Bimpe S.', 'Kelechi N.', 'Halima Y.', 'Segun O.', 'Nneka U.'];
const itemPool = [
  { text: '1× Ankara tote bag, ready to ship.', amount: 13000 },
  { text: 'Wants the indigo scarf in navy, confirming payment.', amount: 4500 },
  { text: '3× beaded clutch for a wedding party, deliver Friday.', amount: 24000 },
  { text: 'Gele set + matching wrapper, pickup at Yaba.', amount: 22500 },
];

let orderCounter = 1046;

simulateBtn.addEventListener('click', () => {
  const name = namePool[Math.floor(Math.random() * namePool.length)];
  const item = itemPool[Math.floor(Math.random() * itemPool.length)];
  const id = orderCounter++;
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const bubble = document.createElement('div');
  bubble.className = 'bubble is-new';
  bubble.dataset.status = 'pending';
  bubble.innerHTML = `
    <div class="bubble-top">
      <span class="bubble-name">${name}</span>
      <span class="bubble-time">${time}</span>
    </div>
    <p class="bubble-text">${item.text}</p>
    <div class="bubble-foot">
      <span class="bubble-id">#ORD-${id}</span>
      <span class="bubble-amount">₦${item.amount.toLocaleString('en-NG')}</span>
      <span class="ticks tick-sent" title="Awaiting reply">
        <svg viewBox="0 0 16 15"><path d="M11.1 3.4 5.6 8.9 3.9 7.2a.6.6 0 0 0-.8.8l2 2c.2.2.6.2.8 0l5.9-5.9a.6.6 0 0 0-.8-.8z"/></svg>
      </span>
    </div>
  `;
  thread.prepend(bubble);

  ordersBadge.textContent = parseInt(ordersBadge.textContent, 10) + 1;

  toastText.textContent = `New order from ${name} — #ORD-${id}`;
  toast.classList.add('show');
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => toast.classList.remove('show'), 3200);
});
