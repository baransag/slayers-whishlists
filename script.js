/* ============================================================
   SLAYERS WHISHLIST — PREMIUM JAVASCRIPT
   ============================================================ */

'use strict';

// ===== PRODUCT DATA =====
const products = [
  {
    id: 1, name: "Crystal Clear Epoxy Resin", category: "Resin Art",
    price: 1850, oldPrice: 2200, rating: 5, reviews: 142,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    desc: "Ultra-clear, self-leveling epoxy resin with zero bubbles. UV resistant formula for professional-grade resin art, jewelry making, and coatings."
  },
  {
    id: 2, name: "Premium Silicone Mold Kit", category: "Resin Art",
    price: 1350, oldPrice: null, rating: 4.8, reviews: 98,
    badge: "New",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80",
    desc: "Set of 12 premium food-grade silicone molds in various shapes. Flexible, non-stick, and perfect for resin jewelry and decorative pieces."
  },
  {
    id: 3, name: "Alcohol Ink Color Set (24pc)", category: "Resin Art",
    price: 2100, oldPrice: 2500, rating: 5, reviews: 76,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1502781252888-9143ba7f074e?w=500&q=80",
    desc: "24 vivid, concentrated alcohol inks with incredible flow characteristics. Create stunning abstract patterns, cells, and marbling effects in resin."
  },
  {
    id: 4, name: "Holographic Glitter Pack", category: "Resin Art",
    price: 850, oldPrice: null, rating: 4.9, reviews: 203,
    badge: "Trending",
    img: "https://images.unsplash.com/photo-1515688594390-b649af70d282?w=500&q=80",
    desc: "12-piece holographic glitter set in ultra-fine and chunky cuts. Creates mesmerizing light effects in resin art, nail designs, and craft projects."
  },
  {
    id: 5, name: "Glossy Gel Polish Set (18pc)", category: "Nail Art",
    price: 2400, oldPrice: 2800, rating: 5, reviews: 187,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80",
    desc: "18 stunning gel polish shades with chip-resistant formula. Lasts up to 21 days with mirror-finish shine. Includes nudes, pinks, and bold statement colors."
  },
  {
    id: 6, name: "Acrylic Nail Extensions Kit", category: "Nail Art",
    price: 1950, oldPrice: null, rating: 4.7, reviews: 124,
    badge: "New",
    img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=500&q=80",
    desc: "Professional acrylic extension kit with 500 mixed-shape tips (coffin, almond, square), acrylic powder, liquid monomer, and application tools."
  },
  {
    id: 7, name: "Matte Nail Polish Collection", category: "Nail Art",
    price: 1200, oldPrice: 1500, rating: 4.8, reviews: 95,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80",
    desc: "12 luxurious matte finish nail polishes in curated seasonal shades. Long-lasting formula with no-chip technology and a velvet-smooth finish."
  },
  {
    id: 8, name: "Nail Art Brush Set (15pc)", category: "Nail Art",
    price: 750, oldPrice: null, rating: 4.9, reviews: 167,
    badge: "Trending",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    desc: "15 professional-grade nail art brushes: detailing, fan, striping, gel, and ombre brushes. Ergonomic handles with premium synthetic bristles."
  },
  {
    id: 9, name: "Complete Artist Starter Kit", category: "Starter Kits",
    price: 3850, oldPrice: 5000, rating: 5, reviews: 231,
    badge: "Value Kit",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80",
    desc: "The ultimate beginner's bundle: epoxy resin, molds, alcohol inks, glitter, mixing tools, gloves, and a step-by-step guide by Iqra Shakeel."
  }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('sw_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('sw_wishlist') || '[]');
let currentSlide = 0;
let totalSlides = 5;
let slidesVisible = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initParticles();
  renderProducts();
  initTestimonials();
  initScrollReveal();
  initPriceRange();
  initBackToTop();
  updateBadges();
});

// ===== PAGE LOADER =====
function initLoader() {
  const loader = document.getElementById('pageLoader');
  setTimeout(() => { loader.classList.add('hidden'); }, 2000);
}

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(4px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) cur = s.id;
    });
    document.querySelectorAll('.nav-link').forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + cur || (cur === '' && a.getAttribute('href') === '#')) a.classList.add('active');
    });
  });

  // Cart + wishlist nav buttons
  document.getElementById('cartNavBtn').addEventListener('click', openCart);
  document.getElementById('wishlistNavBtn').addEventListener('click', () => showToast('♡ View your wishlist in products!'));
}

