/**
 * Qumështorja Vita — Internationalization (i18n)
 * Languages: EN, SQ (Albanian), DE (German), FR (French)
 */
const I18N = {
  current: localStorage.getItem('vita_lang') || 'en',

  dict: {
    // === NAV ===
    nav_home:         { en:'Home',         sq:'Kryefaqja',     de:'Startseite',    fr:'Accueil' },
    nav_about:        { en:'About',        sq:'Rreth Nesh',    de:'Über uns',      fr:'À propos' },
    nav_products:     { en:'Products',     sq:'Produktet',     de:'Produkte',      fr:'Produits' },
    nav_recipes:      { en:'Recipes',      sq:'Receta',        de:'Rezepte',       fr:'Recettes' },
    nav_game:         { en:'🎮 Play Game', sq:'🎮 Luaj Lojën', de:'🎮 Spiel starten', fr:'🎮 Jouer' },
    nav_leaderboard:  { en:'Leaderboard',  sq:'Renditja',      de:'Bestenliste',   fr:'Classement' },
    nav_contact:      { en:'Contact',      sq:'Kontakti',      de:'Kontakt',       fr:'Contact' },

    // === HOME ===
    home_hero_title:       { en:'Pure Quality,<br>Fresh From Kosovo', sq:'Cilësi e Pastër,<br>E Freskët Nga Kosova', de:'Reine Qualität,<br>Frisch aus dem Kosovo', fr:'Qualité Pure,<br>Fraîcheur du Kosovo' },
    home_hero_sub:         { en:'Qumështorja Vita delivers the finest dairy products — from farm-fresh milk to creamy yogurt and artisan cheese.', sq:'Qumështorja Vita ofron produktet më të mira të qumështit — nga qumështi i freskët i fermës deri te kosi kremoz dhe djathi artizanal.', de:'Qumështorja Vita liefert die besten Milchprodukte — von frischer Bauernmilch bis zu cremigem Joghurt und handwerklich hergestelltem Käse.', fr:'Qumështorja Vita livre les meilleurs produits laitiers — du lait frais de la ferme au yaourt crémeux et au fromage artisanal.' },
    home_play_btn:         { en:'🎮 Play the Quality Challenge', sq:'🎮 Luaj Sfidën e Cilësisë', de:'🎮 Qualitäts-Challenge', fr:'🎮 Jouer au Défi Qualité' },
    home_explore_btn:      { en:'Explore Products', sq:'Eksploro Produktet', de:'Produkte entdecken', fr:'Explorer les Produits' },
    home_quality_title:    { en:'Quality You Can Trust', sq:'Cilësi Që Mund T\'i Besoni', de:'Qualität, der Sie vertrauen können', fr:'Une Qualité de Confiance' },
    home_farm:             { en:'Farm Fresh', sq:'Të Freskëta nga Ferma', de:'Frisch vom Bauernhof', fr:'Fraîcheur de la Ferme' },
    home_lab:              { en:'Lab Tested', sq:'Të Testuara në Laborator', de:'Laborgeprüft', fr:'Testé en Laboratoire' },
    home_cold:             { en:'Cold Chain', sq:'Zinxhiri i Ftohtë', de:'Kühlkette', fr:'Chaîne du Froid' },
    home_sustainable:      { en:'Sustainable', sq:'E Qëndrueshme', de:'Nachhaltig', fr:'Durable' },
    home_favorites:        { en:'Vita Favorites', sq:'Të Preferuarat Vita', de:'Vita Favoriten', fr:'Les Favoris Vita' },
    home_view_all:         { en:'View All Products →', sq:'Shiko të Gjitha Produktet →', de:'Alle Produkte anzeigen →', fr:'Voir Tous les Produits →' },
    home_testimonials:     { en:'What People Say', sq:'Çfarë Thonë Njerëzit', de:'Was die Leute sagen', fr:'Ce Que Disent les Gens' },

    // === ABOUT ===
    about_hero:            { en:'Me ty u rrita', sq:'Me ty u rrita', de:'Mit dir bin ich aufgewachsen', fr:'J\'ai grandi avec toi' },
    about_hero_sub:        { en:'+20 years — Kosovo\'s first UHT milk', sq:'+20 vite — qumështi i parë UHT në Kosovë', de:'+20 Jahre — die erste UHT-Milch des Kosovo', fr:'+20 ans — le premier lait UHT du Kosovo' },
    about_journey:         { en:'Our Journey', sq:'Udhëtimi Ynë', de:'Unsere Reise', fr:'Notre Parcours' },
    about_ftitle:          { en:'Fresh Thinking.<br>Fresh Dairy.', sq:'Mendim i Freskët.<br>Qumësht i Freskët.', de:'Frisches Denken.<br>Frische Milchprodukte.', fr:'Pensée Fraîche.<br>Produits Laitiers Frais.' },
    about_quality:         { en:'Quality', sq:'Cilësi', de:'Qualität', fr:'Qualité' },
    about_innovation:      { en:'Innovation', sq:'Inovacion', de:'Innovation', fr:'Innovation' },
    about_trust:           { en:'Trust', sq:'Besim', de:'Vertrauen', fr:'Confiance' },
    about_tech:            { en:'UHT — Ultra-High Temperature', sq:'UHT — Temperaturë Ultra e Lartë', de:'UHT — Ultrahochtemperatur', fr:'UHT — Ultra-Haute Température' },
    about_devolli:         { en:'Devolli Group', sq:'Devolli Group', de:'Devolli Group', fr:'Groupe Devolli' },

    // === PRODUCTS ===
    prod_title:            { en:'Our Products', sq:'Produktet Tona', de:'Unsere Produkte', fr:'Nos Produits' },
    prod_all:              { en:'All', sq:'Të Gjitha', de:'Alle', fr:'Tous' },
    prod_milk:             { en:'🥛 Milk', sq:'🥛 Qumësht', de:'🥛 Milch', fr:'🥛 Lait' },
    prod_yogurt:           { en:'🫙 Yogurt & Kos', sq:'🫙 Jogurt & Kos', de:'🫙 Joghurt & Kos', fr:'🫙 Yaourt & Kos' },
    prod_cheese:           { en:'🧀 Cheese', sq:'🧀 Djathë', de:'🧀 Käse', fr:'🧀 Fromage' },
    prod_cream:            { en:'🥛 Cream', sq:'🥛 Ajkë', de:'🥛 Sahne', fr:'🥛 Crème' },
    prod_add:              { en:'🛒 Add to Cart', sq:'🛒 Shto në Shportë', de:'🛒 In den Warenkorb', fr:'🛒 Ajouter au Panier' },
    prod_cta:              { en:'Want to see our quality in action?', sq:'Dëshironi të shihni cilësinë tonë në veprim?', de:'Möchten Sie unsere Qualität in Aktion sehen?', fr:'Voulez-vous voir notre qualité en action?' },
    prod_play:             { en:'🎮 Play Now', sq:'🎮 Luaj Tani', de:'🎮 Jetzt spielen', fr:'🎮 Jouer' },

    // === RECIPES ===
    rec_title:             { en:'🍽️ Recipes', sq:'🍽️ Receta', de:'🍽️ Rezepte', fr:'🍽️ Recettes' },
    rec_sub:               { en:'Discover delicious recipes made with Vita products — easy to make and full of flavor.', sq:'Zbuloni receta të shijshme të bëra me produktet Vita — të lehta për t\'u bërë dhe plot shije.', de:'Entdecken Sie köstliche Rezepte mit Vita-Produkten — einfach zuzubereiten und voller Geschmack.', fr:'Découvrez de délicieuses recettes à base de produits Vita — faciles à préparer et pleines de saveur.' },
    rec_heading:           { en:'Cook With Vita', sq:'Gatuaj Me Vita', de:'Kochen mit Vita', fr:'Cuisinez avec Vita' },
    rec_uses:              { en:'Uses:', sq:'Përdor:', de:'Verwendet:', fr:'Utilise:' },
    rec_how:               { en:'How to make:', sq:'Si të përgatitet:', de:'Zubereitung:', fr:'Comment faire:' },
    rec_show:              { en:'📖 Show instructions', sq:'📖 Shfaq udhëzimet', de:'📖 Anleitung anzeigen', fr:'📖 Voir les instructions' },

    // === CONTACT ===
    cont_title:            { en:'Contact Us', sq:'Na Kontaktoni', de:'Kontaktieren Sie uns', fr:'Contactez-Nous' },
    cont_sub:              { en:'We\'d love to hear from you — questions, feedback, or just saying hello!', sq:'Do të donim të dëgjonim nga ju — pyetje, reagime, ose thjesht një përshëndetje!', de:'Wir freuen uns von Ihnen zu hören — Fragen, Feedback oder einfach nur Hallo!', fr:'Nous aimerions avoir de vos nouvelles — questions, commentaires ou simplement bonjour!' },
    cont_send:             { en:'Send a Message', sq:'Dërgo një Mesazh', de:'Nachricht senden', fr:'Envoyer un Message' },
    cont_get:              { en:'Get in Touch', sq:'Kontaktoni', de:'Kontakt', fr:'Contact' },
    cont_phone:            { en:'Phone', sq:'Telefoni', de:'Telefon', fr:'Téléphone' },
    cont_hours:            { en:'Business Hours', sq:'Orari i Punës', de:'Geschäftszeiten', fr:'Heures d\'Ouverture' },

    // === FOOTER ===
    foot_brand:            { en:'Pure quality dairy products from the heart of Kosovo.', sq:'Produkte të pastra të qumështit nga zemra e Kosovës.', de:'Reine Qualitätsmilchprodukte aus dem Herzen des Kosovo.', fr:'Produits laitiers de pure qualité du cœur du Kosovo.' },
    foot_quick:            { en:'Quick Links', sq:'Lidhje të Shpejta', de:'Schnelllinks', fr:'Liens Rapides' },
    foot_more:             { en:'More', sq:'Më Shumë', de:'Mehr', fr:'Plus' },
    foot_copy:             { en:'© 2026 Qumështorja Vita. All rights reserved.', sq:'© 2026 Qumështorja Vita. Të gjitha të drejtat e rezervuara.', de:'© 2026 Qumështorja Vita. Alle Rechte vorbehalten.', fr:'© 2026 Qumështorja Vita. Tous droits réservés.' },

    // === CART ===
    cart_title:            { en:'🛒 Your Cart', sq:'🛒 Shporta Juaj', de:'🛒 Ihr Warenkorb', fr:'🛒 Votre Panier' },
    cart_empty:            { en:'Your cart is empty', sq:'Shporta juaj është e zbrazët', de:'Ihr Warenkorb ist leer', fr:'Votre panier est vide' },
    cart_total:            { en:'Total:', sq:'Totali:', de:'Gesamt:', fr:'Total:' },
    cart_checkout:         { en:'📦 Place Order', sq:'📦 Porosit', de:'📦 Bestellen', fr:'📦 Commander' },

    // === MISC ===
    years:                 { en:'Years of Quality', sq:'Vite Cilësie', de:'Jahre Qualität', fr:'Années de Qualité' },
    products_count:        { en:'Products', sq:'Produkte', de:'Produkte', fr:'Produits' },
    customers:             { en:'K+ Happy Customers', sq:'K+ Klientë të Kënaqur', de:'K+ Zufriedene Kunden', fr:'K+ Clients Satisfaits' },
  },

  t(key) {
    const d = this.dict[key];
    if (!d) return key;
    return d[this.current] || d.en;
  },

  translate() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const text = this.t(key);
      if (text && !el.dataset.i18nHtml) el.textContent = text;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      const text = this.t(key);
      if (text) el.innerHTML = text;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = this.t(el.dataset.i18nPlaceholder);
    });
    document.getElementById('cartBadge') && Cart.updateUI();
  },

  setLang(lang) {
    this.current = lang;
    localStorage.setItem('vita_lang', lang);
    this.translate();
    // Update toggle button flag + name
    const toggle = document.querySelector('.lang-toggle');
    if (toggle) {
      const names = { en:'EN', sq:'SQ', de:'DE', fr:'FR' };
      const svgs = {
        en: '<svg width="16" height="12" viewBox="0 0 60 30"><rect width="60" height="30" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>',
        sq: '<svg width="16" height="12" viewBox="0 0 70 50"><rect width="70" height="50" fill="#E41E20"/><path d="M35 15l-2-4h-3l2-3-1-4 3 1 3-1-1 4 2 3h-3zm0-3" fill="#000"/><path d="M28 18c0-5 4-8 7-8s7 3 7 8c0 6-3 9-7 12-4-3-7-6-7-12z" fill="#000"/><path d="M33 16c0-4 3-6 5-6s5 2 5 6c0 5-2 7-5 10-3-3-5-5-5-10z" fill="#E41E20"/></svg>',
        de: '<svg width="16" height="12" viewBox="0 0 60 30"><rect width="60" height="10" fill="#000"/><rect width="60" height="10" y="10" fill="#DD0000"/><rect width="60" height="10" y="20" fill="#FFCE00"/></svg>',
        fr: '<svg width="16" height="12" viewBox="0 0 60 30"><rect width="20" height="30" fill="#002395"/><rect width="20" height="30" x="20" fill="#fff"/><rect width="20" height="30" x="40" fill="#ED2939"/></svg>'
      };
      toggle.innerHTML = svgs[lang] + ' ' + names[lang] + ' ▾';
    }
    // Update active state on options
    document.querySelectorAll('.lang-option').forEach(b => {
      b.classList.toggle('active', b.textContent.trim().includes(names[lang]));
    });
    // Re-render recipes if on recipes page
    if (typeof renderRecipes === 'function') renderRecipes();
    if (typeof Cart !== 'undefined') Cart.renderModal();
  },

  // Insert language switcher into nav
  injectSwitcher() {
    const nav = document.querySelector('.nav-container');
    if (!nav || document.getElementById('langSwitcher')) return;
    const div = document.createElement('div');
    div.id = 'langSwitcher';
    div.className = 'lang-switcher';
    const names = { en:'EN', sq:'SQ', de:'DE', fr:'FR' };
    const flagSVG = {
      en: '<svg width="16" height="12" viewBox="0 0 60 30"><rect width="60" height="30" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>',
      sq: '<svg width="16" height="12" viewBox="0 0 70 50"><rect width="70" height="50" fill="#E41E20"/><path d="M35 15l-2-4h-3l2-3-1-4 3 1 3-1-1 4 2 3h-3zm0-3" fill="#000"/><path d="M28 18c0-5 4-8 7-8s7 3 7 8c0 6-3 9-7 12-4-3-7-6-7-12z" fill="#000"/><path d="M33 16c0-4 3-6 5-6s5 2 5 6c0 5-2 7-5 10-3-3-5-5-5-10z" fill="#E41E20"/></svg>',
      de: '<svg width="16" height="12" viewBox="0 0 60 30"><rect width="60" height="10" fill="#000"/><rect width="60" height="10" y="10" fill="#DD0000"/><rect width="60" height="10" y="20" fill="#FFCE00"/></svg>',
      fr: '<svg width="16" height="12" viewBox="0 0 60 30"><rect width="20" height="30" fill="#002395"/><rect width="20" height="30" x="20" fill="#fff"/><rect width="20" height="30" x="40" fill="#ED2939"/></svg>'
    };
    div.innerHTML = `
      <button class="lang-toggle" onclick="document.getElementById('langMenu').classList.toggle('open')">${flagSVG[this.current]} ${names[this.current]} ▾</button>
      <div class="lang-menu" id="langMenu">
        ${Object.entries(flagSVG).map(([l,f]) => `<button class="lang-option${l===this.current?' active':''}" onclick="document.getElementById('langMenu').classList.remove('open');I18N.setLang('${l}')">${f} ${names[l]}</button>`).join('')}
      </div>`;

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!document.getElementById('langSwitcher').contains(e.target)) {
        document.getElementById('langMenu').classList.remove('open');
      }
    });
    nav.appendChild(div);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  I18N.injectSwitcher();
  I18N.translate();
});
