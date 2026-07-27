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
  {
    id: 'milk',
    name: 'Fresh Whole Milk',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff"/><stop offset="100%" stop-color="#e8f5e9"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><rect x="45" y="25" width="110" height="155" rx="8" fill="#fff" stroke="#2d8a4e" stroke-width="2.5"/><rect x="55" y="40" width="90" height="50" rx="5" fill="#2d8a4e"/><text x="100" y="62" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="76" text-anchor="middle" fill="#a4f0b8" font-size="14" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="110" text-anchor="middle" fill="#333" font-size="12" font-weight="bold" font-family="Arial">Fresh Whole</text><text x="100" y="128" text-anchor="middle" fill="#333" font-size="12" font-weight="bold" font-family="Arial">Milk</text><text x="100" y="150" text-anchor="middle" fill="#666" font-size="9" font-family="Arial">3.5% Fat • 1L</text><rect x="70" y="160" width="60" height="3" rx="1.5" fill="#2d8a4e"/></svg>'),
    category: 'milk',
    description: 'Pure, pasteurized whole milk from local Kosovo farms. Rich, creamy taste — nothing added, nothing removed.',
    nutrition: ['Calcium 300mg', 'Protein 8g', 'Vitamin D 3mcg', 'Fat 3.5%'],
    featured: true
  },
  {
    id: 'chocolate-milk',
    name: 'Chocolate Milk',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5e6d3"/><stop offset="100%" stop-color="#e8d5b7"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><rect x="45" y="25" width="110" height="155" rx="8" fill="#5D4037" stroke="#3E2723" stroke-width="2.5"/><rect x="55" y="40" width="90" height="50" rx="5" fill="#2d8a4e"/><text x="100" y="62" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="76" text-anchor="middle" fill="#a4f0b8" font-size="14" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="110" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold" font-family="Arial">Chocolate</text><text x="100" y="126" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold" font-family="Arial">Milk</text><text x="100" y="150" text-anchor="middle" fill="#d7ccc8" font-size="8" font-family="Arial">Real Cocoa • 1L</text></svg>'),
    category: 'milk',
    description: 'Delicious chocolate milk made with real cocoa and fresh Vita milk. A favorite for kids and adults alike.',
    nutrition: ['Calcium 280mg', 'Protein 8g', 'Iron 0.5mg', 'Vitamin D 3mcg'],
    featured: true
  },
  {
    id: 'yogurt',
    name: 'Natural Yogurt',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef9ef"/><stop offset="100%" stop-color="#fdf0d5"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><path d="M55,35 L55,170 Q55,180 65,180 L135,180 Q145,180 145,170 L145,35 Z" fill="#fff" stroke="#2d8a4e" stroke-width="2.5"/><rect x="60" y="45" width="80" height="40" rx="5" fill="#2d8a4e"/><text x="100" y="62" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="76" text-anchor="middle" fill="#a4f0b8" font-size="13" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="110" text-anchor="middle" fill="#333" font-size="11" font-weight="bold" font-family="Arial">Natural</text><text x="100" y="126" text-anchor="middle" fill="#333" font-size="11" font-weight="bold" font-family="Arial">Yogurt</text><circle cx="75" cy="150" r="8" fill="#2d8a4e" opacity="0.3"/><circle cx="100" cy="155" r="8" fill="#2d8a4e" opacity="0.3"/><circle cx="125" cy="148" r="8" fill="#2d8a4e" opacity="0.3"/><text x="100" y="170" text-anchor="middle" fill="#666" font-size="8" font-family="Arial">Probiotic • 500g</text></svg>'),
    category: 'cultured',
    description: 'Creamy Bulgarian-style yogurt with live active cultures. Perfect for breakfast, cooking, or a healthy snack.',
    nutrition: ['Calcium 250mg', 'Protein 10g', 'Probiotics', 'Live Cultures'],
    featured: true
  },
  {
    id: 'greek-yogurt',
    name: 'Greek Yogurt',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e3f0ff"/><stop offset="100%" stop-color="#d0e8ff"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><path d="M55,35 L55,170 Q55,180 65,180 L135,180 Q145,180 145,170 L145,35 Z" fill="#e8f5e9" stroke="#1e5fbb" stroke-width="2.5"/><rect x="60" y="45" width="80" height="40" rx="5" fill="#1e5fbb"/><text x="100" y="62" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="76" text-anchor="middle" fill="#b3d4ff" font-size="13" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="110" text-anchor="middle" fill="#333" font-size="11" font-weight="bold" font-family="Arial">Greek</text><text x="100" y="126" text-anchor="middle" fill="#333" font-size="11" font-weight="bold" font-family="Arial">Yogurt</text><rect x="70" y="142" width="60" height="18" rx="9" fill="#1e5fbb" opacity="0.2"/><text x="100" y="155" text-anchor="middle" fill="#1e5fbb" font-size="9" font-weight="bold" font-family="Arial">2x Protein</text><text x="100" y="172" text-anchor="middle" fill="#666" font-size="8" font-family="Arial">Strained • 400g</text></svg>'),
    category: 'cultured',
    description: 'Thick, strained Greek yogurt with double the protein. Rich, tangy, and incredibly versatile.',
    nutrition: ['Calcium 200mg', 'Protein 17g', 'Probiotics', 'Low Fat'],
    featured: false
  },
  {
    id: 'white-cheese',
    name: 'White Cheese',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff9e6"/><stop offset="100%" stop-color="#fff3cc"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><rect x="40" y="40" width="120" height="120" rx="12" fill="#fafafa" stroke="#f9a825" stroke-width="2"/><rect x="50" y="48" width="100" height="35" rx="4" fill="#2d8a4e"/><text x="100" y="62" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="76" text-anchor="middle" fill="#a4f0b8" font-size="12" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="110" text-anchor="middle" fill="#333" font-size="12" font-weight="bold" font-family="Arial">White</text><text x="100" y="126" text-anchor="middle" fill="#333" font-size="12" font-weight="bold" font-family="Arial">Cheese</text><circle cx="75" cy="145" r="6" fill="#ddd"/><circle cx="100" cy="148" r="6" fill="#ddd"/><circle cx="125" cy="143" r="6" fill="#ddd"/><circle cx="90" cy="158" r="5" fill="#ddd"/><circle cx="110" cy="156" r="5" fill="#ddd"/></svg>'),
    category: 'cheese',
    description: 'Traditional Kosovo white cheese — brined, crumbly, and full of flavor. Perfect for salads, pastries, and meze.',
    nutrition: ['Calcium 400mg', 'Protein 14g', 'Vitamin B12', 'Zinc'],
    featured: true
  },
  {
    id: 'aged-cheese',
    name: 'Aged Kaçkavall',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff8e1"/><stop offset="100%" stop-color="#ffecb3"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><ellipse cx="100" cy="130" rx="55" ry="40" fill="#f9a825" stroke="#e65100" stroke-width="2"/><rect x="50" y="45" width="100" height="35" rx="4" fill="#2d8a4e"/><text x="100" y="59" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="73" text-anchor="middle" fill="#a4f0b8" font-size="12" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="108" text-anchor="middle" fill="#333" font-size="12" font-weight="bold" font-family="Arial">Kaçkavall</text><text x="100" y="150" text-anchor="middle" fill="#4e342e" font-size="9" font-weight="bold" font-family="Arial">Aged 6 Months</text></svg>'),
    category: 'cheese',
    description: 'Semi-hard aged yellow cheese with a distinctive nutty flavor. Great for sandwiches and melting.',
    nutrition: ['Calcium 350mg', 'Protein 25g', 'Vitamin A', 'Phosphorus'],
    featured: false
  },
  {
    id: 'butter',
    name: 'Farm Butter',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><rect x="45" y="30" width="110" height="140" rx="10" fill="#fdd835" stroke="#f9a825" stroke-width="2"/><rect x="52" y="38" width="96" height="30" rx="3" fill="#2d8a4e"/><text x="100" y="52" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="63" text-anchor="middle" fill="#a4f0b8" font-size="11" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="100" text-anchor="middle" fill="#5D4037" font-size="13" font-weight="bold" font-family="Arial">Farm</text><text x="100" y="118" text-anchor="middle" fill="#5D4037" font-size="13" font-weight="bold" font-family="Arial">Butter</text><path d="M65,140 Q100,155 135,140" fill="none" stroke="#e65100" stroke-width="1.5" stroke-dasharray="4,3"/><text x="100" y="160" text-anchor="middle" fill="#8D6E63" font-size="8" font-family="Arial">82% Fat • 250g</text></svg>'),
    category: 'butter',
    description: 'Pure butter churned from fresh Vita cream. Rich, golden, and perfect for baking and cooking.',
    nutrition: ['Vitamin A 700IU', 'Vitamin D', 'Fat 82%', 'No Additives'],
    featured: false
  },
  {
    id: 'cream',
    name: 'Fresh Cream',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fefce8"/><stop offset="100%" stop-color="#fef9c3"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><rect x="55" y="25" width="90" height="155" rx="8" fill="#fff9c4" stroke="#f9a825" stroke-width="2"/><rect x="62" y="35" width="76" height="38" rx="4" fill="#2d8a4e"/><text x="100" y="50" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="63" text-anchor="middle" fill="#a4f0b8" font-size="11" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="105" text-anchor="middle" fill="#5D4037" font-size="12" font-weight="bold" font-family="Arial">Fresh</text><text x="100" y="122" text-anchor="middle" fill="#5D4037" font-size="12" font-weight="bold" font-family="Arial">Cream</text><path d="M70,142 Q100,152 130,142" fill="none" stroke="#f9a825" stroke-width="2"/><path d="M72,150 Q100,158 128,150" fill="none" stroke="#f9a825" stroke-width="2"/><text x="100" y="172" text-anchor="middle" fill="#8D6E63" font-size="8" font-family="Arial">35% Fat • 200ml</text></svg>'),
    category: 'butter',
    description: 'Velvety smooth fresh cream for cooking, desserts, and coffee. Made from the finest Vita milk.',
    nutrition: ['Calcium 65mg', 'Fat 35%', 'Vitamin A', 'Creamy Texture'],
    featured: false
  },
  {
    id: 'fruit-yogurt',
    name: 'Fruit Yogurt',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fce4ec"/><stop offset="100%" stop-color="#f8bbd0"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><path d="M55,35 L55,170 Q55,180 65,180 L135,180 Q145,180 145,170 L145,35 Z" fill="#fff" stroke="#e91e63" stroke-width="2.5"/><rect x="60" y="45" width="80" height="40" rx="5" fill="#2d8a4e"/><text x="100" y="62" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="76" text-anchor="middle" fill="#a4f0b8" font-size="13" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="110" text-anchor="middle" fill="#333" font-size="10" font-weight="bold" font-family="Arial">Fruit</text><text x="100" y="124" text-anchor="middle" fill="#333" font-size="10" font-weight="bold" font-family="Arial">Yogurt</text><circle cx="75" cy="148" r="7" fill="#e91e63" opacity="0.3"/><circle cx="100" cy="155" r="7" fill="#e91e63" opacity="0.3"/><circle cx="125" cy="148" r="7" fill="#e91e63" opacity="0.3"/><text x="100" y="172" text-anchor="middle" fill="#666" font-size="8" font-family="Arial">Real Fruit • 450g</text></svg>'),
    category: 'cultured',
    description: 'Creamy yogurt blended with real fruit — strawberry, blueberry, and peach varieties.',
    nutrition: ['Calcium 200mg', 'Protein 8g', 'Real Fruit', 'Vitamin C'],
    featured: false
  },
  {
    id: 'skim-milk',
    name: 'Skim Milk',
    image: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e3f2fd"/><stop offset="100%" stop-color="#bbdefb"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><rect x="45" y="25" width="110" height="155" rx="8" fill="#fff" stroke="#1e5fbb" stroke-width="2.5"/><rect x="55" y="40" width="90" height="50" rx="5" fill="#1e5fbb"/><text x="100" y="62" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold" font-family="Arial">Qumshtorja</text><text x="100" y="76" text-anchor="middle" fill="#b3d4ff" font-size="14" font-weight="bold" font-family="Arial">VITA</text><text x="100" y="110" text-anchor="middle" fill="#333" font-size="12" font-weight="bold" font-family="Arial">Skim</text><text x="100" y="128" text-anchor="middle" fill="#333" font-size="12" font-weight="bold" font-family="Arial">Milk</text><text x="100" y="150" text-anchor="middle" fill="#666" font-size="9" font-family="Arial">&lt;0.5% Fat • 1L</text><rect x="70" y="160" width="60" height="3" rx="1.5" fill="#1e5fbb"/></svg>'),
    category: 'milk',
    description: 'All the nutrition of whole milk with less than 0.5% fat. Light, refreshing, and healthy.',
    nutrition: ['Calcium 300mg', 'Protein 8g', 'Fat <0.5%', 'Vitamin D'],
    featured: false
  }
];

/* ============================================================
   FEATURED PRODUCTS (Home page)
   ============================================================ */
function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;

  const featured = PRODUCTS.filter(p => p.featured);
  container.innerHTML = featured.map(p => createProductCard(p)).join('');
}

/* ============================================================
   PRODUCTS PAGE
   ============================================================ */
function renderProductsPage(filter = 'all') {
  const container = document.getElementById('productsPageGrid');
  if (!container) return;

  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  container.innerHTML = filtered.map(p => createProductCard(p)).join('');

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
      renderProductsPage(btn.dataset.filter);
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
        <img src="${product.image}" alt="${product.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;">
        ${product.featured ? '<span class="product-badge">★ Top Pick</span>' : ''}
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-nutrition">
          ${product.nutrition.map(n => `<span class="nutrition-tag">${n}</span>`).join('')}
        </div>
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
