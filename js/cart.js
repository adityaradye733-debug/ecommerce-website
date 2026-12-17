/* =========================================================
   SareeStyle - Shopping Cart Logic & Calculations
   ========================================================= */

function calculateCartTotals() {
  const cart = getCart();
  let originalSubtotal = 0;
  let sellingSubtotal = 0;

  cart.forEach(item => {
    const orig = item.originalPrice || item.price;
    originalSubtotal += orig * item.qty;
    sellingSubtotal += item.price * item.qty;
  });

  const productDiscount = Math.max(0, originalSubtotal - sellingSubtotal);
  const deliveryCharge = sellingSubtotal === 0 || sellingSubtotal >= 499 ? 0 : 60;
  const finalAmount = sellingSubtotal + deliveryCharge;

  return {
    cart,
    originalSubtotal,
    sellingSubtotal,
    productDiscount,
    deliveryCharge,
    finalAmount
  };
}

function updateCartQty(productId, delta) {
  let cart = getCart();
  const idx = cart.findIndex(item => item.id === productId);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  localStorage.setItem('ss_cart', JSON.stringify(cart));
  updateHeaderBadges();
  renderCartPage();
}

function removeCartItem(productId) {
  const updated = getCart().filter(item => item.id !== productId);
  localStorage.setItem('ss_cart', JSON.stringify(updated));
  updateHeaderBadges();
  renderCartPage();
  showToast('Item removed from cart');
}

function renderCartPage() {
  const itemsPanel = document.getElementById('cart-items-panel');
  const summaryPanel = document.getElementById('cart-summary-panel');
  const layout = document.getElementById('cart-layout');

  if (!itemsPanel || !summaryPanel || !layout) return;

  const totals = calculateCartTotals();

  if (totals.cart.length === 0) {
    layout.style.gridTemplateColumns = '1fr';
    summaryPanel.style.display = 'none';
    itemsPanel.innerHTML = `
      <div class="empty-state">
        <h3>Your shopping cart is empty</h3>
        <p style="margin:10px 0 18px;color:var(--text-muted);">Add some gorgeous sarees to get started!</p>
        <a href="products.html" class="btn btn-primary">Shop Sarees</a>
      </div>
    `;
    return;
  }

  layout.style.gridTemplateColumns = '';
  summaryPanel.style.display = '';

  itemsPanel.innerHTML = `
    <h3 style="color:var(--secondary);margin-bottom:12px;">Cart Items (${totals.cart.reduce((s, i) => s + i.qty, 0)})</h3>
    ${totals.cart.map(item => `
      <div class="cart-item">
        <a href="product-details.html?id=${item.id}">
          <img src="${item.image}" alt="${item.name}">
        </a>
        <div style="flex:1;">
          <div class="product-category">${item.category}</div>
          <a href="product-details.html?id=${item.id}" style="font-weight:600;font-size:15px;color:var(--text-dark);">${item.name}</a>
          <div class="price-row" style="margin:6px 0 10px;">
            <span class="current-price">₹${item.price}</span>
            <span class="original-price">₹${item.originalPrice || item.price}</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <div class="qty-controls">
              <button type="button" onclick="updateCartQty('${item.id}', -1)">−</button>
              <span>${item.qty}</span>
              <button type="button" onclick="updateCartQty('${item.id}', 1)">+</button>
            </div>
            <button type="button" class="btn btn-outline btn-sm" onclick="removeCartItem('${item.id}')">Remove</button>
          </div>
        </div>
      </div>
    `).join('')}
  `;

  summaryPanel.innerHTML = `
    <h3 style="color:var(--secondary);margin-bottom:16px;">Price Details</h3>
    <div class="summary-row">
      <span>MRP Total</span>
      <span>₹${totals.originalSubtotal}</span>
    </div>
    <div class="summary-row" style="color:var(--success);">
      <span>Product Discount</span>
      <span>−₹${totals.productDiscount}</span>
    </div>
    <div class="summary-row">
      <span>Subtotal</span>
      <span>₹${totals.sellingSubtotal}</span>
    </div>
    <div class="summary-row">
      <span>Delivery Charges</span>
      <span>${totals.deliveryCharge === 0 ? '<strong style="color:var(--success);">FREE</strong>' : '₹' + totals.deliveryCharge}</span>
    </div>
    <div class="summary-row total">
      <span>Total Payable</span>
      <span>₹${totals.finalAmount}</span>
    </div>
    <p style="font-size:12px;color:var(--text-muted);margin:10px 0 16px;">
      Coupon codes like <strong>SAREE10</strong> or <strong>FESTIVE20</strong> can be applied on the checkout page.
    </p>
    <a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout →</a>
  `;
}

document.addEventListener('DOMContentLoaded', renderCartPage);
