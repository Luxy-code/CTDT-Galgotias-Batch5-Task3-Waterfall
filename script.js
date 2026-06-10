// ── Intersection Observer for scroll animations ──
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => el.classList.add('visible'), parseInt(delay));
    }
  });
}, { threshold: 0.12 });

// Product cards
document.querySelectorAll('.product-card').forEach(el => io.observe(el));

// Waterfall phases (stagger them)
document.querySelectorAll('.phase').forEach((el, i) => {
  el.dataset.delay = i * 150;
  io.observe(el);
});

// Gantt bars
const ganttObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.gantt-bar');
      bars.forEach((bar, i) => {
        setTimeout(() => bar.classList.add('visible'), i * 180);
      });
      ganttObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const gantt = document.querySelector('.gantt-wrapper');
if (gantt) ganttObs.observe(gantt);

// ── Active nav highlight on scroll ──
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 200;
  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav a[href="#${sec.id}"]`);
      if (active) active.classList.add('active');
    }
  });
});

// ── Phase hover: highlight connected arrows ──
document.querySelectorAll('.phase').forEach(phase => {
  phase.addEventListener('mouseenter', () => {
    const arrow = phase.querySelector('.phase-flow-arrow');
    if (arrow) {
      arrow.style.color = '#a855f7';
      arrow.style.opacity = '1';
    }
  });
  phase.addEventListener('mouseleave', () => {
    const arrow = phase.querySelector('.phase-flow-arrow');
    if (arrow) {
      arrow.style.color = '';
      arrow.style.opacity = '';
    }
  });
});

// ── Parallax orbs ──
window.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  const orbs = document.querySelectorAll('.orb');
  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 15;
    orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

// ── Typed counter animation for phase numbers ──
const phaseInners = document.querySelectorAll('.phase-inner');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.setProperty('--reveal', '1');
    }
  });
}, { threshold: 0.3 });
phaseInners.forEach(el => counterObs.observe(el));

console.log('%c🎓 EduNest Waterfall Model', 'font-size:18px;font-weight:bold;color:#a855f7;');
console.log('%cTask #03 · CTDT Galgotias · Batch 5', 'font-size:12px;color:#06b6d4;');
