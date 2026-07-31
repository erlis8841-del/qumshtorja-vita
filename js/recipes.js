/**
 * Qumështorja Vita — Recipes from qumeshtorjavita.com/recipes
 */
const RECIPES = [
  { name:'Caramel Flan', time:'45 mins', diff:'Easy', desc:'A smooth caramel custard dessert with a creamy texture and golden top.', servings:4, ingredients:5, image:'images/recipe-caramel-flan.webp', vita:'Vita Milk, Vita Cream',
    isq: '1. Karamelizoni sheqerin në një tigan. 2. Përzieni vezët, qumështin, ajkën dhe vaniljen. 3. Hidhni mbi karamel. 4. Piqni në banjë uji në 160°C për 45 min. 5. Ftohni 4 orë, pastaj kthejeni.',
    ide: '1. Zucker in einer Pfanne karamellisieren. 2. Eier, Milch, Sahne und Vanille verquirlen. 3. Über das Karamell gießen. 4. Im Wasserbad bei 160°C 45 Min. backen. 5. 4 Std. kühlen, dann stürzen.',
    ifr: '1. Caraméliser le sucre dans une poêle. 2. Fouetter les œufs, le lait, la crème et la vanille. 3. Verser sur le caramel. 4. Cuire au bain-marie à 160°C pendant 45 min. 5. Refroidir 4h, puis démouler.',
    instructions:'1. Caramelize sugar in a pan. 2. Whisk eggs, milk, cream, and vanilla. 3. Pour over caramel. 4. Bake in water bath at 160°C for 45 min. 5. Chill 4 hours, then invert.' },
  { name:'Rice Pudding', time:'45 mins', diff:'Easy', desc:'Traditional rice pudding made with milk, sugar, and cinnamon.', servings:4, ingredients:5, image:'images/recipe-rice-pudding.jpg', vita:'Vita Milk 3.2%', instructions:'1. Rinse rice. 2. Simmer with milk and sugar for 30 min, stirring often. 3. Add vanilla and cinnamon. 4. Serve warm or chilled.',
    isq: '1. Shpëlani orizin. 2. Zieni me qumësht dhe sheqer për 30 min, duke e trazuar shpesh. 3. Shtoni vanilje dhe kanellë. 4. Shërbejeni të ngrohtë ose të ftohtë.',
    ide: '1. Reis abspülen. 2. Mit Milch und Zucker 30 Min. köcheln, oft umrühren. 3. Vanille und Zimt hinzufügen. 4. Warm oder kalt servieren.',
    ifr: '1. Rincer le riz. 2. Laisser mijoter avec du lait et du sucre 30 min, en remuant souvent. 3. Ajouter la vanille et la cannelle. 4. Servir chaud ou froid.' },
  { name:'Blueberry Muffins', time:'45 mins', diff:'Easy', desc:'Soft and fluffy muffins bursting with fresh blueberries and milk.', servings:4, ingredients:5, image:'images/recipe-blueberry-muffins.jpg', vita:'Vita Milk, Vita Butter', instructions:'1. Mix dry ingredients. 2. Combine milk, egg, melted butter. 3. Fold together with blueberries. 4. Bake at 180°C for 20-25 min.',
    isq: '1. Përzieni përbërësit e thatë. 2. Kombinoni qumështin, vezën, gjalpin e shkrirë. 3. Palosni së bashku me boronicat. 4. Piqni në 180°C për 20-25 min.',
    ide: '1. Trockene Zutaten mischen. 2. Milch, Ei, geschmolzene Butter kombinieren. 3. Mit Blaubeeren unterheben. 4. Bei 180°C 20-25 Min. backen.',
    ifr: '1. Mélanger les ingrédients secs. 2. Combiner le lait, lœuf, le beurre fondu. 3. Incorporer les myrtilles. 4. Cuire à 180°C pendant 20-25 min.' },
  { name:'Banana Yogurt Smoothie', time:'5 mins', diff:'Easy', desc:'A healthy smoothie made with ripe bananas, yogurt, and honey.', servings:4, ingredients:5, image:'images/recipe-banana-smoothie.jpg', vita:'Vita Yogurt 1.5%', instructions:'1. Blend banana, yogurt, honey, and ice. 2. Add a splash of milk for desired consistency. 3. Serve immediately.',
    isq: '1. Përzieni bananen, jogurtin, mjaltin dhe akullin. 2. Shtoni pak qumësht për konsistencën e dëshiruar. 3. Shërbejeni menjëherë.',
    ide: '1. Banane, Joghurt, Honig und Eis mixen. 2. Etwas Milch für die gewünschte Konsistenz hinzufügen. 3. Sofort servieren.',
    ifr: '1. Mixer la banane, le yaourt, le miel et la glace. 2. Ajouter un peu de lait pour la consistance désirée. 3. Servir immédiatement.' },
  { name:'Vanilla Milkshake', time:'5 mins', diff:'Easy', desc:'A classic vanilla milkshake made with fresh milk, ice cream, and a touch of honey.', servings:4, ingredients:5, image:'images/recipe-vanilla-shake.jpg', vita:'Vita Milk 3.2%', instructions:'1. Blend ice cream, milk, and vanilla extract. 2. Drizzle honey. 3. Top with whipped cream.',
    isq: '1. Përzieni akulloren, qumështin dhe ekstraktin e vaniljes. 2. Hidhni mjaltë. 3. Sipër me pana.',
    ide: '1. Eiscreme, Milch und Vanilleextrakt mixen. 2. Honig darüber träufeln. 3. Mit Schlagsahne toppen.',
    ifr: '1. Mixer la glace, le lait et l\'extrait de vanille. 2. Verser du miel. 3. Garnir de crème fouettée.' },
  { name:'Veggie Omelette', time:'20 mins', diff:'Easy', desc:'Egg omelette packed with fresh vegetables and a hint of cheese.', servings:2, ingredients:5, image:'images/recipe-veggie-omelette.jpg', vita:'Vita White Cheese, Vita Butter', instructions:'1. Beat eggs with a splash of milk. 2. Sauté veggies in butter. 3. Pour eggs, cook until set. 4. Sprinkle cheese, fold, serve.',
    isq: '1. Rrihni vezët me pak qumësht. 2. Kaurdisni perimet në gjalpë. 3. Hidhni vezët, gatuani derisa të mpiksen. 4. Spërkatni djathë, palosni, shërbejeni.',
    ide: '1. Eier mit etwas Milch verquirlen. 2. Gemüse in Butter anbraten. 3. Eier zugießen, stocken lassen. 4. Käse darüber streuen, zusammenklappen, servieren.',
    ifr: '1. Battre les œufs avec un peu de lait. 2. Faire revenir les légumes dans du beurre. 3. Verser les œufs, cuire jusqu\'à ce qu\'ils soient pris. 4. Parsemer de fromage, plier, servir.' },
  { name:'French Toast', time:'20 mins', diff:'Easy', desc:'Slices of bread dipped in milk and egg mix, fried golden brown.', servings:2, ingredients:5, image:'images/recipe-french-toast.jpg', vita:'Vita Milk, Vita Butter', instructions:'1. Whisk eggs, milk, cinnamon, and vanilla. 2. Dip bread slices. 3. Fry in butter until golden. 4. Serve with honey or fruit.',
    isq: '1. Përzieni vezët, qumështin, kanellën dhe vaniljen. 2. Lagni fetat e bukës. 3. Skuqini në gjalpë derisa të marrin ngjyrë të artë. 4. Shërbejeni me mjaltë ose fruta.',
    ide: '1. Eier, Milch, Zimt und Vanille verquirlen. 2. Brotscheiben eintauchen. 3. In Butter goldbraun braten. 4. Mit Honig oder Obst servieren.',
    ifr: '1. Fouetter les œufs, le lait, la cannelle et la vanille. 2. Tremper les tranches de pain. 3. Frire dans du beurre jusqu\'à ce qu\'elles soient dorées. 4. Servir avec du miel ou des fruits.' },
  { name:'Scrambled Eggs', time:'20 mins', diff:'Easy', desc:'Fluffy scrambled eggs cooked in butter with a touch of milk.', servings:2, ingredients:5, image:'images/recipe-scrambled-eggs.jpg', vita:'Vita Milk, Vita Butter', instructions:'1. Whisk eggs with 2 tbsp milk. 2. Melt butter in pan over low heat. 3. Stir gently until soft and creamy. 4. Season and serve.',
    isq: '1. Rrihni vezët me 2 lugë qumësht. 2. Shkrini gjalpin në tigan në zjarr të ulët. 3. Përzieni butësisht derisa të jenë të buta dhe kremoze. 4. Rregulloni dhe shërbejeni.',
    ide: '1. Eier mit 2 EL Milch verquirlen. 2. Butter bei schwacher Hitze schmelzen. 3. Sanft rühren, bis sie weich und cremig sind. 4. Würzen und servieren.',
    ifr: '1. Battre les œufs avec 2 c. à soupe de lait. 2. Faire fondre le beurre à feu doux. 3. Remuer doucement jusqu\'à ce qu\'ils soient tendres et crémeux. 4. Assaisonner et servir.' },
  { name:'Fruit Smoothie', time:'5 mins', diff:'Easy', desc:'A refreshing blend of banana, berries, and yogurt for a morning boost.', servings:2, ingredients:5, image:'images/recipe-fruit-smoothie.jpg', vita:'Vita Yogurt, Vita Milk', instructions:'1. Blend mixed berries, banana, yogurt, and milk. 2. Add honey to taste. 3. Serve cold.',
    isq: '1. Përzieni manaferrat e përziera, bananen, jogurtin dhe qumështin. 2. Shtoni mjaltë sipas shijes. 3. Shërbejeni të ftohtë.',
    ide: '1. Gemischte Beeren, Banane, Joghurt und Milch mixen. 2. Honig nach Geschmack hinzufügen. 3. Kalt servieren.',
    ifr: '1. Mixer les baies mélangées, la banane, le yaourt et le lait. 2. Ajouter du miel au goût. 3. Servir froid.' },
  { name:'Chocolate Milkshake', time:'5 mins', diff:'Easy', desc:'A thick, creamy milkshake made with chocolate syrup, ice cream, and cold milk.', servings:4, ingredients:4, image:'images/recipe-chocolate-shake.jpg', vita:'Vita Milk 3.2%', instructions:'1. Blend ice cream, cold milk, and chocolate syrup. 2. Pour into tall glass. 3. Top with whipped cream and chocolate shavings.',
    isq: '1. Përzieni akulloren, qumështin e ftohtë dhe shurupin e çokollatës. 2. Hidhni në gotë të gjatë. 3. Sipër me pana dhe copëza çokollate.',
    ide: '1. Eiscreme, kalte Milch und Schokoladensirup mixen. 2. In ein hohes Glas gießen. 3. Mit Schlagsahne und Schokoladenraspeln toppen.',
    ifr: '1. Mixer la glace, le lait froid et le sirop de chocolat. 2. Verser dans un grand verre. 3. Garnir de crème fouettée et de copeaux de chocolat.' },
  { name:'Garlic Butter Mashed Potatoes', time:'30 mins', diff:'Easy', desc:'Creamy mashed potatoes infused with garlic and butter, made extra smooth with milk.', servings:4, ingredients:6, image:'images/recipe-mashed-potatoes.jpg', vita:'Vita Milk, Vita Butter', instructions:'1. Boil potatoes with garlic until tender. 2. Drain and mash. 3. Add warm milk, butter, salt, and pepper. 4. Whip until creamy.',
    isq: '1. Zieni patatet me hudhër derisa të zbuten. 2. Kullojini dhe shtypini. 3. Shtoni qumësht të ngrohtë, gjalpë, kripë dhe piper. 4. Rrihni derisa të bëhen kremoze.',
    ide: '1. Kartoffeln mit Knoblauch weich kochen. 2. Abgießen und stampfen. 3. Warme Milch, Butter, Salz und Pfeffer hinzufügen. 4. Cremig schlagen.',
    ifr: '1. Faire bouillir les pommes de terre avec l\'ail jusqu\'à ce qu\'elles soient tendres. 2. Égoutter et écraser. 3. Ajouter le lait chaud, le beurre, le sel et le poivre. 4. Fouetter jusqu\'à obtenir une consistance crémeuse.' },
  { name:'Classic Pancakes', time:'20 mins', diff:'Easy', desc:'Fluffy golden pancakes made with milk and butter, perfect for breakfast or brunch.', servings:4, ingredients:6, image:'images/recipe-pancakes.jpg', vita:'Vita Milk, Vita Butter', instructions:'1. Mix flour, sugar, baking powder. 2. Whisk milk, egg, melted butter. 3. Combine and cook on griddle until bubbly. 4. Flip and serve with toppings.',
    isq: '1. Përzieni miellin, sheqerin, pluhurin për pjekje. 2. Rrihni qumështin, vezën, gjalpin e shkrirë. 3. Kombinoni dhe gatuani në tigan derisa të krijohen flluska. 4. Kthejeni dhe shërbejeni me shtesa.',
    ide: '1. Mehl, Zucker, Backpulver mischen. 2. Milch, Ei, geschmolzene Butter verquirlen. 3. Kombinieren und auf der Grillplatte backen, bis Blasen entstehen. 4. Wenden und mit Toppings servieren.',
    ifr: '1. Mélanger la farine, le sucre, la levure chimique. 2. Fouetter le lait, lœuf, le beurre fondu. 3. Combiner et cuire sur une plaque jusqu\'à l\'apparition de bulles. 4. Retourner et servir avec des garnitures.' }
];