// ===== PARTICLES =====
function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = -Math.random() * 0.6 - 0.2;
      this.opacity = Math.random() * 0.7 + 0.1;
      this.color = Math.random() > 0.5 ? '249,168,212' : '147,51,234';
      this.life = 0; this.maxLife = Math.random() * 200 + 100;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      if (this.life > this.maxLife || this.y < -10) this.reset();
    }
    draw() {
      const progress = this.life / this.maxLife;
      const opacity = this.opacity * (1 - Math.pow(progress * 2 - 1, 2));
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${opacity})`;
      ctx.fill();
    }
  }

  // Sparkle particles
  class Sparkle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.angle = 0; this.speed = Math.random() * 0.02 + 0.01;
      this.opacity = 0; this.maxOpacity = Math.random() * 0.8 + 0.2;
      this.state = 'in'; this.timer = 0; this.duration = Math.random() * 60 + 30;
    }
    update() {
      this.timer++;
      if (this.state === 'in') { this.opacity += 0.04; if (this.opacity >= this.maxOpacity) this.state = 'hold'; }
      else if (this.state === 'hold') { if (this.timer > this.duration) this.state = 'out'; }
      else { this.opacity -= 0.04; if (this.opacity <= 0) this.reset(); }
      this.angle += this.speed;
    }
    draw() {
      ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = '#F9A8D4';
      const s = this.size;
      ctx.beginPath();
      ctx.moveTo(0, -s); ctx.lineTo(s*0.25, -s*0.25); ctx.lineTo(s, 0);
      ctx.lineTo(s*0.25, s*0.25); ctx.lineTo(0, s);
      ctx.lineTo(-s*0.25, s*0.25); ctx.lineTo(-s, 0);
      ctx.lineTo(-s*0.25, -s*0.25); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 60; i++) particles.push(new Particle());
  for (let i = 0; i < 20; i++) particles.push(new Sparkle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = products.map(p => createProductCard(p)).join('');
  attachProductEvents();
}

function createProductCard(p) {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 ? '½' : '');
  const inWishlist = wishlist.includes(p.id);
  return `
    <div class="product-card scroll-reveal" data-id="${p.id}">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy" />
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="product-wishlist ${inWishlist ? 'active' : ''}" data-id="${p.id}" title="Add to Wishlist">
          ${inWishlist ? '♥' : '♡'}
        </button>
        <button class="product-quick-view" data-id="${p.id}">Quick View</button>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="rating-count">(${p.reviews})</span>
        </div>
        <div class="product-footer">
          <div>
            ${p.oldPrice ? `<span class="product-price-old">PKR ${p.oldPrice.toLocaleString()}</span>` : ''}
            <span class="product-price">PKR ${p.price.toLocaleString()}</span>
          </div>
          <button class="add-to-cart-btn" data-id="${p.id}" title="Add to Cart">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

function attachProductEvents() {
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
      btn.classList.add('added');
      setTimeout(() => btn.classList.remove('added'), 400);
    });
  });

  document.querySelectorAll('.product-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleWishlist(id, btn);
    });
  });

  document.querySelectorAll('.product-quick-view').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      openQuickView(id);
    });
  });

  // Trigger scroll reveal for new items
  setTimeout(initScrollReveal, 100);
}

// ===== CART =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, qty: 1 });
  saveCart();
  updateBadges();
  renderCartItems();
  showToast(`✦ ${product.name} added to cart!`);
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateBadges(); renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateBadges(); renderCartItems(); }
}

function saveCart() { localStorage.setItem('sw_cart', JSON.stringify(cart)); }

