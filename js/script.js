// ===== Typed headline effect =====
const titles = [
  'Strategic Technology Leader',
  'Business Systems Analysis Director',
  'Certified Scrum Product Owner',
  'Software & Systems Engineering Leader',
];
const typedEl = document.getElementById('typedTitle');
let tIdx = 0, cIdx = 0, deleting = false;

function typeLoop() {
  const current = titles[tIdx];
  typedEl.textContent = current.slice(0, cIdx);
  if (!deleting) {
    if (cIdx < current.length) { cIdx++; setTimeout(typeLoop, 70); }
    else { deleting = true; setTimeout(typeLoop, 1800); }
  } else {
    if (cIdx > 0) { cIdx--; setTimeout(typeLoop, 35); }
    else { deleting = false; tIdx = (tIdx + 1) % titles.length; setTimeout(typeLoop, 400); }
  }
}
typeLoop();

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ===== Scroll reveal =====
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.card, .skill-card, .cert-card, .stat, .contact-card, .project-card, .highlight-card').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// ===== Animated stat counters =====
const statObserver = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + '+';
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    statObserver.unobserve(el);
  }),
  { threshold: 0.5 }
);
document.querySelectorAll('.stat__number').forEach(el => statObserver.observe(el));

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();