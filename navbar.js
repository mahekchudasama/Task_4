/* ====================================================
   FlowDesk Responsive Navbar – navbar.js
   Features: hamburger, mobile drawer, dropdown, search,
   scroll shrink, active link highlight, ESC to close
==================================================== */

'use strict';

/* --- DOM References --- */
const navbar      = document.getElementById('navbar');
const hamburger   = document.getElementById('hamburger');
const mobileDrawer  = document.getElementById('mobileDrawer');
const mobileOverlay = document.getElementById('mobileOverlay');
const searchBar   = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');

let menuOpen   = false;
let searchOpen = false;

/* ===========================
   HAMBURGER / MOBILE DRAWER
=========================== */
function toggleMenu() {
  menuOpen = !menuOpen;

  hamburger.classList.toggle('open', menuOpen);
  hamburger.setAttribute('aria-expanded', menuOpen);

  mobileDrawer.classList.toggle('open', menuOpen);
  mobileOverlay.classList.toggle('visible', menuOpen);

  // Prevent body scroll when menu is open
  document.body.style.overflow = menuOpen ? 'hidden' : '';
}

/* Close drawer on ESC */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (menuOpen) toggleMenu();
    if (searchOpen) closeSearch();
  }
});

/* ===========================
   MOBILE ACCORDION
=========================== */
function toggleAccordion(trigger) {
  const subList = trigger.nextElementSibling;
  const isOpen  = trigger.classList.contains('open');

  // Close all open accordions first
  document.querySelectorAll('.mobile-accordion-trigger.open').forEach(t => {
    t.classList.remove('open');
    t.nextElementSibling.classList.remove('open');
  });

  // Open clicked if it wasn't already open
  if (!isOpen) {
    trigger.classList.add('open');
    subList.classList.add('open');
  }
}

/* ===========================
   SEARCH BAR
=========================== */
function toggleSearch() {
  searchOpen = !searchOpen;
  searchBar.classList.toggle('open', searchOpen);

  if (searchOpen) {
    setTimeout(() => searchInput.focus(), 180);
  } else {
    searchInput.value = '';
    searchInput.blur();
  }
}

function closeSearch() {
  searchOpen = false;
  searchBar.classList.remove('open');
  searchInput.value = '';
}

/* Close search on ESC key already handled above */
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSearch();
});

/* ===========================
   SCROLL EFFECTS
=========================== */
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentY = window.scrollY;

  // Add scrolled class after scrolling 10px
  navbar.classList.toggle('scrolled', currentY > 10);

  lastScrollY = currentY;
}, { passive: true });

/* ===========================
   ACTIVE LINK HIGHLIGHT
=========================== */
const sections = document.querySelectorAll('section[id], header[id]');
const allNavLinks = document.querySelectorAll('.nav-link, .mobile-link');

function updateActiveLink() {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - (navbar.offsetHeight + 32);
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  allNavLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const isActive = href === '#' + current || href === '#' + current;
    link.classList.toggle('active', isActive);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

/* ===========================
   SMOOTH SCROLL
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
