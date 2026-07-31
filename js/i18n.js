/** Shared, resilient translation layer. Language preference is stored locally. */
const I18N = {
  current: ['en', 'sq', 'de', 'fr'].includes(localStorage.getItem('vita_lang')) ? localStorage.getItem('vita_lang') : 'en',
  useWholePageTranslation: true,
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
    shop_selected: { en: 'Selected', sq: 'E zgjedhur', de: 'Ausgewählt', fr: 'Sélectionnée' },
    shop_choose: { en: 'Choose a discount to use on your next order.', sq: 'Zgjidhni një zbritje për porosinë tuaj të ardhshme.', de: 'Wählen Sie einen Rabatt für Ihre nächste Bestellung.', fr: 'Choisissez une réduction pour votre prochaine commande.' },
    shop_active: { en: 'discount selected — it will be used at checkout.', sq: 'zbritje e zgjedhur — do të përdoret në pagesë.', de: 'Rabatt ausgewählt — er wird beim Bezahlen angewendet.', fr: 'réduction sélectionnée — elle sera utilisée au paiement.' },
    shop_save: { en: 'Save', sq: 'Kurseni', de: 'Sparen Sie', fr: 'Économisez' },
    shop_on_product: { en: 'on this product in your cart.', sq: 'në këtë produkt në shportën tuaj.', de: 'bei diesem Produkt in Ihrem Warenkorb.', fr: 'sur ce produit dans votre panier.' },
    shop_points_suffix: { en: 'points', sq: 'pikë', de: 'Punkte', fr: 'points' },
    rec_uses: { en: 'Uses:', sq: 'Përdor:', de: 'Verwendet:', fr: 'Utilise :' },
    rec_how: { en: 'How to make:', sq: 'Si përgatitet:', de: 'Zubereitung:', fr: 'Préparation :' },
    rec_servings: { en: 'servings', sq: 'racione', de: 'Portionen', fr: 'portions' },
    product_subtitle: { en: 'Fresh, pure, and delicious dairy — made with tradition and care.', sq: 'Produkte të freskëta, të pastra dhe të shijshme — të bëra me traditë dhe kujdes.', de: 'Frische, reine und köstliche Milchprodukte — mit Tradition und Sorgfalt hergestellt.', fr: 'Des produits laitiers frais, purs et savoureux, préparés avec tradition et soin.' },
    order_now: { en: 'Order Now', sq: 'Porosit tani', de: 'Jetzt bestellen', fr: 'Commander' },
    ready_to_order: { en: 'Ready to order?', sq: 'Gati për të porositur?', de: 'Bereit zu bestellen?', fr: 'Prêt à commander ?' },
    game_instructions: { en: 'Full Game Instructions', sq: 'Udhëzimet e plota të lojës', de: 'Vollständige Spielanleitung', fr: 'Instructions complètes du jeu' },
    instructions_title: { en: 'How to Play', sq: 'Si luhet', de: 'Spielanleitung', fr: 'Comment jouer' },
    instructions_subtitle: { en: 'Learn the controls, complete the factory tasks, and earn points for product rewards.', sq: 'Mësoni komandat, kryeni detyrat e fabrikës dhe fitoni pikë për shpërblime.', de: 'Lernen Sie die Steuerung, erledigen Sie Fabrikaufgaben und sammeln Sie Punkte.', fr: 'Apprenez les commandes, terminez les tâches de l’usine et gagnez des points.' },
    instructions_start: { en: 'Start the game', sq: 'Fillo lojën', de: 'Spiel starten', fr: 'Commencer le jeu' },
    cfName: { en: 'Your Name *', sq: 'Emri juaj *', de: 'Ihr Name *', fr: 'Votre nom *' },
    cfPhone: { en: 'Phone Number *', sq: 'Numri i telefonit *', de: 'Telefonnummer *', fr: 'Numéro de téléphone *' },
    cfEmail: { en: 'Your Email *', sq: 'Emaili juaj *', de: 'Ihre E-Mail *', fr: 'Votre e-mail *' },
    cfMessage: { en: 'Your Message *', sq: 'Mesazhi juaj *', de: 'Ihre Nachricht *', fr: 'Votre message *' },
    cont_send: { en: 'Send Message', sq: 'Dërgo mesazhin', de: 'Nachricht senden', fr: 'Envoyer le message' },
    cont_get: { en: 'Get in Touch', sq: 'Kontaktoni', de: 'Kontakt aufnehmen', fr: 'Nous contacter' },
    game_start: { en: 'Start Inspection', sq: 'Fillo inspektimin', de: 'Inspektion starten', fr: 'Commencer l’inspection' },
    game_howto: { en: 'How to Play', sq: 'Si luhet', de: 'Spielanleitung', fr: 'Comment jouer' },
    game_back: { en: 'Back to Menu', sq: 'Kthehu te menuja', de: 'Zurück zum Menü', fr: 'Retour au menu' },
    game_move: { en: 'Move Around', sq: 'Lëvizni', de: 'Bewegen', fr: 'Se déplacer' },
    game_task: { en: 'Start Tasks', sq: 'Filloni detyrat', de: 'Aufgaben starten', fr: 'Tâches commencer' },
    game_complete: { en: 'Complete Challenges', sq: 'Përfundoni sfidat', de: 'Herausforderungen abschließen', fr: 'Terminer les défis' },
    game_levels: { en: 'Complete All 5 Levels', sq: 'Përfundoni të 5 nivelet', de: 'Alle 5 Level abschließen', fr: 'Terminer les 5 niveaux' }
  },
  t(key) { const entry = this.dict[key]; return entry ? (entry[this.current] || entry.en) : key; },
  translate() {
    document.documentElement.lang = this.current;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = this.t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = this.t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = this.t(el.dataset.i18nPlaceholder); });
    this.translateSharedLinks();
    this.translatePageContent();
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
  translatePageContent() {
    const setText = (selector, key) => document.querySelectorAll(selector).forEach(el => { el.textContent = this.t(key); });
    const path = window.location.pathname.split('/').pop() || 'index.html';
    setText('.cart-header h3', 'cart_title'); setText('.cart-total-row > strong:first-child', 'cart_total'); setText('.cart-footer > .btn', 'cart_checkout');
    if (path === 'products.html') {
      setText('.page-hero-content h1', 'prod_title'); setText('.page-hero-content p', 'product_subtitle');
      setText('.product-cart-rail p', 'ready_to_order');
      document.querySelectorAll('.product-cart-rail .cart-icon-btn').forEach(button => { button.innerHTML = `🛒 ${this.t('order_now')} <span id="cartBadge" style="display:none">0</span>`; });
    }
    if (path === 'instructions.html') {
      setText('.page-hero-content h1', 'instructions_title'); setText('.page-hero-content p', 'instructions_subtitle'); setText('.section-cta .btn', 'instructions_start');
    }
    if (path === 'game.html') setText('a[href="instructions.html"]', 'game_instructions');
    if (path === 'game.html') {
      setText('#startGameBtn', 'game_start'); setText('#howToPlayBtn', 'game_howto'); setText('#backToMenuBtn', 'game_back');
      const keys = ['game_move', 'game_task', 'game_complete', 'game_levels'];
      document.querySelectorAll('.howto-step strong').forEach((el, index) => { if (keys[index]) el.textContent = this.t(keys[index]); });
    }
    if (path === 'contact.html') {
      const fields = { cfName: 'Your Name *', cfPhone: 'Phone Number *', cfEmail: 'Your Email *', cfMessage: 'Your Message *' };
      Object.entries(fields).forEach(([id, english]) => { const el = document.getElementById(id); if (el) el.placeholder = this.current === 'en' ? english : this.t(id); });
      setText('#sendBtn', 'cont_send');
      document.querySelectorAll('h2').forEach(heading => { if (heading.textContent.trim() === 'Get in Touch') heading.textContent = this.t('cont_get'); });
    }
  },
  setLang(lang) {
    if (!['en', 'sq', 'de', 'fr'].includes(lang)) return;
    this.current = lang; localStorage.setItem('vita_lang', lang);
    if (this.useWholePageTranslation) { this.setWholePageLanguage(lang); return; }
    if (typeof renderProductsPage === 'function') { const active = document.querySelector('.filter-btn.active'); renderProductsPage(active ? active.dataset.filter : 'all', typeof currentProductPage === 'number' ? currentProductPage : 1); }
    if (typeof renderRecipes === 'function') renderRecipes();
    if (typeof renderRewardsShop === 'function') renderRewardsShop();
    this.translate(); this.updateSwitcher();
  },
  updateSwitcher() { const button = document.querySelector('.lang-toggle'); if (button) button.textContent = `${this.current.toUpperCase()} ▾`; document.querySelectorAll('.lang-option').forEach(option => option.classList.toggle('active', option.dataset.lang === this.current)); },
  setWholePageLanguage(lang) {
    const value = lang === 'en' ? '' : `/en/${lang}`;
    document.cookie = `googtrans=${value}; path=/; max-age=31536000; SameSite=Lax`;
    const parts = location.hostname.split('.');
    if (parts.length > 1) document.cookie = `googtrans=${value}; path=/; domain=.${parts.slice(-2).join('.')}; max-age=31536000; SameSite=Lax`;
    if (!this.applyGoogleLanguage(lang)) window.location.reload();
  },
  applyGoogleLanguage(lang) {
    const select = document.querySelector('.goog-te-combo');
    if (!select) return false;
    select.value = lang;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  },
  refreshWholePageTranslation() {
    if (!this.useWholePageTranslation || this.current === 'en') return;
    window.setTimeout(() => this.applyGoogleLanguage(this.current), 80);
  },
  enableWholePageTranslation() {
    if (!this.useWholePageTranslation || document.getElementById('google_translate_element')) return;
    const holder = document.createElement('div'); holder.id = 'google_translate_element'; holder.setAttribute('aria-hidden', 'true'); document.body.appendChild(holder);
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate) return;
      new window.google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'en,sq,de,fr', autoDisplay: false }, 'google_translate_element');
      this.refreshWholePageTranslation();
    };
    const script = document.createElement('script'); script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'; script.async = true; document.head.appendChild(script);
  },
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

document.addEventListener('DOMContentLoaded', () => {
  I18N.injectSwitcher();
  if (!I18N.useWholePageTranslation || I18N.current === 'en') I18N.translate();
  else I18N.updateSwitcher();
  I18N.enableWholePageTranslation();
});
