// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobile-menu');
hamburgerBtn.addEventListener('click', () => {
  hamburgerBtn.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
// Close menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburgerBtn.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ===== FLEET FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const carItems = document.querySelectorAll('.car-item');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    carItems.forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.style.display = show ? '' : 'none';
    });
  });
});

// ===== DYNAMIC RENTAL PRICE CALCULATION =====
const categoryRates = { economy: 45, sedan: 85, suv: 120, luxury: 189, sports: 250 };
function calcRentalPrice() {
  const pickup = document.getElementById('pickup-date').value;
  const ret = document.getElementById('return-date').value;
  const cat = document.getElementById('rent-category').value;
  const est = document.getElementById('price-estimate');
  if (!pickup || !ret || !cat) { est.classList.remove('show'); return; }
  const p = new Date(pickup), r = new Date(ret);
  const days = Math.ceil((r - p) / 86400000);
  if (days <= 0) { est.classList.remove('show'); return; }
  const rate = categoryRates[cat] || 0;
  const total = days * rate;
  document.getElementById('estimate-text').textContent = `$${total.toLocaleString()}`;
  document.getElementById('estimate-days').textContent = `${days} day${days > 1 ? 's' : ''} × $${rate}/day`;
  est.classList.add('show');
}
['pickup-date', 'return-date', 'rent-category'].forEach(id => {
  document.getElementById(id)?.addEventListener('change', calcRentalPrice);
});

// Set date min to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('pickup-date').min = today;
document.getElementById('return-date').min = today;

// ===== RENTAL FORM VALIDATION =====
document.getElementById('rental-form').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;
  const fields = [
    { id: 'pickup-date', errId: 'pickup-date-err' },
    { id: 'return-date', errId: 'return-date-err' },
    { id: 'rent-category', errId: 'rent-category-err' },
    { id: 'rent-location', errId: 'rent-location-err' }
  ];
  fields.forEach(({ id, errId }) => {
    const el = document.getElementById(id);
    const err = document.getElementById(errId);
    if (!el.value) {
      el.classList.add('input-error');
      err.classList.add('show');
      valid = false;
    } else {
      el.classList.remove('input-error');
      el.classList.add('input-success');
      err.classList.remove('show');
    }
  });
  if (valid) {
    showToast('Availability checked! We\'ll contact you shortly.');
    this.reset();
    document.getElementById('price-estimate').classList.remove('show');
    document.querySelectorAll('.input-success').forEach(el => el.classList.remove('input-success'));
  }
});

// ===== CONTACT FORM VALIDATION =====
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;
  const name = document.getElementById('contact-name');
  const email = document.getElementById('contact-email');
  const phone = document.getElementById('contact-phone');
  const msg = document.getElementById('contact-message');
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneReg = /^[\d\s\+\-\(\)]{7,}$/;

  [[name, 'name-err', v => v.length >= 2],
   [email, 'email-err', v => emailReg.test(v)],
   [phone, 'phone-err', v => phoneReg.test(v)],
   [msg, 'msg-err', v => v.length >= 10]].forEach(([el, errId, test]) => {
    const err = document.getElementById(errId);
    if (!test(el.value.trim())) {
      el.classList.add('input-error'); el.classList.remove('input-success');
      err.classList.add('show'); valid = false;
    } else {
      el.classList.remove('input-error'); el.classList.add('input-success');
      err.classList.remove('show');
    }
  });
  if (valid) {
    showToast('Message sent! We\'ll reply within 24 hours.');
    this.reset();
    document.querySelectorAll('.input-success').forEach(el => el.classList.remove('input-success'));
  }
});

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4000);
}

// ===== TESTIMONIAL CAROUSEL =====
let currentSlide = 0;
const totalSlides = 4;
const track = document.getElementById('testimonial-track');
const dots = document.querySelectorAll('.dot');

function goToSlide(n) {
  currentSlide = n;
  track.style.transform = `translateX(-${n * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === n));
}

// Auto-play
let autoPlay = setInterval(() => {
  goToSlide((currentSlide + 1) % totalSlides);
}, 5000);

// Pause on hover
track.parentElement.addEventListener('mouseenter', () => clearInterval(autoPlay));
track.parentElement.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
});

// Touch swipe
let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
track.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) goToSlide(diff > 0 ? (currentSlide + 1) % totalSlides : (currentSlide - 1 + totalSlides) % totalSlides);
});

// ===== RENT MODAL =====
let currentCarRate = 0;
function openRentModal(name, rate) {
  document.getElementById('modal-car-name').textContent = name;
  currentCarRate = rate;
  document.getElementById('modal-pickup').min = today;
  document.getElementById('modal-return').min = today;
  document.getElementById('modal-estimate').style.display = 'none';
  const modal = new bootstrap.Modal(document.getElementById('rentModal'));
  modal.show();
}
['modal-pickup', 'modal-return'].forEach(id => {
  document.getElementById(id)?.addEventListener('change', () => {
    const p = new Date(document.getElementById('modal-pickup').value);
    const r = new Date(document.getElementById('modal-return').value);
    const days = Math.ceil((r - p) / 86400000);
    const est = document.getElementById('modal-estimate');
    if (days > 0) {
      document.getElementById('modal-est-text').textContent = `$${(days * currentCarRate).toLocaleString()} (${days} day${days > 1 ? 's' : ''})`;
      est.style.display = 'block';
    } else {
      est.style.display = 'none';
    }
  });
});

function confirmBooking() {
  bootstrap.Modal.getInstance(document.getElementById('rentModal')).hide();
  setTimeout(() => showToast('Booking confirmed! Check your email for details.'), 400);
}

// ===== DETAILS MODAL =====
function openDetailsModal(name, year, miles, price, desc) {
  document.getElementById('details-modal-title').textContent = name;
  document.getElementById('det-year').textContent = year;
  document.getElementById('det-miles').textContent = miles;
  document.getElementById('det-price').textContent = price;
  document.getElementById('det-desc').textContent = desc;
  new bootstrap.Modal(document.getElementById('detailsModal')).show();
}
