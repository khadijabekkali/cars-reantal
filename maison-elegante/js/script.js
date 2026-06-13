// ===== TRANSLATIONS =====
const translations = {
  en: {
    'nav.home':'Home','nav.about':'About','nav.menu':'Menu','nav.reservations':'Reservations',
    'nav.gallery':'Gallery','nav.contact':'Contact','nav.reserve':'Reserve','nav.chef':'Chef',
    'hero.tag':'Fine Dining & Artisan Coffee','hero.subtitle':'Where every moment becomes a memory',
    'hero.cta1':'Reserve a Table','hero.cta2':'Explore Menu','hero.scroll':'SCROLL',
    'about.tag':'Our Story','about.title':'A Legacy of Taste & Elegance','about.badge':'Est. 2018',
    'about.text1':'Born from a passion for exceptional food and warm hospitality, Maison Élégante has been a sanctuary for those who seek more than just a meal — a complete sensory experience.',
    'about.text2':"Our chef, trained in Paris and Marrakech, blends French culinary finesse with the bold warmth of Moroccan tradition, creating dishes that tell a story with every bite.",
    'about.stat1':'Years of Excellence','about.stat2':'Signature Dishes','about.stat3':'% Satisfaction',
    'menu.tag':'Curated Selection','menu.title':'Our Menu','menu.all':'All','menu.breakfast':'Breakfast',
    'menu.coffee':'Coffee','menu.mains':'Main Courses','menu.desserts':'Desserts','menu.drinks':'Drinks',
    'specials.tag':'Limited Time','specials.title':'Special Offers',
    'specials.badge1':'Morning Deal','specials.title1':'Breakfast for Two',
    'specials.badge2':'Coffee Hour','specials.title2':'Premium Coffee Bundle',
    'specials.badge3':'Weekend','specials.title3':"Chef's Tasting Menu",
    'reservation.tag':'Book Your Experience','reservation.title':'Reserve a Table',
    'reservation.name':'Full Name','reservation.phone':'Phone','reservation.email':'Email',
    'reservation.guests':'Guests','reservation.date':'Date','reservation.time':'Time',
    'reservation.submit':'Confirm Reservation',
    'reservation.success.title':'Reservation Confirmed!',
    'reservation.success.text':'We look forward to welcoming you. A confirmation has been sent to your email.',
    'gallery.tag':'Visual Journey','gallery.title':'Our Gallery',
    'testimonials.tag':'Guest Voices','testimonials.title':'What Our Guests Say',
    'contact.tag':'Find Us','contact.title':'Get In Touch','contact.address':'Address',
    'contact.phone':'Phone','contact.email':'Email','contact.hours':'Opening Hours',
    'contact.mon_fri':'Mon – Fri','contact.sat':'Saturday','contact.sun':'Sunday',
    'contact.name':'Name','contact.message':'Message','contact.send':'Send Message',
    'footer.desc':'A sanctuary of flavor, elegance, and warmth. Where every visit is an experience to cherish.',
    'footer.links':'Quick Links','footer.services':'Services','footer.newsletter':'Newsletter',
    'footer.newsletter_text':'Subscribe for exclusive offers and new menu updates.',
    'footer.dine_in':'Dine In','footer.takeaway':'Takeaway','footer.catering':'Catering','footer.events':'Private Events',
    'reservation.note':'Special Requests','reservation.capacity':'Capacity','reservation.capacity_val':'Up to 80 guests',
    'reservation.private':'Private Dining','reservation.private_val':'Available on request',
    'chef.tag':'Meet The Chef','chef.title':'Chef Karim El Fassi',
    'chef.quote':'"Cooking is not merely sustenance — it is memory, identity, and the most intimate form of love one can offer a stranger."',
    'chef.name':'Karim El Fassi','chef.role':'Executive Chef & Co-Founder',
    'chef.award1':'Michelin Recognized · 2022','chef.award2':'Le Cordon Bleu, Paris','chef.award3':'Best Chef Morocco · 2023',
    'chef.timeline1':'Graduated with distinction from Le Cordon Bleu, Paris.',
    'chef.timeline2':'Head Chef at La Maison Arabe, Marrakech — two consecutive best-restaurant awards.',
    'chef.timeline3':'Founded Maison Élégante in Fès, blending heritage with haute cuisine.',
    'cart.title':'YOUR ORDER','cart.empty':'Your cart is empty.','cart.total':'Total','cart.checkout':'CHECKOUT',
    'search.label':'Search our menu','search.placeholder':'Cappuccino, Croissant...'
  },
  fr: {
    'nav.home':'Accueil','nav.about':'À Propos','nav.menu':'Menu','nav.reservations':'Réservations',
    'nav.gallery':'Galerie','nav.contact':'Contact','nav.reserve':'Réserver','nav.chef':'Chef',
    'hero.tag':'Gastronomie & Café Artisanal','hero.subtitle':'Où chaque moment devient un souvenir',
    'hero.cta1':'Réserver une Table','hero.cta2':'Explorer le Menu','hero.scroll':'DÉFILER',
    'about.tag':'Notre Histoire','about.title':'Un Héritage de Goût & d\'Élégance','about.badge':'Fondé en 2018',
    'about.text1':'Né d\'une passion pour la gastronomie exceptionnelle et l\'hospitalité chaleureuse, Maison Élégante est un havre pour ceux qui cherchent plus qu\'un repas.',
    'about.text2':'Notre chef, formé à Paris et Marrakech, mêle la finesse culinaire française à la chaleur audacieuse de la tradition marocaine.',
    'about.stat1':'Années d\'Excellence','about.stat2':'Plats Signature','about.stat3':'% Satisfaction',
    'menu.tag':'Sélection Curatée','menu.title':'Notre Menu','menu.all':'Tout','menu.breakfast':'Petit-déjeuner',
    'menu.coffee':'Café','menu.mains':'Plats Principaux','menu.desserts':'Desserts','menu.drinks':'Boissons',
    'specials.tag':'Durée Limitée','specials.title':'Offres Spéciales',
    'specials.badge1':'Offre Matin','specials.title1':'Petit-déj pour Deux',
    'specials.badge2':'Heure Café','specials.title2':'Pack Café Premium',
    'specials.badge3':'Week-end','specials.title3':'Menu Dégustation du Chef',
    'reservation.tag':'Réservez Votre Expérience','reservation.title':'Réserver une Table',
    'reservation.name':'Nom Complet','reservation.phone':'Téléphone','reservation.email':'Email',
    'reservation.guests':'Couverts','reservation.date':'Date','reservation.time':'Heure',
    'reservation.submit':'Confirmer la Réservation',
    'reservation.success.title':'Réservation Confirmée!',
    'reservation.success.text':'Nous nous réjouissons de vous accueillir. Une confirmation a été envoyée à votre email.',
    'gallery.tag':'Voyage Visuel','gallery.title':'Notre Galerie',
    'testimonials.tag':'Voix de Nos Clients','testimonials.title':'Ce Que Disent Nos Clients',
    'contact.tag':'Nous Trouver','contact.title':'Contactez-Nous','contact.address':'Adresse',
    'contact.phone':'Téléphone','contact.email':'Email','contact.hours':'Horaires',
    'contact.mon_fri':'Lun – Ven','contact.sat':'Samedi','contact.sun':'Dimanche',
    'contact.name':'Nom','contact.message':'Message','contact.send':'Envoyer',
    'footer.desc':'Un sanctuaire de saveurs, d\'élégance et de chaleur. Chaque visite est une expérience précieuse.',
    'footer.links':'Liens Rapides','footer.services':'Services','footer.newsletter':'Newsletter',
    'footer.newsletter_text':'Abonnez-vous pour des offres exclusives et des mises à jour du menu.',
    'footer.dine_in':'Sur Place','footer.takeaway':'À Emporter','footer.catering':'Traiteur','footer.events':'Événements Privés',
    'cart.title':'VOTRE COMMANDE','cart.empty':'Votre panier est vide.','cart.total':'Total','cart.checkout':'COMMANDER',
    'search.label':'Rechercher dans notre menu','search.placeholder':'Cappuccino, Croissant...',
    'reservation.note':'Demandes Spéciales','reservation.capacity':'Capacité','reservation.capacity_val':'Jusqu\'à 80 couverts',
    'reservation.private':'Salle Privée','reservation.private_val':'Disponible sur demande',
    'chef.tag':'Rencontrez le Chef','chef.title':'Chef Karim El Fassi',
    'chef.quote':'"Cuisiner n\'est pas seulement nourrir — c\'est la mémoire, l\'identité et la forme d\'amour la plus intime.",',
    'chef.name':'Karim El Fassi','chef.role':'Chef Exécutif & Co-Fondateur',
    'chef.award1':'Reconnu Michelin · 2022','chef.award2':'Le Cordon Bleu, Paris','chef.award3':'Meilleur Chef Maroc · 2023',
    'chef.timeline1':'Diplômé avec distinction du Cordon Bleu de Paris.',
    'chef.timeline2':'Chef de cuisine à La Maison Arabe, Marrakech — deux récompenses consécutives.',
    'chef.timeline3':'Fondé Maison Élégante à Fès, alliant patrimoine et haute cuisine.'
  },
  ar: {
    'nav.home':'الرئيسية','nav.about':'من نحن','nav.menu':'القائمة','nav.reservations':'الحجوزات',
    'nav.gallery':'معرض الصور','nav.contact':'تواصل معنا','nav.reserve':'احجز','nav.chef':'الشيف',
    'hero.tag':'مطعم راقٍ وقهوة حرفية','hero.subtitle':'حيث تتحول كل لحظة إلى ذكرى خالدة',
    'hero.cta1':'احجز طاولة','hero.cta2':'استكشف القائمة','hero.scroll':'مرر',
    'about.tag':'قصتنا','about.title':'إرث من الذوق والأناقة','about.badge':'تأسس 2018',
    'about.text1':'وُلد من شغف بالطعام الاستثنائي والضيافة الدافئة، يُعدّ Maison Élégante ملاذاً لمن يبحثون عن أكثر من مجرد وجبة.',
    'about.text2':'طاهينا المدرَّب في باريس ومراكش يمزج بين الرقي الطهي الفرنسي ودفء التقاليد المغربية.',
    'about.stat1':'سنوات من التميز','about.stat2':'طبق مميز','about.stat3':'% رضا العملاء',
    'menu.tag':'تشكيلة مختارة','menu.title':'قائمتنا','menu.all':'الكل','menu.breakfast':'الإفطار',
    'menu.coffee':'القهوة','menu.mains':'الأطباق الرئيسية','menu.desserts':'الحلويات','menu.drinks':'المشروبات',
    'specials.tag':'لفترة محدودة','specials.title':'العروض الخاصة',
    'specials.badge1':'عرض الصباح','specials.title1':'إفطار لشخصين',
    'specials.badge2':'ساعة القهوة','specials.title2':'باقة القهوة الفاخرة',
    'specials.badge3':'نهاية الأسبوع','specials.title3':'قائمة التذوق من الشيف',
    'reservation.tag':'احجز تجربتك','reservation.title':'احجز طاولة',
    'reservation.name':'الاسم الكامل','reservation.phone':'الهاتف','reservation.email':'البريد الإلكتروني',
    'reservation.guests':'عدد الأشخاص','reservation.date':'التاريخ','reservation.time':'الوقت',
    'reservation.submit':'تأكيد الحجز',
    'reservation.success.title':'تم تأكيد الحجز!',
    'reservation.success.text':'يسعدنا استقبالك. تم إرسال تأكيد إلى بريدك الإلكتروني.',
    'gallery.tag':'رحلة بصرية','gallery.title':'معرض صورنا',
    'testimonials.tag':'أصوات ضيوفنا','testimonials.title':'ما يقوله عملاؤنا',
    'contact.tag':'ابحث عنا','contact.title':'تواصل معنا','contact.address':'العنوان',
    'contact.phone':'الهاتف','contact.email':'البريد الإلكتروني','contact.hours':'ساعات العمل',
    'contact.mon_fri':'الاثنين – الجمعة','contact.sat':'السبت','contact.sun':'الأحد',
    'contact.name':'الاسم','contact.message':'الرسالة','contact.send':'إرسال',
    'footer.desc':'ملاذ من النكهات والأناقة والدفء. حيث كل زيارة تجربة تستحق التذكر.',
    'footer.links':'روابط سريعة','footer.services':'خدماتنا','footer.newsletter':'النشرة البريدية',
    'footer.newsletter_text':'اشترك للحصول على عروض حصرية وتحديثات القائمة.',
    'footer.dine_in':'تناول الطعام هنا','footer.takeaway':'طلب خارجي','footer.catering':'تقديم طعام','footer.events':'مناسبات خاصة',
    'cart.title':'طلبك','cart.empty':'سلة التسوق فارغة.','cart.total':'الإجمالي','cart.checkout':'إتمام الطلب',
    'search.label':'ابحث في قائمتنا','search.placeholder':'كابتشينو، كرواسان...',
    'reservation.note':'طلبات خاصة','reservation.capacity':'الطاقة الاستيعابية','reservation.capacity_val':'حتى 80 ضيفاً',
    'reservation.private':'طعام خاص','reservation.private_val':'متاح بناءً على الطلب',
    'chef.tag':'تعرف على الشيف','chef.title':'الشيف كريم الفاسي',
    'chef.quote':'"الطهي ليس مجرد غذاء — إنه ذاكرة وهوية وأرقى أشكال الحب.',
    'chef.name':'كريم الفاسي','chef.role':'الشيف التنفيذي والمؤسس المشارك',
    'chef.award1':'معترف به من ميشلان · 2022','chef.award2':'لو كوردون بلو، باريس','chef.award3':'أفضل شيف في المغرب · 2023',
    'chef.timeline1':'تخرج بامتياز من لو كوردون بلو بباريس.',
    'chef.timeline2':'رئيس طهاة في لا ميزون العربية بمراكش — جائزتان للمطعم الأفضل.',
    'chef.timeline3':'أسس Maison Élégante في فاس، جامعاً بين التراث والمطبخ الراقي.'
  }
};

