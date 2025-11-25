/* === BACKGROUND ANIMATION: MOVING GOLDEN LINES === */
const canvas = document.getElementById('ai-bg');
const ctx = canvas.getContext('2d');
let w, h, lines = [];

function init() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  lines = [];
  for (let i = 0; i < 40; i++) {
    lines.push({
      x: Math.random() * w,
      y: Math.random() * h,
      l: Math.random() * 100 + 50,
      xs: Math.random() * 2 - 1,
      ys: Math.random() * 2 - 1,
      color: `rgba(255,215,0,${Math.random() * 0.6 + 0.2})`
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  for (let i = 0; i < lines.length; i++) {
    let p = lines[i];
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + p.xs * p.l, p.y + p.ys * p.l);
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    p.x += p.xs;
    p.y += p.ys;
    if (p.x > w || p.x < 0 || p.y > h || p.y < 0) {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
    }
  }
  requestAnimationFrame(draw);
}

window.addEventListener('resize', init);
init();
draw();

/* === PAGE NAVIGATION CONTROL === */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

function showPage(id) {
  sections.forEach(section => {
    if (section.id === id) {
      section.style.display = 'block';
      section.classList.add('fade-in');
    } else {
      section.style.display = 'none';
      section.classList.remove('fade-in');
    }
  });
}

// Default to show home only
showPage('home');

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.getAttribute('data-page');
    showPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