function renderRecipes() {
  const grid = document.getElementById('recipesGrid');
  if (!grid) return;
  grid.innerHTML = RECIPES.map((r, i) => {
    const t = I18N && I18N.t ? I18N.t.bind(I18N) : (k) => k;
    return `
    <div class="recipe-card fade-in" onclick="window.openRecipe(${i})" style="cursor:pointer">
      <img src="${r.image}" alt="${r.name}" class="recipe-img" loading="lazy">
      <div class="recipe-content">
        <div class="recipe-meta">
          <span class="recipe-tag">⏱ ${r.time}</span>
          <span class="recipe-tag">📊 ${r.diff}</span>
          <span class="recipe-tag">🍽 ${r.servings} servings</span>
        </div>
        <h3>${r.name}</h3>
        <p>${r.desc}</p>
        <div class="recipe-vita" style="display:flex;align-items:center;gap:4px"><span style="font-size:0.9rem">🛒</span> <span>${t('rec_uses')} ${r.vita}</span></div>
      </div>
    </div>`}).join('');
  if (typeof I18N !== 'undefined') I18N.refreshWholePageTranslation();

window.openRecipe = function(i) {
  const r = RECIPES[i];
  const t = I18N && I18N.t ? I18N.t.bind(I18N) : (k) => k;
  const lang = I18N && I18N.current || 'en';
  const instr = lang === 'sq' ? (r.isq || r.instructions) : lang === 'de' ? (r.ide || r.instructions) : lang === 'fr' ? (r.ifr || r.instructions) : r.instructions;
  const overlay = document.createElement('div');
  overlay.className = 'recipe-overlay';
  overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };
  overlay.innerHTML = `
    <div class="recipe-detail">
      <button class="recipe-close" onclick="this.closest('.recipe-overlay').remove()">×</button>
      <img src="${r.image}" alt="${r.name}" class="recipe-detail-img">
      <div class="recipe-detail-body">
        <div class="recipe-meta">
          <span class="recipe-tag">⏱ ${r.time}</span>
          <span class="recipe-tag">📊 ${r.diff}</span>
          <span class="recipe-tag">🍽 ${r.servings} servings</span>
          <span class="recipe-tag">📋 ${r.ingredients} ingredients</span>
        </div>
        <h2>${r.name}</h2>
        <p>${r.desc}</p>
        <div class="recipe-vita" style="margin:12px 0"><strong>${t('rec_uses')}</strong> ${r.vita}</div>
        <h3>📝 ${t('rec_how')}</h3>
        <div class="recipe-steps">${instr.match(/\d+\.\s[^.]+\./g).map((s,j) => `<div class="recipe-step"><span>${j+1}</span><p>${s.replace(/^\d+\.\s/,'')}</p></div>`).join('')}</div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
}

  // Fade-in
  setTimeout(() => {
    document.querySelectorAll('.recipe-card').forEach(c => c.classList.add('visible'));
  }, 100);
}

document.addEventListener('DOMContentLoaded', renderRecipes);
