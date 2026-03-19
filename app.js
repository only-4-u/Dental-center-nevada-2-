'use strict';

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ===== FADE-IN ON SCROLL =====
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => observer.observe(el));

// ===== REVIEWS SLIDER (mobile carousel) =====
const reviewCards = document.querySelectorAll('.review-card');
const dotsContainer = document.getElementById('revDots');
const prevBtn = document.getElementById('revPrev');
const nextBtn = document.getElementById('revNext');
let currentReview = 0;
let sliderActive = false;

function buildDots() {
  dotsContainer.innerHTML = '';
  reviewCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'rev-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Review ${i + 1}`);
    dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => goToReview(i));
    dotsContainer.appendChild(dot);
  });
}

function goToReview(index) {
  if (!sliderActive) return;
  reviewCards[currentReview].style.display = 'none';
  dotsContainer.children[currentReview].classList.remove('active');
  dotsContainer.children[currentReview].setAttribute('aria-selected', 'false');
  currentReview = (index + reviewCards.length) % reviewCards.length;
  reviewCards[currentReview].style.display = 'block';
  dotsContainer.children[currentReview].classList.add('active');
  dotsContainer.children[currentReview].setAttribute('aria-selected', 'true');
}

function initSlider() {
  const isMobile = window.innerWidth < 768;
  if (isMobile && !sliderActive) {
    sliderActive = true;
    reviewCards.forEach((card, i) => { card.style.display = i === 0 ? 'block' : 'none'; });
    buildDots();
    prevBtn.style.display = 'flex';
    nextBtn.style.display = 'flex';
  } else if (!isMobile && sliderActive) {
    sliderActive = false;
    reviewCards.forEach(card => { card.style.display = ''; });
    dotsContainer.innerHTML = '';
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
  }
}

prevBtn.addEventListener('click', () => goToReview(currentReview - 1));
nextBtn.addEventListener('click', () => goToReview(currentReview + 1));
window.addEventListener('resize', initSlider);
initSlider();

// ===== COUNTER ANIMATION =====
const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1400;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current);
        if (current >= target) clearInterval(timer);
      }, 16);
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => statsObserver.observe(el));

// ===== BOOKING FORM VALIDATION =====
const form = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');

function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input && error) {
    input.classList.add('error');
    error.textContent = message;
  }
}

function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input && error) {
    input.classList.remove('error');
    error.textContent = '';
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('fname').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  const service = document.getElementById('fservice').value;
  const date = document.getElementById('fdate').value;

  clearError('fname', 'fname-error');
  clearError('fphone', 'fphone-error');
  clearError('fservice', 'fservice-error');
  clearError('fdate', 'fdate-error');

  if (!name) { showError('fname', 'fname-error', 'Please enter your full name.'); valid = false; }
  if (!phone || !/^\+?[\d\s\-().]{7,}$/.test(phone)) { showError('fphone', 'fphone-error', 'Please enter a valid phone number.'); valid = false; }
  if (!service) { showError('fservice', 'fservice-error', 'Please select a service.'); valid = false; }
  if (!date) { showError('fdate', 'fdate-error', 'Please select a preferred date.'); valid = false; }

  if (valid) {
    form.style.opacity = '0.5';
    form.style.pointerEvents = 'none';
    setTimeout(() => {
      form.reset();
      form.style.opacity = '1';
      form.style.pointerEvents = '';
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => { formSuccess.hidden = true; }, 6000);
    }, 800);
  }
});

// Clear errors on input
['fname', 'fphone', 'fservice', 'fdate'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => { el.classList.remove('error'); });
});

// ===== NAVBAR SCROLL SHADOW =====
window.addEventListener('scroll', () => {
  document.querySelector('.navbar').style.boxShadow =
    window.scrollY > 10 ? '0 4px 30px rgba(0,0,0,0.12)' : '0 2px 20px rgba(0,0,0,0.08)';
}, { passive: true });

// ===== SET MIN DATE FOR BOOKING =====
const dateInput = document.getElementById('fdate');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}
