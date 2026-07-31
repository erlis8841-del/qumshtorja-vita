/**
 * Qumshtorja Vita — Main JS
 * Product data, featured products, contact form, products page rendering
 */

document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedProducts();
  renderProductsPage();
  initContactForm();
  initProductFilters();
});

/* ============================================================
   PRODUCT DATA
   ============================================================ */
const PRODUCTS = [
  // MILK (Qumesht)
  { id: 'qumesht-05',  name: 'Qumesht 0.5%',    image: 'images/Vita_Qumesht_.0.5_1L.png', category: 'milk', price: 1.10, description: 'Low-fat fresh milk — 0.5% milk fat. Light and refreshing, all the calcium with less fat.', nutrition: ['0.5% Fat','Calcium 300mg','Protein 8g','1L'], featured: true },
  { id: 'qumesht-15',  name: 'Qumesht 1.5%',    image: 'images/Vita_Qumesht_1.5_1L.png', category: 'milk', price: 1.20, description: 'Semi-skimmed fresh milk — 1.5% milk fat. The perfect balance of taste and lightness.', nutrition: ['1.5% Fat','Calcium 290mg','Protein 8g','1L'], featured: false },
  { id: 'qumesht-32',  name: 'Qumesht 3.2%',    image: 'images/Vita_Qumesht_3.2_1L.png', category: 'milk', price: 1.30, description: 'Whole fresh milk — 3.2% milk fat. Rich, creamy, and full of natural goodness.', nutrition: ['3.2% Fat','Calcium 280mg','Protein 8g','1L'], featured: true },
  // YOGURT (Jogurt)
  { id: 'jogurt-05',   name: 'Jogurt 0.5%',     image: 'images/Vita_Jogurt_0.5_1L.png',  price: 1, category: 'cultured',description: 'Low-fat yogurt — smooth, creamy, and packed with live cultures.', nutrition: ['0.5% Fat','Protein 10g','Probiotics','1L'], featured: false },
  { id: 'jogurt-15',   name: 'Jogurt 1.5%',     image: 'images/Vita_Jogurt_1.5_1L.png',  price: 1, category: 'cultured',description: 'Semi-skimmed yogurt — the everyday favorite for breakfast and cooking.', nutrition: ['1.5% Fat','Protein 10g','Probiotics','1L'], featured: true },
  { id: 'jogurt-32',   name: 'Jogurt 3.2%',     image: 'images/Vita_Jogurt_3.2_1L.png',  price: 1, category: 'cultured',description: 'Full-fat yogurt — extra creamy with the richest taste and texture.', nutrition: ['3.2% Fat','Protein 9g','Probiotics','1L'], featured: false },
  // KOS (Thick Yogurt)
  { id: 'kos-180',     name: 'Kos 180g',        image: 'images/Vita_Kos_3.2_180gr.png',   price: 1.5, category: 'cultured',description: 'Traditional thick yogurt — 3.2% fat. Perfect for meze, cooking, and salads.', nutrition: ['3.2% Fat','Protein 12g','Probiotics','180g'], featured: false },
  { id: 'kos-400',     name: 'Kos 400g',        image: 'images/Vita_Kos_3.2_400gr.png',   price: 1.5, category: 'cultured',description: 'Family-size traditional thick yogurt. Great for baking, sauces, and sharing.', nutrition: ['3.2% Fat','Protein 12g','Probiotics','400g'], featured: true },
  { id: 'kos-800',     name: 'Kos 800g',        image: 'images/Vita_Kos_3.2_800gr.png',   price: 1.5, category: 'cultured',description: 'Large format thick yogurt for restaurants, caterers, and big families.', nutrition: ['3.2% Fat','Protein 12g','Probiotics','800g'], featured: false },
  // AYRAN
  { id: 'ayran',       name: 'Ayran 1.2%',      image: 'images/Vita_Ayran_1.2_1L.png',    price: 0.8, category: 'cultured',description: 'Traditional salty yogurt drink — refreshing, hydrating, and full of electrolytes.', nutrition: ['1.2% Fat','Protein 5g','Salt','1L'], featured: true },
  // CHEESE
  { id: 'cheese-250',  name: 'Djathë i Bardhë 250g',image: 'images/cheese-250.webp',price: 2.4, category:'cheese',description: 'Traditional Kosovo white cheese — brined, crumbly, and full of flavor. 250g pack.', nutrition: ['Calcium 400mg','Protein 14g','250g','B12'], featured: true },
  { id: 'cheese-500',  name: 'Djathë i Bardhë 500g',image: 'images/cheese-500-full.webp',price: 1.6, category:'cheese',description: 'Family-size white cheese. Perfect for salads, pastries, byrek, and meze platters.', nutrition: ['Calcium 400mg','Protein 14g','500g','Zinc'], featured: false },
  { id: 'cheese-800',  name: 'Djathë i Bardhë 800g',image: 'images/cheese-800.webp',price: 3.2, category:'cheese',description: 'Large format white cheese for restaurants and catering. Same great taste.', nutrition: ['Calcium 400mg','Protein 14g','800g','B12'], featured: false },
  // CREAM
  { id: 'cream-cook-05',name:'Ajkë Gatimi 0.5L',image: 'images/Vita_Cooking_Cream_0.5L-1.png',price: 2.5, category:'cream',description:'Cooking cream — silky smooth, perfect for sauces, soups, and creamy dishes.', nutrition: ['Fat 18%','Calcium','500ml','Versatile'], featured: false },
  { id: 'cream-cook-1', name:'Ajkë Gatimi 1L',  image: 'images/Vita_Cooking_Cream_1L-1.png',  price: 1.7, category:'cream',description:'Family-size cooking cream. Ideal for bulk cooking, catering, and holiday meals.', nutrition: ['Fat 18%','Calcium','1L','Versatile'], featured: true },
  { id: 'cream-whip',  name:'Ajkë për Ëmbëlsira 1L',image:'images/Vita_Whipping_Cream_1L-1.png',price: 3.2, category:'cream',description:'Whipping cream — whips to perfection for desserts, cakes, and pastries.', nutrition: ['Fat 35%','Calcium','1L','Whips Well'], featured: false },
  // SCHMAND (Sour Cream)
  { id: 'schmand-400', name:'Schmand 400g',     image: 'images/Vita_Schmand_18_400gr.png',  price: 1.4, category:'cream',description:'Rich sour cream — 18% fat. Perfect for dips, toppings, and Eastern European dishes.', nutrition: ['Fat 18%','Protein 3g','400g','Creamy'], featured: false },
  { id: 'schmand-800', name:'Schmand 800g',     image: 'images/Vita_Schmand_18_800gr.png',  price: 3, category:'cream',description:'Large sour cream for family meals. Great for baking and cooking in bulk.', nutrition: ['Fat 18%','Protein 3g','800g','Creamy'], featured: false }
];


