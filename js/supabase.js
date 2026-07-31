/**
 * Small Supabase REST client. The site remains usable offline: localStorage
 * continues to work when Supabase has not been configured or is unavailable.
 */
const VitaAPI = {
  ready() {
    return Boolean(window.VITA_SUPABASE_URL && window.VITA_SUPABASE_ANON_KEY);
  },

  async insert(table, record) {
    if (!this.ready()) return { synced: false, reason: 'Supabase is not configured' };
    const response = await fetch(`${window.VITA_SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        apikey: window.VITA_SUPABASE_ANON_KEY,
        Authorization: `Bearer ${window.VITA_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(record)
    });
    if (!response.ok) throw new Error(`Supabase ${table} insert failed: ${await response.text()}`);
    return { synced: true };
  },

  async createOrder(order) {
    try {
      return await this.insert('orders', {
        order_code: order.id,
        customer_name: order.customer.name,
        customer_phone: order.customer.phone,
        delivery_address: order.customer.addr,
        items: order.items,
        subtotal: order.subtotal,
        discount: order.discount,
        total: order.total
      });
    } catch (error) { console.warn(error); return { synced: false, error }; }
  },

  async saveMessage(message) {
    try { return await this.insert('contact_messages', { name: message.name, phone: message.phone, email: message.email, message: message.message }); }
    catch (error) { console.warn(error); return { synced: false, error }; }
  },

  async saveScore(entry) {
    try { return await this.insert('game_scores', { player_name: entry.name, score: entry.score, accuracy: entry.accuracy }); }
    catch (error) { console.warn(error); return { synced: false, error }; }
  }
};
