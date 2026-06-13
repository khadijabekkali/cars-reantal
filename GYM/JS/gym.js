// ───── NAVBAR SCROLL ─────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('back-top').classList.toggle('show', window.scrollY > 400);
});

// ───── MOBILE MENU ─────
const hamburger = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
document.getElementById('mobile-close').addEventListener('click', closeMobileMenu);
mobileMenu.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeMobileMenu));
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('active');
  document.body.style.overflow = '';
}

// ───── MODAL ─────
function openModal() {
  document.getElementById('trial-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('trial-modal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('trial-modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
function submitTrial() {
  alert('🎉 Welcome to Forged! Check your email — we\'ll schedule your free trial within the hour.');
  closeModal();
}

// ───── COUNTERS ─────
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString();
    if (current >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    }
  }, 16);
}
let countersRun = false;
function checkCounters() {
  if (countersRun) return;
  const statsSection = document.querySelector('.counter-section');
  if (!statsSection) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    countersRun = true;
    document.querySelectorAll('.counter').forEach(animateCounter);
  }
}
window.addEventListener('scroll', checkCounters);
checkCounters();

// ───── SCROLL REVEAL ─────
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// ───── PROGRESS BARS ─────
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const fills = e.target.querySelectorAll('.progress-fill');
      fills.forEach(f => {
        setTimeout(() => { f.style.width = f.dataset.width + '%'; }, 300);
      });
      progressObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('#about').forEach(s => progressObserver.observe(s));

// ───── TESTIMONIAL SLIDER ─────
let currentSlide = 0;
const totalSlides = 3;
const track = document.getElementById('testimonial-track');
const dots = document.querySelectorAll('.slider-dot');

function goToSlide(n) {
  currentSlide = (n + totalSlides) % totalSlides;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((d, i) => {
    d.style.width = i === currentSlide ? '24px' : '8px';
    d.style.background = i === currentSlide ? 'var(--orange)' : 'rgba(255,255,255,0.2)';
  });
}
document.getElementById('next-btn').addEventListener('click', () => goToSlide(currentSlide + 1));
document.getElementById('prev-btn').addEventListener('click', () => goToSlide(currentSlide - 1));
dots.forEach((d, i) => d.addEventListener('click', () => goToSlide(i)));
setInterval(() => goToSlide(currentSlide + 1), 5000);

