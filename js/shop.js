/** Rewards Shop: turn the score from the last game into product discounts. */
const SHOP_PRODUCTS = [
  ['qumesht-05', 'Qumesht 0.5%'], ['qumesht-15', 'Qumesht 1.5%'], ['qumesht-32', 'Qumesht 3.2%'],
  ['jogurt-05', 'Jogurt 0.5%'], ['jogurt-15', 'Jogurt 1.5%'], ['jogurt-32', 'Jogurt 3.2%'],
  ['kos-180', 'Kos 180g'], ['kos-400', 'Kos 400g'], ['kos-800', 'Kos 800g'], ['ayran', 'Ayran 1.2%'],
  ['cheese-250', 'Djathë i Bardhë 250g'], ['cheese-500', 'Djathë i Bardhë 500g'], ['cheese-800', 'Djathë i Bardhë 800g'],
  ['cream-cook-05', 'Ajkë Gatimi 0.5L'], ['cream-cook-1', 'Ajkë Gatimi 1L'], ['cream-whip', 'Ajkë për Ëmbëlsira 1L'],
  ['schmand-400', 'Schmand 400g'], ['schmand-800', 'Schmand 800g']
];

const REWARDS = SHOP_PRODUCTS.flatMap(([productId, productName]) => [
  { id: `${productId}-10`, productId, productName, percent: 10, cost: 250 },
  { id: `${productId}-15`, productId, productName, percent: 15, cost: 400 }
]);

function renderRewardsShop() {
  const t = key => typeof I18N !== 'undefined' ? I18N.t(key) : key;
  const points = Storage.getRewardPoints();
  const active = Storage.getActiveDiscount();
  document.getElementById('rewardPoints').textContent = points.toLocaleString();
  document.getElementById('shopStatus').textContent = active
    ? `${active.percent}% discount selected — it will be used at checkout.`
    : 'Choose a discount to use on your next order.';
  document.getElementById('rewardsGrid').innerHTML = REWARDS.map(reward => {
    const selected = active && active.id === reward.id;
    const affordable = points >= reward.cost;
    return `<article class="reward-card ${selected ? 'selected' : ''}">
      <span class="reward-percent">${reward.percent}% ${t('shop_save').toUpperCase()}</span>
      <h2>${reward.productName}</h2>
      <p>${t('shop_save')} ${reward.percent}% ${t('shop_on_product')}</p>
      <div class="reward-cost">${reward.cost} ${t('shop_points_suffix')}</div>
      <button class="btn ${selected ? 'btn-outline' : 'btn-primary'}" ${(!affordable || selected) ? 'disabled' : ''} onclick="redeemReward('${reward.id}')">${selected ? t('shop_selected') : affordable ? t('shop_redeem') : `Need ${reward.cost - points} more points`}</button>
    </article>`;
  }).join('');
  if (typeof I18N !== 'undefined') I18N.refreshWholePageTranslation();
}

function redeemReward(id) {
  const reward = REWARDS.find(item => item.id === id);
  if (!reward || !Storage.spendRewardPoints(reward.cost)) return;
  Storage.saveActiveDiscount(reward);
  renderRewardsShop();
}

document.addEventListener('DOMContentLoaded', renderRewardsShop);
