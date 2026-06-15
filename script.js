const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const navMenu    = document.getElementById('navMenu');
const mobileMenu = document.getElementById('mobileMenu');

// ── Scroll: add shadow / bg ──
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// ── Hamburger toggle ──
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }
});

// ── Mobile Products accordion ──
const mobileProductsBtn = document.getElementById('mobileProductsBtn');
const mobileProductsSub = document.getElementById('mobileProducts');

mobileProductsBtn.addEventListener('click', () => {
  const isOpen = mobileProductsBtn.classList.toggle('open');
  mobileProductsSub.classList.toggle('open', isOpen);
});

// ── Active link ──
document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
  if (link.tagName === 'A') {
    link.addEventListener('click', function () {
      document.querySelectorAll('.nav-link, .mobile-link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  }
});

// ── Keyboard: close dropdown on Escape ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }
});

// ── Close mobile menu when a link is clicked ──
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});
