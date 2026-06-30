/**
 * BALKISHAN PORTFOLIO – script.js
 * Vanilla JS: loader, cursor, navbar, typewriter,
 * scroll reveal, skill bars, counters, theme, form
 */

/* ────────────────────────────────────────────
   1. LOADER
──────────────────────────────────────────── */
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    // Trigger initial animations once page is ready
    revealOnScroll();
    startCounters();
  }, 1900); // matches CSS animation duration
});

/* ────────────────────────────────────────────
   2. CUSTOM CURSOR
──────────────────────────────────────────── */
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
});

// Smooth ring follow
(function animateRing() {
  ringX += (mouseX - ringX) * 0.18;
  ringY += (mouseY - ringY) * 0.18;
  cursorRing.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`;
  requestAnimationFrame(animateRing);
})();

// Grow cursor on interactive elements
document.querySelectorAll('a, button, .skill-card, .project-card, .info-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-grow'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-grow'));
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursorDot.style.opacity  = '0';
  cursorRing.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursorDot.style.opacity  = '1';
  cursorRing.style.opacity = '0.6';
});

/* ────────────────────────────────────────────
   3. SCROLL PROGRESS BAR
──────────────────────────────────────────── */
const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total    = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${(scrolled / total) * 100}%`;
}, { passive: true });

/* ────────────────────────────────────────────
   4. NAVBAR
──────────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const allLinks  = document.querySelectorAll('.nav-link');

// Sticky + scroll state
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveLink();
  toggleScrollTop();
}, { passive: true });

// Hamburger
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu on link click (mobile)
allLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// Active section highlighting
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  allLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

/* ────────────────────────────────────────────
   5. TYPEWRITER
──────────────────────────────────────────── */
const roles = [
  'Full-Stack Developer',
  'CS Student',
  'Data Analyst',
  'Problem Solver',
  'Open Source Enthusiast'
];

let roleIndex = 0, charIndex = 0, deleting = false;
const typeEl = document.getElementById('typewriter');

function type() {
  if (!typeEl) return;
  const current = roles[roleIndex];

  if (deleting) {
    typeEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 500);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  }
  setTimeout(type, deleting ? 50 : 90);
}
setTimeout(type, 2200); // start after loader

/* ────────────────────────────────────────────
   6. HERO PARTICLES
──────────────────────────────────────────── */
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = 18;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    Object.assign(p.style, {
      width:           `${size}px`,
      height:          `${size}px`,
      left:            `${Math.random() * 100}%`,
      animationDuration:`${Math.random() * 14 + 10}s`,
      animationDelay:  `${Math.random() * 10}s`,
    });
    container.appendChild(p);
  }
}
createParticles();

/* ────────────────────────────────────────────
   7. SCROLL REVEAL
──────────────────────────────────────────── */
function revealOnScroll() {
  const els = document.querySelectorAll('.reveal, .reveal-right');
  const io  = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings in a grid
        const siblings = [...entry.target.parentElement.children]
          .filter(c => c.classList.contains('reveal') || c.classList.contains('reveal-right'));
        const delay = siblings.indexOf(entry.target) * 80;
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);

        // Trigger skill bars when skills section revealed
        if (entry.target.closest('#skills')) animateSkillBars();
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  els.forEach(el => io.observe(el));
}

/* ────────────────────────────────────────────
   8. ANIMATED SKILL BARS
──────────────────────────────────────────── */
let barsAnimated = false;
function animateSkillBars() {
  if (barsAnimated) return;
  barsAnimated = true;
  document.querySelectorAll('.skill-fill').forEach(fill => {
    setTimeout(() => fill.classList.add('animated'), 150);
  });
}

/* ────────────────────────────────────────────
   9. COUNTER ANIMATION
──────────────────────────────────────────── */
function startCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = +el.dataset.target;
      const dur    = 1400;
      const step   = 16;
      const inc    = target / (dur / step);
      let cur      = 0;
      const timer  = setInterval(() => {
        cur = Math.min(cur + inc, target);
        el.textContent = Math.floor(cur);
        if (cur >= target) clearInterval(timer);
      }, step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => io.observe(c));
}

/* ────────────────────────────────────────────
   10. DARK / LIGHT THEME TOGGLE
──────────────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const htmlEl      = document.documentElement;

// Load saved preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
themeIcon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  themeIcon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
});

/* ────────────────────────────────────────────
   11. SCROLL TO TOP
──────────────────────────────────────────── */
const scrollTopBtn = document.getElementById('scrollTop');

function toggleScrollTop() {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ────────────────────────────────────────────
   12. CONTACT FORM (simulated)
──────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    const name    = contactForm.name.value.trim();
    const email   = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      shake(submitBtn);
      return;
    }

    // Simulate send
    submitBtn.querySelector('span').style.display = 'none';
    submitBtn.querySelector('.btn-loader').style.display = 'flex';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.querySelector('span').style.display  = 'flex';
      submitBtn.querySelector('.btn-loader').style.display = 'none';
      submitBtn.disabled = false;
      formSuccess.style.display = 'flex';
      contactForm.reset();
      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }, 1600);
  });
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake .4s ease';
  setTimeout(() => { el.style.animation = ''; }, 400);
}

// Inject shake keyframes
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-8px)}
    40%{transform:translateX(8px)}
    60%{transform:translateX(-5px)}
    80%{transform:translateX(5px)}
  }
`;
document.head.appendChild(shakeStyle);

/* ────────────────────────────────────────────
   13. SMOOTH SCROLL (supplemental)
──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ────────────────────────────────────────────
   14. PROJECT CARD RIPPLE
──────────────────────────────────────────── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const r   = document.createElement('span');
    const box = this.getBoundingClientRect();
    const size = Math.max(box.width, box.height);
    Object.assign(r.style, {
      position: 'absolute', borderRadius: '50%',
      width: `${size}px`, height: `${size}px`,
      left:  `${e.clientX - box.left - size/2}px`,
      top:   `${e.clientY - box.top  - size/2}px`,
      background: 'rgba(255,255,255,.25)',
      transform: 'scale(0)', animation: 'ripple .55s linear',
      pointerEvents: 'none'
    });
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  });
});

const rippleCSS = document.createElement('style');
rippleCSS.textContent = `@keyframes ripple { to { transform: scale(2.5); opacity: 0; } }`;
document.head.appendChild(rippleCSS);

console.log('%c👨‍💻 Balkishan Portfolio', 'color:#7C3AED;font-size:1.2rem;font-weight:bold');
console.log('%cBuilt with HTML, CSS & Vanilla JS', 'color:#06B6D4;font-size:.9rem');