/* ============================================================
   FEATURED PRODUCTS (Home page — Carousel)
   ============================================================ */
let carouselIndex = 0, carouselTimer;

function renderFeaturedProducts() {
  const track = document.getElementById('carouselTrack');
  const dots = document.getElementById('carouselDots');
  if (!track) return;

  const featured = PRODUCTS.filter(p => p.featured);
  // Clone first 3 for seamless loop
  const cards = [...featured, ...featured.slice(0, 3)];
  track.innerHTML = cards.map(p => createProductCard(p)).join('');
  dots.innerHTML = featured.map((_, i) => `<button class="carousel-dot${i===0?' active':''}" onclick="goToSlide(${i})"></button>`).join('');
  carouselIndex = 0;
  updateCarousel();
  startAutoSlide();
}

function slideCarousel(dir) {
  const track = document.getElementById('carouselTrack');
  if (!track) return;
  const total = PRODUCTS.filter(p => p.featured).length;
  carouselIndex = (carouselIndex + dir + total) % total;
  updateCarousel();
  startAutoSlide();
}

function goToSlide(i) {
  carouselIndex = i;
  updateCarousel();
  startAutoSlide();
}

function updateCarousel() {
  const track = document.getElementById('carouselTrack');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!track) return;
  const total = PRODUCTS.filter(p => p.featured).length;
  const card = track.querySelector('.product-card');
  const w = card ? card.offsetWidth + 24 : 300;

  if (carouselIndex >= total) {
    track.style.transition = 'none';
    carouselIndex = 0;
    track.style.transform = `translateX(0px)`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        track.style.transition = 'transform 0.5s ease';
        carouselIndex = 1;
        track.style.transform = `translateX(-${w}px)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === 0));
      });
    });
    return;
  }

  track.style.transform = `translateX(-${carouselIndex * w}px)`;
  const realIdx = carouselIndex % total;
  dots.forEach((d, i) => d.classList.toggle('active', i === realIdx));
}

function startAutoSlide() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => slideCarousel(1), 3500);
}

/* ============================================================
   PRODUCTS PAGE (with pagination — 2 pages, 5 per page)
   ============================================================ */
let currentProductPage = 1;
const PRODUCTS_PER_PAGE = 5;

function renderProductsPage(filter = 'all', page = 1) {
  const container = document.getElementById('productsPageGrid');
  if (!container) return;
  currentProductPage = page;

  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
  const start = (page - 1) * PRODUCTS_PER_PAGE;
  const pageItems = filtered.slice(start, start + PRODUCTS_PER_PAGE);

  container.innerHTML = pageItems.map(p => createProductCard(p)).join('');
  if (typeof I18N !== 'undefined') I18N.refreshWholePageTranslation();

  // Pagination controls — use event delegation on container
  let paginationHTML = '';
  if (totalPages > 1) {
    paginationHTML = '<div class="pagination" id="paginationControls">';
    for (let i = 1; i <= totalPages; i++) {
      paginationHTML += `<button class="page-btn ${i === page ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    paginationHTML += '</div>';
    container.innerHTML += paginationHTML;

    // Single event listener on pagination container
    document.getElementById('paginationControls').addEventListener('click', (e) => {
      if (e.target.classList.contains('page-btn')) {
        const activeFilter = document.querySelector('.filter-btn.active');
        const f = activeFilter ? activeFilter.dataset.filter : 'all';
        renderProductsPage(f, parseInt(e.target.dataset.page));
      }
    });
  }

  // Re-trigger fade-in animation
  document.querySelectorAll('.products-page-grid .product-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.05}s`;
    card.classList.add('fade-in', 'visible');
  });
}

function initProductFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProductsPage(btn.dataset.filter, 1); // reset to page 1 on filter change
    });
  });
}

/* ============================================================
   PRODUCT CARD HTML
   ============================================================ */
function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" style="width:100%;height:100%;object-fit:contain;padding:12px">
        ${product.featured ? '<span class="product-badge">★ Top Pick</span>' : ''}
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-nutrition">
          ${product.nutrition.map(n => `<span class="nutrition-tag">${n}</span>`).join('')}
        </div>
        <button class="btn btn-primary btn-sm cart-add-btn" onclick="event.stopPropagation();Cart.add({id:'${product.id}',name:'${product.name}',image:'${product.image}',price:${product.price||0}})" style="margin-top:10px;width:100%">🛒 Add to Cart</button>
      </div>
    </div>
  `;
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const success = document.getElementById('formSuccess');

    // Simple validation feedback
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (name && email && message) {
      form.classList.add('hidden');
      success.classList.remove('hidden');
    }
  });
}
