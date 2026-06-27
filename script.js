// ── STARS ──
const starsEl = document.getElementById('stars');
for (let i = 0; i < 60; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 2.5 + 0.5;
  s.style.cssText = `
    left: ${Math.random() * 100}%;
    top:  ${Math.random() * 55}%;
    width: ${size}px;
    height: ${size}px;
    --d: ${(Math.random() * 3 + 1.5).toFixed(1)}s;
    --o: ${(Math.random() * 0.7 + 0.2).toFixed(2)};
    animation-delay: ${(Math.random() * 4).toFixed(1)}s;
  `;
  starsEl.appendChild(s);
}

// ── PETALS ──
const colors = ['#c9536e', '#ff6b35', '#ffb347', '#8b5cf6'];
for (let i = 0; i < 18; i++) {
  const p = document.createElement('div');
  p.className = 'petal';
  const size = Math.random() * 8 + 5;
  p.style.cssText = `
    left: ${Math.random() * 100}%;
    width: ${size}px;
    height: ${size * 0.7}px;
    background: ${colors[Math.floor(Math.random() * colors.length)]};
    opacity: 0;
    animation-duration: ${Math.random() * 5 + 6}s;
    animation-delay:    ${Math.random() * 8}s;
  `;
  document.body.appendChild(p);
}

// ── TRANSITIONS ──
const cardMain = document.getElementById('card-main');
const respGood = document.getElementById('resp-good');
const respSad  = document.getElementById('resp-sad');

function showResponse(type) {
  cardMain.style.display = 'none';
  if (type === 'good') {
    respGood.classList.add('active');
  } else {
    respSad.classList.add('active');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
  respGood.classList.remove('active');
  respSad.classList.remove('active');
  cardMain.style.display = 'block';
  cardMain.style.animation = 'none';
  requestAnimationFrame(() => {
    cardMain.style.animation = 'fadeUp 0.8s ease both';
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
