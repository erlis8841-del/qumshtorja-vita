/** Shared, resilient translation layer. Language preference is stored locally. */
const I18N = {
  current: ['en', 'sq', 'de', 'fr'].includes(localStorage.getItem('vita_lang')) ? localStorage.getItem('vita_lang') : 'en',
  dict: {
    nav_home: { en: 'Home', sq: 'Kryefaqja', de: 'Startseite', fr: 'Accueil' },
    nav_about: { en: 'About', sq: 'Rreth nesh', de: 'Über uns', fr: 'À propos' },
    nav_products: { en: 'Products', sq: 'Produktet', de: 'Produkte', fr: 'Produits' },
    nav_recipes: { en: 'Recipes', sq: 'Receta', de: 'Rezepte', fr: 'Recettes' },
    nav_game: { en: 'Play Game', sq: 'Luaj lojën', de: 'Spiel starten', fr: 'Jouer' },
    nav_shop: { en: 'Rewards Shop', sq: 'Dyqani i pikëve', de: 'Prämienshop', fr: 'Boutique récompenses' },
    nav_contact: { en: 'Contact', sq: 'Kontakt', de: 'Kontakt', fr: 'Contact' },
    home_hero_title: { en: 'Pure Quality,<br>Fresh From Kosovo', sq: 'Cilësi e pastër,<br>e freskët nga Kosova', de: 'Reine Qualität,<br>frisch aus Kosovo', fr: 'Qualité pure,<br>fraîche du Kosovo' },
    home_quality_title: { en: 'Quality You Can Trust', sq: 'Cilësi që mund t’i besoni', de: 'Qualität, der Sie vertrauen können', fr: 'Une qualité de confiance' },
    home_favorites: { en: 'Vita Favorites', sq: 'Të preferuarat Vita', de: 'Vita Favoriten', fr: 'Les favoris Vita' },
    home_testimonials: { en: 'What People Say', sq: 'Çfarë thonë njerëzit', de: 'Was Menschen sagen', fr: 'Ce que disent nos clients' },
    prod_title: { en: 'Our Products', sq: 'Produktet tona', de: 'Unsere Produkte', fr: 'Nos produits' },
    prod_all: { en: 'All', sq: 'Të gjitha', de: 'Alle', fr: 'Tous' },
    prod_milk: { en: 'Milk', sq: 'Qumësht', de: 'Milch', fr: 'Lait' },
    prod_yogurt: { en: 'Yogurt & Kos', sq: 'Jogurt & kos', de: 'Joghurt & Kos', fr: 'Yaourt & Kos' },
    prod_cheese: { en: 'Cheese', sq: 'Djathë', de: 'Käse', fr: 'Fromage' },
    prod_cream: { en: 'Cream', sq: 'Ajkë', de: 'Sahne', fr: 'Crème' },
    prod_add: { en: 'Add to Cart', sq: 'Shto në shportë', de: 'In den Warenkorb', fr: 'Ajouter au panier' },
    rec_title: { en: 'Recipes', sq: 'Receta', de: 'Rezepte', fr: 'Recettes' },
    rec_sub: { en: 'Discover delicious recipes made with Vita products — easy to make and full of flavor.', sq: 'Zbuloni receta të shijshme me produktet Vita — të lehta për t’u përgatitur dhe plot shije.', de: 'Entdecken Sie köstliche Rezepte mit Vita-Produkten.', fr: 'Découvrez de délicieuses recettes préparées avec les produits Vita.' },
    rec_heading: { en: 'Cook With Vita', sq: 'Gatuaj me Vita', de: 'Kochen mit Vita', fr: 'Cuisinez avec Vita' },
    cont_title: { en: 'Contact Us', sq: 'Na kontaktoni', de: 'Kontaktieren Sie uns', fr: 'Contactez-nous' },
    foot_brand: { en: 'Pure quality dairy products from the heart of Kosovo.', sq: 'Produkte të pastra të qumështit nga zemra e Kosovës.', de: 'Reine Milchprodukte aus dem Herzen Kosovos.', fr: 'Des produits laitiers de qualité au cœur du Kosovo.' },
    cart_title: { en: 'Your Cart', sq: 'Shporta juaj', de: 'Ihr Warenkorb', fr: 'Votre panier' },
    cart_empty: { en: 'Your cart is empty', sq: 'Shporta juaj është e zbrazët', de: 'Ihr Warenkorb ist leer', fr: 'Votre panier est vide' },
    cart_total: { en: 'Total:', sq: 'Totali:', de: 'Gesamt:', fr: 'Total :' },
    cart_checkout: { en: 'Place Order', sq: 'Porosit', de: 'Bestellen', fr: 'Commander' },
    shop_title: { en: 'Rewards Shop', sq: 'Dyqani i pikëve', de: 'Prämienshop', fr: 'Boutique récompenses' },
    shop_points: { en: 'Your available points', sq: 'Pikët tuaja në dispozicion', de: 'Ihre verfügbaren Punkte', fr: 'Vos points disponibles' },
    shop_redeem: { en: 'Redeem discount', sq: 'Merr zbritjen', de: 'Rabatt einlösen', fr: 'Utiliser la réduction' },
    shop_selected: { en: 'Selected', sq: 'E zgjedhur', de: 'Ausgewählt', fr: 'Sélectionnée' }
  },
  t(key) { const entry = this.dict[key]; return entry ? (entry[this.current] || entry.en) : key; },
  translate() {
    document.documentElement.lang = this.current;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = this.t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = this.t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = this.t(el.dataset.i18nPlaceholder); });
    this.translateSharedLinks();
    document.querySelectorAll('.cart-add-btn').forEach(button => { button.textContent = `🛒 ${this.t('prod_add')}`; });
    if (typeof Cart !== 'undefined') Cart.updateUI();
  },
  translateSharedLinks() {
    const links = { 'index.html': 'nav_home', 'about.html': 'nav_about', 'products.html': 'nav_products', 'recipes.html': 'nav_recipes', 'game.html': 'nav_game', 'pixel-game.html': 'nav_game', 'shop.html': 'nav_shop', 'leaderboard.html': 'nav_shop', 'contact.html': 'nav_contact' };
    document.querySelectorAll('.nav-links a[href], .footer-links a[href]').forEach(link => {
      const key = links[link.getAttribute('href')];
      if (!key || link.querySelector('svg')) return;
      const isGame = key === 'nav_game';
      link.textContent = isGame ? `🎮 ${this.t(key)}` : this.t(key);
    });
    document.querySelectorAll('.filter-btn').forEach(button => {
      const keys = { all: 'prod_all', milk: 'prod_milk', cultured: 'prod_yogurt', cheese: 'prod_cheese', cream: 'prod_cream' };
      if (keys[button.dataset.filter]) button.textContent = keys[button.dataset.filter].startsWith('prod_') ? this.t(keys[button.dataset.filter]) : button.textContent;
    });
    const pointsLabel = document.querySelector('.points-card > span');
    if (pointsLabel) pointsLabel.textContent = this.t('shop_points');
  },
  setLang(lang) {
    if (!['en', 'sq', 'de', 'fr'].includes(lang)) return;
    this.current = lang; localStorage.setItem('vita_lang', lang);
    if (typeof renderProductsPage === 'function') { const active = document.querySelector('.filter-btn.active'); renderProductsPage(active ? active.dataset.filter : 'all', typeof currentProductPage === 'number' ? currentProductPage : 1); }
    if (typeof renderRecipes === 'function') renderRecipes();
    if (typeof renderRewardsShop === 'function') renderRewardsShop();
    this.translate(); this.updateSwitcher();
  },
  updateSwitcher() { const button = document.querySelector('.lang-toggle'); if (button) button.textContent = `${this.current.toUpperCase()} ▾`; document.querySelectorAll('.lang-option').forEach(option => option.classList.toggle('active', option.dataset.lang === this.current)); },
  injectSwitcher() {
    const nav = document.querySelector('.nav-container'); if (!nav || document.getElementById('langSwitcher')) return;
    const switcher = document.createElement('div'); switcher.id = 'langSwitcher'; switcher.className = 'lang-switcher';
    switcher.innerHTML = `<button class="lang-toggle" type="button" aria-label="Choose language" aria-expanded="false">${this.current.toUpperCase()} ▾</button><div class="lang-menu" id="langMenu">${['en', 'sq', 'de', 'fr'].map(lang => `<button class="lang-option${lang === this.current ? ' active' : ''}" type="button" data-lang="${lang}">${lang.toUpperCase()}</button>`).join('')}</div>`;
    switcher.querySelector('.lang-toggle').addEventListener('click', () => { const menu = switcher.querySelector('.lang-menu'); menu.classList.toggle('open'); switcher.querySelector('.lang-toggle').setAttribute('aria-expanded', menu.classList.contains('open')); });
    switcher.querySelectorAll('.lang-option').forEach(option => option.addEventListener('click', () => { this.setLang(option.dataset.lang); switcher.querySelector('.lang-menu').classList.remove('open'); }));
    document.addEventListener('click', event => { if (!switcher.contains(event.target)) switcher.querySelector('.lang-menu').classList.remove('open'); });
    nav.appendChild(switcher);
  }
};

document.addEventListener('DOMContentLoaded', () => { I18N.injectSwitcher(); I18N.translate(); });
