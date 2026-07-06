const cursor = document.querySelector('.cursor');
const cursorText = document.querySelector('.cursor-text');
const trailContainer = document.querySelector('.trail');
const randomTexts = document.querySelector('.random-texts');
const themeToggle = document.querySelector('.theme-toggle');
const cards = document.querySelectorAll('.card');
const colors = ['#38bdf8', '#f472b6', '#34d399', '#facc15', '#a78bfa', '#fb7185'];
let colorIndex = 0;
const trailDots = [];
const trailLength = 18;
const positions = Array.from({ length: trailLength }, () => ({ x: 0, y: 0 }));

function createTrail() {
  for (let i = 0; i < trailLength; i += 1) {
    const dot = document.createElement('span');
    const color = colors[i % colors.length];
    dot.style.background = color;
    dot.style.borderColor = color;
    dot.style.opacity = `${0.65 - i * 0.03}`;
    trailContainer.appendChild(dot);
    trailDots.push(dot);
  }
}

function createRandomTextItems() {
  const source = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const count = 75;

  for (let i = 0; i < count; i += 1) {
    const item = document.createElement('span');
    const wordLength = Math.floor(Math.random() * 5) + 3;
    item.textContent = Array.from({ length: wordLength }, () => source[Math.floor(Math.random() * source.length)]).join('');
    item.style.left = `${Math.random() * 100}%`;
    item.style.top = `${Math.random() * 100}%`;
    item.style.fontSize = `${Math.random() * 0.9 + 0.35}rem`;
    item.style.opacity = `${Math.random() * 0.2 + 0.05}`;
    item.style.transform = `rotate(${Math.random() * 360}deg)`;
    randomTexts.appendChild(item);
  }
}

function updateTrail(x, y) {
  positions.unshift({ x, y });
  positions.pop();

  trailDots.forEach((dot, index) => {
    const pos = positions[index];
    dot.style.left = `${pos.x}px`;
    dot.style.top = `${pos.y}px`;
    dot.style.transform = `translate(-50%, -50%) scale(${1 - index * 0.03})`;
  });
}

function updateCursorPosition(event) {
  const x = event.clientX;
  const y = event.clientY;
  cursor.style.left = `${x}px`;
  cursor.style.top = `${y}px`;
  updateTrail(x, y);

  if (event.target && event.target.closest('.card')) {
    cursor.classList.add('invert');
  } else {
    cursor.classList.remove('invert');
  }
}

function changeCursorColor() {
  colorIndex = (colorIndex + 1) % colors.length;
  const color = colors[colorIndex];
  cursor.style.borderColor = color;
  trailDots.forEach((dot, index) => {
    const trailColor = colors[(colorIndex + index) % colors.length];
    dot.style.background = trailColor;
    dot.style.borderColor = trailColor;
  });
}

function applyTheme(isLight) {
  document.body.classList.toggle('light-theme', isLight);
  if (themeToggle) {
    themeToggle.textContent = isLight ? 'Dark' : 'Light';
  }
}

function toggleTheme() {
  const isLight = document.body.classList.toggle('light-theme');
  applyTheme(isLight);
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const isLight = savedTheme === 'light';
  applyTheme(isLight);
}

function handleCardPointerMove(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const dx = event.clientX - (rect.left + rect.width / 2);
  const dy = event.clientY - (rect.top + rect.height / 2);
  const depth = Number(card.dataset.depth) || 10;
  card.style.transform = `translateY(-10px) rotateX(${dy / depth}deg) rotateY(${dx / depth}deg) scale(1.02)`;
}

function resetCardTransform(event) {
  event.currentTarget.style.transform = '';
}

function init() {
  cursorText.setAttribute('data-text', cursorText.textContent);
  createTrail();
  createRandomTextItems();
  initTheme();
  cards.forEach((card) => {
    card.addEventListener('pointermove', handleCardPointerMove);
    card.addEventListener('pointerleave', resetCardTransform);
  });
}

document.addEventListener('mousemove', updateCursorPosition);
document.addEventListener('mousedown', () => {
  cursor.classList.add('active');
  changeCursorColor();
});
document.addEventListener('mouseup', () => {
  cursor.classList.remove('active');
});

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

init();