// ───── SCHEDULE ─────
const scheduleData = {
  mon: [
    { time:'6:00 AM', name:'Power Lifting', trainer:'Marcus Reid', spots:'3 left', full:false, color:'#FF5500' },
    { time:'8:00 AM', name:'Morning HIIT', trainer:'Aisha Cole', spots:'Available', full:false, color:'#FF5500' },
    { time:'10:00 AM', name:'Yoga Flow', trainer:'Priya Nair', spots:'5 left', full:false, color:'#FF5500' },
    { time:'12:00 PM', name:'Boxing Fundamentals', trainer:'Leo Santos', spots:'FULL', full:true, color:'#555' },
    { time:'5:00 PM', name:'Strength & Conditioning', trainer:'Marcus Reid', spots:'Available', full:false, color:'#FF5500' },
    { time:'7:00 PM', name:'Evening HIIT', trainer:'Aisha Cole', spots:'2 left', full:false, color:'#FF5500' },
  ],
  tue: [
    { time:'7:00 AM', name:'Pilates Core', trainer:'Priya Nair', spots:'Available', full:false },
    { time:'9:00 AM', name:'Cycling Sprint', trainer:'Aisha Cole', spots:'4 left', full:false },
    { time:'11:00 AM', name:'MMA Basics', trainer:'Leo Santos', spots:'FULL', full:true },
    { time:'6:00 PM', name:'Olympic Lifting', trainer:'Marcus Reid', spots:'Available', full:false },
    { time:'8:00 PM', name:'Night Yoga', trainer:'Priya Nair', spots:'8 left', full:false },
  ],
  wed: [
    { time:'6:00 AM', name:'Barbell Club', trainer:'Marcus Reid', spots:'1 left', full:false },
    { time:'8:00 AM', name:'Cardio Blast', trainer:'Aisha Cole', spots:'Available', full:false },
    { time:'10:00 AM', name:'Meditation & Stretch', trainer:'Priya Nair', spots:'Available', full:false },
    { time:'5:30 PM', name:'Boxing Bootcamp', trainer:'Leo Santos', spots:'3 left', full:false },
    { time:'7:30 PM', name:'Advanced HIIT', trainer:'Aisha Cole', spots:'FULL', full:true },
  ],
  thu: [
    { time:'7:00 AM', name:'Functional Fitness', trainer:'Marcus Reid', spots:'Available', full:false },
    { time:'9:00 AM', name:'Barre Class', trainer:'Priya Nair', spots:'6 left', full:false },
    { time:'12:00 PM', name:'Lunch Burn (30 min)', trainer:'Aisha Cole', spots:'Available', full:false },
    { time:'6:00 PM', name:'Kickboxing', trainer:'Leo Santos', spots:'2 left', full:false },
    { time:'8:00 PM', name:'Restorative Yoga', trainer:'Priya Nair', spots:'Available', full:false },
  ],
  fri: [
    { time:'6:00 AM', name:'Friday Strength', trainer:'Marcus Reid', spots:'Available', full:false },
    { time:'8:00 AM', name:'HIIT & Core', trainer:'Aisha Cole', spots:'3 left', full:false },
    { time:'10:00 AM', name:'Zumba Fusion', trainer:'Aisha Cole', spots:'Available', full:false },
    { time:'5:00 PM', name:'End-Week HIIT', trainer:'Aisha Cole', spots:'FULL', full:true },
    { time:'7:00 PM', name:'Flow & Release Yoga', trainer:'Priya Nair', spots:'Available', full:false },
  ],
  sat: [
    { time:'8:00 AM', name:'Weekend Warriors HIIT', trainer:'Aisha Cole', spots:'4 left', full:false },
    { time:'10:00 AM', name:'Partner Boxing', trainer:'Leo Santos', spots:'Available', full:false },
    { time:'12:00 PM', name:'Strength Circuit', trainer:'Marcus Reid', spots:'Available', full:false },
    { time:'2:00 PM', name:'Aerial Yoga', trainer:'Priya Nair', spots:'1 left', full:false },
  ],
  sun: [
    { time:'9:00 AM', name:'Sunday Reset Yoga', trainer:'Priya Nair', spots:'Available', full:false },
    { time:'11:00 AM', name:'Brunch Burn', trainer:'Aisha Cole', spots:'Available', full:false },
    { time:'1:00 PM', name:'Open Lifting', trainer:'Marcus Reid', spots:'Available', full:false },
  ]
};

function renderSchedule(day) {
  const data = scheduleData[day];
  const container = document.getElementById('schedule-content');
  container.innerHTML = data.map(c => `
    <div class="class-row">
      <div class="class-time">${c.time}</div>
      <div>
        <div class="class-name">${c.name}</div>
        <div class="class-trainer"><i class="bi bi-person me-1"></i>${c.trainer}</div>
      </div>
      <div class="class-spots" style="background:${c.full ? 'rgba(100,100,100,0.15)' : 'rgba(255,85,0,0.1)'};color:${c.full ? 'var(--mist)' : 'var(--orange)'};border:1px solid ${c.full ? 'rgba(100,100,100,0.2)' : 'rgba(255,85,0,0.3)'};">
        ${c.spots}
      </div>
    </div>
  `).join('');
}

document.querySelectorAll('.schedule-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.schedule-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderSchedule(tab.dataset.day);
  });
});
renderSchedule('mon');

// ───── FAQ ─────
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ───── CONTACT FORM ─────
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const msg = document.getElementById('message');

  name.classList.remove('error'); email.classList.remove('error'); msg.classList.remove('error');
  document.getElementById('name-err').style.display = 'none';
  document.getElementById('email-err').style.display = 'none';
  document.getElementById('message-err').style.display = 'none';

  if (!name.value.trim()) { name.classList.add('error'); document.getElementById('name-err').style.display='block'; valid=false; }
  if (!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { email.classList.add('error'); document.getElementById('email-err').style.display='block'; valid=false; }
  if (!msg.value.trim()) { msg.classList.add('error'); document.getElementById('message-err').style.display='block'; valid=false; }

  if (valid) {
    document.getElementById('form-success').style.display = 'block';
    this.reset();
    setTimeout(() => { document.getElementById('form-success').style.display='none'; }, 5000);
  }
});

// ───── INITIAL REVEALS ─────
setTimeout(() => {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) el.classList.add('visible');
  });
}, 100);
