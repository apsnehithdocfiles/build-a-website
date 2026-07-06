const cursor = document.querySelector('.cursor');
const cursorText = document.querySelector('.cursor-text');
const trailContainer = document.querySelector('.trail');
const randomTexts = document.querySelector('.random-texts');
const themeToggle = document.querySelector('.theme-toggle');
const colors = ['#38bdf8', '#f472b6', '#34d399', '#facc15', '#a78bfa', '#fb7185'];
let colorIndex = 0;
const trailDots = [];
const trailLength = 150;
const positions = Array.from({ length: trailLength }, () => ({ x: 0, y: 0 }));

function createTrail() {
  for (let i = 0; i < trailLength; i += 1) {
    const dot = document.createElement('span');
    dot.style.background = colors[i % colors.length];
    dot.style.borderColor = colors[i % colors.length];
    dot.style.opacity = `${0.65 - i * 0.07}`;
    trailContainer.appendChild(dot);
    trailDots.push(dot);
  }
}

function createRandomTextItems() {
  const source = 'abcdefghijklmnopqrstuvwxy z'.replace(/ /g, '');
  const count = 70;

  for (let i = 0; i < count; i += 1) {
    const item = document.createElement('span');
    const wordLength = Math.floor(Math.random() * 6) + 3;
    let text = '';

    for (let j = 0; j < wordLength; j += 1) {
      text += source[Math.floor(Math.random() * source.length)];
    }

    item.textContent = text;
    item.style.left = `${Math.random() * 100}%`;
    item.style.top = `${Math.random() * 100}%`;
    item.style.fontSize = `${Math.random() * 0.9 + 0.45}rem`;
    item.style.opacity = `${Math.random() * 0.3 + 0.07}`;
    item.style.transform = `rotate(${Math.random() * 360}deg)`;
    randomTexts.appendChild(item);
  }
}

function updateCursorPosition(event) {
  const x = event.clientX;
  const y = event.clientY;
  cursor.style.left = `${x}px`;
  cursor.style.top = `${y}px`;

  positions.unshift({ x, y });
  positions.pop();

  trailDots.forEach((dot, index) => {
    const pos = positions[index * 1];
    dot.style.left = `${pos.x}px`;
    dot.style.top = `${pos.y}px`;
    dot.style.transform = `translate(-50%, -50%) scale(${1 - index * 0.08})`;
  });

  if (event.target && event.target !== document.documentElement && event.target !== document.body) {
    cursor.classList.add('invert');
  } else {
    cursor.classList.remove('invert');
  }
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

function init() {
  cursorText.setAttribute('data-text', cursorText.textContent);
  createTrail();
  createRandomTextItems();
  initTheme();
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
