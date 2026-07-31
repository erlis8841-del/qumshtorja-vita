/**
 * Qumshtorja Vita — Shopping Cart & Order System
 * Persisted to localStorage
 */
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem('vita_cart') || '[]'); } catch { return []; } },
  save(items) { localStorage.setItem('vita_cart', JSON.stringify(items)); },

  add(product) {
    const items = this.get();
    const found = items.find(i => i.id === product.id);
    if (found) found.qty++;
    else items.push({ id: product.id, name: product.name, image: product.image, price: product.price || 0, qty: 1 });
    this.save(items);
    this.updateUI();
    this.showToast(product.name + ' added to cart');
  },

  remove(id) {
    let items = this.get().filter(i => i.id !== id);
    this.save(items);
    this.updateUI();
  },

  updateQty(id, delta) {
    let items = this.get();
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { items = items.filter(i => i.id !== id); }
    this.save(items);
    this.updateUI();
  },

  clear() { localStorage.removeItem('vita_cart'); this.updateUI(); },

  count() { return this.get().reduce((s, i) => s + i.qty, 0); },

  total() { return this.get().reduce((s, i) => s + i.qty * (i.price || 0), 0); },

  discount() {
    const discount = typeof Storage !== 'undefined' ? Storage.getActiveDiscount() : null;
    return discount && Number(discount.percent) > 0 ? discount : null;
  },

  totals() {
    const subtotal = this.total();
    const discount = this.discount();
    const eligibleSubtotal = discount && discount.productId
      ? this.get().filter(item => item.id === discount.productId).reduce((sum, item) => sum + item.qty * (item.price || 0), 0)
      : subtotal;
    const savings = discount ? eligibleSubtotal * (discount.percent / 100) : 0;
    return { subtotal, discount, eligibleSubtotal, savings, total: Math.max(0, subtotal - savings) };
  },

  updateUI() {
    const badges = document.querySelectorAll('#cartBadge');
    const buttons = document.querySelectorAll('.cart-icon-btn');
    const count = this.count();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
    // Keep the cart visible so customers always have a clear way to start an order.
    buttons.forEach(btn => { btn.style.display = ''; });
    this.renderModal();
    this.refreshLanguage();
  },

  renderModal() {
    const list = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!list || !totalEl) return;
    const items = this.get();
    if (items.length === 0) {
      const emptyLabel = typeof I18N !== 'undefined' ? I18N.t('cart_empty') : 'Your cart is empty';
      list.innerHTML = `<p style="text-align:center;color:#999;padding:2rem">${emptyLabel}</p>`;
      totalEl.textContent = '€0.00';
      return;
    }
    list.innerHTML = items.map(i => `
      <div class="cart-item">
        <img src="${i.image}" alt="${i.name}" class="cart-item-img">
        <div class="cart-item-info">
          <strong>${i.name}</strong>
          <span class="cart-item-price">€${(i.price || 0).toFixed(2)}</span>
        </div>
        <div class="cart-item-qty">
          <button onclick="Cart.updateQty('${i.id}',-1)">−</button>
          <span>${i.qty}</span>
          <button onclick="Cart.updateQty('${i.id}',1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="Cart.remove('${i.id}')" title="Remove">×</button>
      </div>
    `).join('');
    totalEl.textContent = '€' + this.total().toFixed(2);
  },

  // Re-translate cart items after quantities or products change.
  refreshLanguage() { if (typeof I18N !== 'undefined') I18N.refreshWholePageTranslation(); },

  showToast(msg) {
    let toast = document.getElementById('cartToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cartToast';
      toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#2d8a4e;color:#fff;padding:10px 24px;border-radius:50px;font-weight:600;z-index:9999;transition:all 0.3s ease;opacity:0;pointer-events:none;font-size:14px;font-family:Inter,sans-serif';
      document.body.appendChild(toast);
    }
    toast.textContent = '✓ ' + msg;
    toast.style.opacity = '1';
    toast.style.bottom = '24px';
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { toast.style.opacity = '0'; toast.style.bottom = '16px'; }, 2000);
  },

  toggle() {
    const modal = document.getElementById('cartModal');
    if (!modal) return;
    modal.classList.toggle('open');
    this.renderModal();
  },

  checkout() {
    const items = this.get();
    if (items.length === 0) return;
    this.showCheckoutModal(this.totals());
  },

  showCheckoutModal(totals) {
    const total = totals.total.toFixed(2);
    const overlay = document.createElement('div');
    overlay.id = 'checkoutOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:4000;display:flex;align-items:center;justify-content:center';
    overlay.innerHTML = `
      <div class="checkout-card" style="background:#fff;border-radius:16px;padding:2rem;width:420px;max-width:95vw;box-shadow:0 20px 60px rgba(0,0,0,0.3);font-family:Inter,sans-serif">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
          <h3 style="margin:0;font-size:1.2rem">💳 Payment</h3>
          <strong style="color:#2d8a4e;font-size:1.3rem">€${total}</strong>
        </div>
        <div style="background:#f0f7f1;border-radius:8px;padding:10px 12px;margin:-.5rem 0 1rem;font-size:.88rem;color:#275d39">
          <div style="display:flex;justify-content:space-between"><span>Products</span><span>€${totals.subtotal.toFixed(2)}</span></div>
          ${totals.discount ? `<div style="display:flex;justify-content:space-between;margin-top:4px"><span>${totals.discount.productName || 'Rewards Shop'} (${totals.discount.percent}% off)</span><strong>-€${totals.savings.toFixed(2)}</strong></div>` : '<div style="margin-top:4px;color:#68756d">No discount selected. Visit the Rewards Shop after playing.</div>'}
        </div>
        <div class="checkout-field">
          <label>Card Number</label>
          <input type="text" id="ccNumber" placeholder="1234 5678 9012 3456" maxlength="19" autocomplete="cc-number" style="width:100%;padding:10px 14px;border:2px solid #ddd;border-radius:8px;font-size:1rem;font-family:monospace">
        </div>
        <div style="display:flex;gap:1rem;margin:12px 0">
          <div class="checkout-field" style="flex:1">
            <label>Expiry</label>
            <input type="text" id="ccExpiry" placeholder="MM/YY" maxlength="5" autocomplete="cc-exp" style="width:100%;padding:10px 14px;border:2px solid #ddd;border-radius:8px;font-size:1rem;font-family:monospace">
          </div>
          <div class="checkout-field" style="flex:1">
            <label>CVV</label>
            <input type="text" id="ccCVV" placeholder="123" maxlength="4" autocomplete="cc-csc" style="width:100%;padding:10px 14px;border:2px solid #ddd;border-radius:8px;font-size:1rem;font-family:monospace">
          </div>
        </div>
        <div class="checkout-field" style="margin-bottom:12px">
          <label>Cardholder Name</label>
          <input type="text" id="ccName" placeholder="Name on card" style="width:100%;padding:10px 14px;border:2px solid #ddd;border-radius:8px;font-size:1rem">
        </div>
        <div class="checkout-field" style="margin-bottom:12px">
          <label>Delivery Address</label>
          <input type="text" id="ccAddress" placeholder="Street, City" style="width:100%;padding:10px 14px;border:2px solid #ddd;border-radius:8px;font-size:1rem">
        </div>
        <div class="checkout-field" style="margin-bottom:16px">
          <label>Phone</label>
          <input type="tel" id="ccPhone" placeholder="+383 XX XXX XXX" style="width:100%;padding:10px 14px;border:2px solid #ddd;border-radius:8px;font-size:1rem">
        </div>
        <button class="btn btn-primary" id="payBtn" onclick="Cart.processPayment()" style="width:100%;padding:14px;font-size:1.1rem">Pay €${total}</button>
        <button class="btn btn-outline" onclick="document.getElementById('checkoutOverlay').remove()" style="width:100%;margin-top:8px">Cancel</button>
        <div style="text-align:center;margin-top:12px;font-size:0.75rem;color:#999">🔒 Secured by TLS • Demo Mode</div>
      </div>`;
    document.body.appendChild(overlay);

    // Auto-format card number
    document.getElementById('ccNumber').addEventListener('input', function(e) {
      let v = e.target.value.replace(/\D/g,'').substring(0,16);
      e.target.value = v.replace(/(.{4})/g,'$1 ').trim();
    });
    // Auto-format expiry
    document.getElementById('ccExpiry').addEventListener('input', function(e) {
      let v = e.target.value.replace(/\D/g,'').substring(0,4);
      if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2);
      e.target.value = v;
    });
  },

  processPayment() {
    const numEl = document.getElementById('ccNumber');
    const expEl = document.getElementById('ccExpiry');
    const cvvEl = document.getElementById('ccCVV');
    const nameEl = document.getElementById('ccName');
    const addrEl = document.getElementById('ccAddress');
    const phoneEl = document.getElementById('ccPhone');
    const btn = document.getElementById('payBtn');

    const cn = numEl.value.replace(/\s/g,'');
    const exp = expEl.value;
    const cvv = cvvEl.value;
    const name = nameEl.value.trim();
    const addr = addrEl.value.trim();
    const phone = phoneEl.value.trim();

    // Validation
    if (cn.length < 13 || cn.length > 16) return this.showFieldError(numEl, 'Enter valid card number');
    if (!this.luhn(cn)) return this.showFieldError(numEl, 'Invalid card number');
    if (!/^\d{2}\/\d{2}$/.test(exp)) return this.showFieldError(expEl, 'Use MM/YY');
    const [mm,yy] = exp.split('/');
    if (+mm < 1 || +mm > 12) return this.showFieldError(expEl, 'Invalid month');
    if (!name) return this.showFieldError(nameEl, 'Required');
    if (!addr) return this.showFieldError(addrEl, 'Required');
    if (!phone) return this.showFieldError(phoneEl, 'Required');
    if (cvv.length < 3) return this.showFieldError(cvvEl, 'Invalid CVV');

    // Processing
    btn.textContent = '⏳ Processing...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    setTimeout(() => {
      const items = this.get();
      const order = {
        id: 'ORD-' + Date.now().toString(36).toUpperCase(),
        customer: { name, phone, addr },
        card: cn.slice(-4),
        items: [...items],
        subtotal: this.total(),
        discount: this.discount(),
        total: this.totals().total,
        date: new Date().toISOString()
      };
      let orders = [];
      try { orders = JSON.parse(localStorage.getItem('vita_orders') || '[]'); } catch {}
      orders.unshift(order);
      localStorage.setItem('vita_orders', JSON.stringify(orders.slice(0, 100)));
      if (typeof VitaAPI !== 'undefined') VitaAPI.createOrder(order);
      Storage.clearActiveDiscount();

      this.clear();
      document.getElementById('checkoutOverlay').remove();
      this.toggle();

      alert('✅ Payment Successful!\n\nOrder: ' + order.id + '\nAmount: €' + order.total.toFixed(2) + '\nCard: ****' + order.card + '\n\nDelivery to: ' + addr + '\nContact: ' + phone + '\n\nThank you for your order!');
    }, 1500);
  },

  showFieldError(el, msg) {
    el.style.borderColor = '#f44336';
    el.focus();
    el.placeholder = msg;
    setTimeout(() => { el.style.borderColor = '#ddd'; }, 2000);
  },

  luhn(num) {
    let sum = 0, alt = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let d = parseInt(num[i], 10);
      if (alt) { d *= 2; if (d > 9) d -= 9; }
      sum += d; alt = !alt;
    }
    return sum % 10 === 0;
  },
};

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateUI();
});