function updateBadges() {
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const wishlistCount = wishlist.length;
  const cb = document.getElementById('cartBadge');
  const wb = document.getElementById('wishlistBadge');
  cb.textContent = cartCount; wb.textContent = wishlistCount;
  if (cartCount > 0) cb.classList.add('visible'); else cb.classList.remove('visible');
  if (wishlistCount > 0) wb.classList.add('visible'); else wb.classList.remove('visible');
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const empty = document.getElementById('cartEmpty');

  if (cart.length === 0) {
    empty.style.display = 'flex'; footer.style.display = 'none';
    container.innerHTML = '';
    container.appendChild(empty);
    return;
  }

  empty.style.display = 'none'; footer.style.display = 'block';
  let total = 0;
  const html = cart.map(item => {
    const p = products.find(p => p.id === item.id);
    if (!p) return '';
    total += p.price * item.qty;
    return `
      <div class="cart-item">
        <img src="${p.img}" alt="${p.name}" class="cart-item-img" />
        <div class="cart-item-info">
          <p class="cart-item-name">${p.name}</p>
          <p class="cart-item-price">PKR ${(p.price * item.qty).toLocaleString()}</p>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${p.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${p.id},1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${p.id})">×</button>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
  document.getElementById('cartTotal').textContent = 'PKR ' + total.toLocaleString();
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
  renderCartItems();
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);

function handleCheckout() {
  closeCart();
  showToast('✦ Redirecting to checkout...');
}

// ===== WISHLIST =====
function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(i => i !== id);
    btn.textContent = '♡'; btn.classList.remove('active');
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    btn.textContent = '♥'; btn.classList.add('active');
    const p = products.find(p => p.id === id);
    showToast(`♥ ${p.name} wishlisted!`);
  }
  localStorage.setItem('sw_wishlist', JSON.stringify(wishlist));
  updateBadges();
}

// ===== QUICK VIEW =====
function openQuickView(id) {
  const p = products.find(p => p.id === id);
  if (!p) return;
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 ? '½' : '');

  document.getElementById('qvImg').src = p.img;
  document.getElementById('qvImg').alt = p.name;
  document.getElementById('qvCat').textContent = p.category;
  document.getElementById('qvTitle').textContent = p.name;
  document.getElementById('qvStars').textContent = stars + ` (${p.reviews} reviews)`;
  document.getElementById('qvPrice').textContent = 'PKR ' + p.price.toLocaleString();
  document.getElementById('qvDesc').textContent = p.desc;

  document.getElementById('qvAddCart').onclick = () => { addToCart(id); closeQuickView(); };
  document.getElementById('qvWishlist').onclick = () => {
    const btn = document.getElementById('qvWishlist');
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(i => i !== id);
      btn.textContent = '♡ Wishlist';
      showToast('Removed from wishlist');
    } else {
      wishlist.push(id);
      btn.textContent = '♥ Wishlisted';
      showToast(`♥ ${p.name} wishlisted!`);
    }
    localStorage.setItem('sw_wishlist', JSON.stringify(wishlist));
    updateBadges();
  };

  // Set wishlist btn state
  document.getElementById('qvWishlist').textContent = wishlist.includes(id) ? '♥ Wishlisted' : '♡ Wishlist';

  document.getElementById('quickViewModal').classList.add('open');
  document.getElementById('quickViewOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  document.getElementById('quickViewModal').classList.remove('open');
  document.getElementById('quickViewOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeQuickView);
document.getElementById('quickViewOverlay').addEventListener('click', closeQuickView);

// ===== TESTIMONIALS CAROUSEL =====
function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const dotsContainer = document.getElementById('carouselDots');
  totalSlides = track.children.length;
  slidesVisible = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

  // Create dots
  dotsContainer.innerHTML = '';
  for (let i = 0; i < Math.ceil(totalSlides / slidesVisible); i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(d);
  }

  document.getElementById('prevBtn').addEventListener('click', () => {
    currentSlide = Math.max(0, currentSlide - 1);
    updateCarousel();
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    currentSlide = Math.min(Math.ceil(totalSlides / slidesVisible) - 1, currentSlide + 1);
    updateCarousel();
  });

  // Auto-play
  setInterval(() => {
    currentSlide = (currentSlide + 1) % Math.ceil(totalSlides / slidesVisible);
    updateCarousel();
  }, 4500);
}

function goToSlide(n) { currentSlide = n; updateCarousel(); }

function updateCarousel() {
  const track = document.getElementById('testimonialsTrack');
  const cardWidth = track.children[0].offsetWidth + 24;
  track.style.transform = `translateX(-${currentSlide * slidesVisible * cardWidth}px)`;
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const items = document.querySelectorAll('.scroll-reveal:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => obs.observe(el));
}

// ===== PRICE RANGE =====
function initPriceRange() {
  const slider = document.getElementById('priceRange');
  const val = document.getElementById('priceVal');
  if (!slider) return;
  slider.addEventListener('input', () => {
    val.textContent = 'PKR ' + parseInt(slider.value).toLocaleString();
  });
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===== FILTER TOGGLE (MOBILE) =====
document.getElementById('filterToggle')?.addEventListener('click', () => {
  document.getElementById('filtersSidebar').classList.toggle('open');
});

// ===== FILTER TAGS =====
document.querySelectorAll('.filter-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
    tag.classList.add('active');
  });
});

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== FORMS =====
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  if (!input.value || !input.value.includes('@')) {
    showToast('Please enter a valid email address'); return;
  }
  showToast('✦ Welcome to the Creative Circle!');
  input.value = '';
}

function handleContact(e) {
  e.preventDefault();
  showToast('✦ Message sent! Iqra will get back to you soon.');
  e.target.reset();
}

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    // Close mobile menu
    document.getElementById('navMenu').classList.remove('open');
  });
});

// ===== RESIZE HANDLER =====
window.addEventListener('resize', () => {
  slidesVisible = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  currentSlide = 0;
  initTestimonials();
});

// ===== PARALLAX =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  if (heroContent && scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.25}px)`;
    heroContent.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
  }
});

// ===== PRODUCT CARD HOVER TILT (Desktop only) =====
if (window.innerWidth > 1024) {
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.product-card').forEach(card => {
      const rect = card.getBoundingClientRect();
      if (e.clientX < rect.left - 50 || e.clientX > rect.right + 50 ||
          e.clientY < rect.top - 50 || e.clientY > rect.bottom + 50) {
        card.style.transform = '';
        return;
      }
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      card.style.transform = `translateY(-6px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg)`;
    });
  });
}

console.log('%c✦ Slayers Whishlist ✦', 'font-size:20px; font-family:Georgia; color:#F9A8D4; background:#0B0F1A; padding:8px 16px; border-radius:6px;');
console.log('%cCrafted with love by Iqra Shakeel', 'font-size:12px; color:#9333EA;');