let currentLang = 'en';
let cart = [];
let cartOpen = false;

function setLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    // hero title keeps inner HTML
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

// ===== MENU DATA =====
const menuItems = [
  {id:1,cat:'breakfast',name:'Croissant au Beurre',desc:'Flaky butter croissant with house-made jam and clotted cream.',price:8,img:'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=400&q=80',badge:false},
  {id:2,cat:'breakfast',name:'Shakshuka Royale',desc:'Poached eggs in spiced tomato sauce with artisan bread.',price:14,img:'https://images.unsplash.com/photo-1613919113640-25732ec5e61f?w=400&q=80',badge:true},
  {id:3,cat:'coffee',name:'Signature Espresso',desc:'Single-origin Ethiopian beans, rich crema, notes of dark chocolate.',price:5,img:'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80',badge:false},
  {id:4,cat:'coffee',name:'Rose Latte',desc:'Velvety steamed milk with house-made rose syrup and espresso.',price:7,img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',badge:true},
  {id:5,cat:'mains',name:'Lamb Tagine',desc:'Slow-braised Moroccan lamb with preserved lemon and olives.',price:32,img:'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80',badge:false},
  {id:6,cat:'mains',name:'Sea Bass Provençal',desc:'Pan-seared sea bass with ratatouille and saffron velouté.',price:38,img:'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80',badge:false},
  {id:7,cat:'desserts',name:'Crème Brûlée',desc:'Classic vanilla bean custard with golden caramelized crust.',price:12,img:'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80',badge:false},
  {id:8,cat:'desserts',name:'Pastilla au Lait',desc:'Traditional Moroccan milk pastry with almonds and cinnamon.',price:11,img:'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80',badge:true},
  {id:9,cat:'drinks',name:'Moroccan Mint Tea',desc:'Fresh spearmint and Chinese gunpowder green tea, ceremonially poured.',price:6,img:'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80',badge:false},
  {id:10,cat:'drinks',name:'Elderflower Lemonade',desc:'House-made elderflower cordial with fresh lemon and sparkling water.',price:8,img:'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80',badge:false},
];

function renderMenu(filter = 'all') {
  const grid = document.getElementById('menu-grid');
  const items = filter === 'all' ? menuItems : menuItems.filter(i => i.cat === filter);
  grid.innerHTML = items.map(item => `
    <div class="col-lg-4 col-md-6" data-aos="fade-up">
      <div class="menu-card">
        ${item.badge ? '<span class="badge-new">NEW</span>' : ''}
        <div style="overflow:hidden">
          <img class="menu-card-img" src="${item.img}" alt="${item.name}" loading="lazy">
        </div>
        <div class="menu-card-body">
          <span class="menu-card-category">${item.cat.charAt(0).toUpperCase()+item.cat.slice(1)}</span>
          <div class="menu-card-title">${item.name}</div>
          <div class="menu-card-desc">${item.desc}</div>
          <div class="menu-card-footer">
            <span class="menu-price">$${item.price}</span>
            <button class="btn-add-cart" onclick="addToCart(${item.id})">+ Add</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// Menu filters
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    renderMenu(this.dataset.filter);
  });
});

// ===== CART =====
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({...item, qty:1}); }
  updateCart();
  showToast(item.name);
  if (!cartOpen) toggleCart();
}

function changeQty(id, delta) {
  const existing = cart.find(i => i.id === id);
  if (!existing) return;
  existing.qty += delta;
  if (existing.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function showToast(name) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = `${name} added`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function updateCart() {
  const count = cart.reduce((a, i) => a + i.qty, 0);
  const total = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const badge = document.getElementById('cart-count');
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
  document.getElementById('cart-total').textContent = '$' + total.toFixed(2);
  const list = document.getElementById('cart-items-list');
  if (cart.length === 0) {
    const t = translations[currentLang];
    list.innerHTML = `<p style="text-align:center;color:var(--text-muted);font-size:0.85rem;margin-top:30px">${t['cart.empty'] || 'Your cart is empty.'}</p>`;
  } else {
    list.innerHTML = cart.map(i => `
      <div class="cart-item">
        <img class="cart-item-img" src="${i.img}" alt="${i.name}">
        <div style="flex:1">
          <div class="cart-item-name">${i.name}</div>
          <div class="cart-item-price">$${(i.price * i.qty).toFixed(2)}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${i.id},-1)">−</button>
            <span class="qty-display">${i.qty}</span>
            <button class="qty-btn" onclick="changeQty(${i.id},1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${i.id})"><i class="fas fa-times"></i></button>
      </div>
    `).join('');
  }
}

function toggleCart() {
  cartOpen = !cartOpen;
  document.getElementById('cart-sidebar').classList.toggle('open', cartOpen);
  document.getElementById('cart-overlay').classList.toggle('open', cartOpen);
}

// ===== NAVBAR =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 80);
  document.getElementById('back-top').classList.toggle('show', window.scrollY > 400);
  // scroll progress
  const prog = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('scroll-progress').style.width = prog + '%';
  // active nav
  const sections = ['home','about','chef','menu','specials','reservation','gallery','testimonials','contact'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 140) current = id;
  });
  document.querySelectorAll('.nav-link-custom').forEach(a => {
    a.classList.toggle('active-nav', a.getAttribute('href') === '#' + current);
  });
});

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  const mm = document.getElementById('mobile-menu');
  const ov = document.getElementById('menu-overlay');
  const hb = document.getElementById('hamburger');
  const isOpen = mm.classList.toggle('open');
  ov.classList.toggle('open', isOpen);
  hb.classList.toggle('active', isOpen);
  hb.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
  document.getElementById('menu-overlay').classList.remove('open');
  const hb = document.getElementById('hamburger');
  hb.classList.remove('active');
  hb.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// ===== SEARCH =====
function openSearch() {
  document.getElementById('search-modal').classList.add('open');
  setTimeout(() => document.querySelector('.search-input').focus(), 100);
}
function closeSearch() { document.getElementById('search-modal').classList.remove('open'); }
document.getElementById('search-modal').addEventListener('click', function(e) {
  if (e.target === this) closeSearch();
});

// ===== LIGHTBOX =====
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== RESERVATION =====
function submitReservation(e) {
  e.preventDefault();
  document.getElementById('success-popup').classList.add('open');
  e.target.reset();
}
function closePopup() { document.getElementById('success-popup').classList.remove('open'); }

// ===== SCROLL TO =====
function scrollTo(selector) { document.querySelector(selector).scrollIntoView({behavior:'smooth'}); }

// ===== BACK TO TOP =====
document.getElementById('back-top').addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

// ===== DARK MODE =====
let isDark = true;
document.getElementById('darkmode-btn').addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('light-mode', !isDark);
  document.getElementById('darkmode-btn').innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, 25);
  });
}

// ===== CURSOR =====
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animCursor() {
    rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
  document.querySelectorAll('a,button,.menu-card,.gallery-item,.special-card').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '56px'; ring.style.height = '56px'; ring.style.borderColor = 'rgba(212,175,55,0.7)'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '32px'; ring.style.height = '32px'; ring.style.borderColor = 'rgba(212,175,55,0.45)'; });
  });
}

// ===== GSAP ANIMATIONS =====
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Chef parallax bg
  const chefBg = document.getElementById('chef-bg');
  if (chefBg) {
    gsap.to(chefBg, {
      yPercent: 25, ease: 'none',
      scrollTrigger: { trigger: '#chef', start: 'top bottom', end: 'bottom top', scrub: true }
    });
  }

  // About img parallax
  gsap.to('.about-img-wrapper img', {
    yPercent: -8, ease: 'none',
    scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // Staggered menu cards
  ScrollTrigger.create({
    trigger: '#menu',
    start: 'top 80%',
    onEnter: () => {
      gsap.from('#menu-grid .col-lg-4', {
        y: 50, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power2.out', clearProps: 'all'
      });
    }
  });

  // Special cards
  gsap.from('.special-card', {
    y: 60, opacity: 0, stagger: 0.15, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { trigger: '#specials', start: 'top 75%' }
  });

  // Section titles letter reveal
  document.querySelectorAll('.section-title').forEach(title => {
    gsap.from(title, {
      y: 30, opacity: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: title, start: 'top 85%' }
    });
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Hide loader
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 2000);

  // AOS
  AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic', offset: 60 });

  // Render menu
  renderMenu();

  // Swiper with nav buttons
  const swiper = new Swiper('.testimonialSwiper', {
    slidesPerView: 1, spaceBetween: 24, loop: true,
    autoplay: { delay: 4500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
  });
  const prevBtn = document.getElementById('swiper-prev');
  const nextBtn = document.getElementById('swiper-next');
  if (prevBtn) prevBtn.addEventListener('click', () => swiper.slidePrev());
  if (nextBtn) nextBtn.addEventListener('click', () => swiper.slideNext());

  // Counter on scroll
  const aboutSection = document.getElementById('about');
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animateCounters(); obs.disconnect(); }
  }, { threshold: 0.3 });
  obs.observe(aboutSection);

  // ESC key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeSearch(); closeLightbox(); closePopup(); }
  });

  // Cursor
  initCursor();

  // GSAP
  initGSAP();
});
