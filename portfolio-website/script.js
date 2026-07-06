// Small interactions: theme toggle, year, form handler
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function setYear(){
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;
}
setYear();

// theme toggle: toggles a simple light class on <html>
themeToggle.addEventListener('click', ()=>{
  document.documentElement.classList.toggle('light');
  themeToggle.textContent = document.documentElement.classList.contains('light') ? '🌞' : '🌙';
});

// basic contact form handler (no backend)
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const fd = new FormData(form);
  const email = fd.get('email');
  const message = fd.get('message');
  if(!email || !message) return alert('Please fill the form.');
  alert('Thanks — message simulated as sent!');
  form.reset();
});

// smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const target = a.getAttribute('href');
    if(target === '#') return;
    e.preventDefault();
    const el = document.querySelector(target);
    if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
  })
});
