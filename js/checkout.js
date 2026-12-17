/* =========================================================
   SareeStyle - Checkout, Coupon & Razorpay Test Flow
   ========================================================= */

let appliedCoupon = null;

function getCoupons() {
  return JSON.parse(localStorage.getItem('ss_coupons')) || [];
}

function getCheckoutTotals() {
  const base = calculateCartTotals();
  let couponDiscount = 0;

  if (appliedCoupon) {
    couponDiscount = Math.round((base.sellingSubtotal * appliedCoupon.discountPercent) / 100);
  }

  const finalPayable = Math.max(0, base.sellingSubtotal - couponDiscount + base.deliveryCharge);

  return {
    ...base,
    couponDiscount,
    finalPayable
  };
}

function renderCheckoutSummary() {
  const listEl = document.getElementById('checkout-items-list');
  const totalsBox = document.getElementById('checkout-totals-box');
  if (!listEl || !totalsBox) return;

  const t = getCheckoutTotals();

  if (t.cart.length === 0) {
    document.getElementById('checkout-container').innerHTML = `
      <div class="empty-state">
        <h3>Your cart is empty</h3>
        <p style="margin:10px 0 18px;color:var(--text-muted);">Add sarees to your cart before proceeding to checkout.</p>
        <a href="products.html" class="btn btn-primary">Browse Sarees</a>
      </div>
    `;
    return;
  }

  listEl.innerHTML = t.cart.map(item => `
    <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;">
      <span>${item.name} <strong>× ${item.qty}</strong></span>
      <span>₹${item.price * item.qty}</span>
    </div>
  `).join('');

  totalsBox.innerHTML = `
    <div class="summary-row">
      <span>Subtotal</span>
      <span>₹${t.sellingSubtotal}</span>
    </div>
    <div class="summary-row" style="color:var(--success);">
      <span>Coupon Discount ${appliedCoupon ? `(${appliedCoupon.code})` : ''}</span>
      <span>−₹${t.couponDiscount}</span>
    </div>
    <div class="summary-row">
      <span>Delivery Charges</span>
      <span>${t.deliveryCharge === 0 ? '<strong style="color:var(--success);">FREE</strong>' : '₹' + t.deliveryCharge}</span>
    </div>
    <div class="summary-row total">
      <span>Grand Total</span>
      <span>₹${t.finalPayable}</span>
    </div>
  `;
}

function applyCouponCode() {
  const input = document.getElementById('coupon-input');
  const msg = document.getElementById('coupon-message');
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    msg.style.color = 'var(--danger)';
    msg.textContent = 'Please enter a coupon code.';
    return;
  }

  const coupons = getCoupons();
  const found = coupons.find(c => c.code.toUpperCase() === code);

  if (!found) {
    appliedCoupon = null;
    msg.style.color = 'var(--danger)';
    msg.textContent = 'Invalid coupon code. Try SAREE10 or FESTIVE20.';
  } else {
    appliedCoupon = found;
    msg.style.color = 'var(--success)';
    msg.textContent = `Applied ${found.code} (${found.discountPercent}% off)!`;
    showToast(`Coupon ${found.code} applied!`);
  }
  renderCheckoutSummary();
}

function validateCheckoutForm() {
  const name = document.getElementById('cust-name').value.trim();
  const email = document.getElementById('cust-email').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();
  const city = document.getElementById('cust-city').value.trim();
  const state = document.getElementById('cust-state').value.trim();
  const pincode = document.getElementById('cust-pincode').value.trim();

  if (!name || !email || !phone || !address || !city || !state || !pincode) {
    showToast('Please fill in all required delivery fields');
    return null;
  }
  if (!/^\d{10}$/.test(phone)) {
    showToast('Please enter a valid 10-digit phone number');
    return null;
  }
  if (!/^\d{6}$/.test(pincode)) {
    showToast('Please enter a valid 6-digit pincode');
    return null;
  }

  return { name, email, phone, address, city, state, pincode };
}

function saveCompletedOrder(customer, paymentMethod, paymentRef) {
  const t = getCheckoutTotals();
  const orders = JSON.parse(localStorage.getItem('ss_orders')) || [];
  const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

  const newOrder = {
    id: orderId,
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    customerName: customer.name,
    customerEmail: customer.email,
    customerPhone: customer.phone,
    address: `${customer.address}, ${customer.city}, ${customer.state} - ${customer.pincode}`,
    items: t.cart,
    coupon: appliedCoupon ? appliedCoupon.code : null,
    discount: t.couponDiscount,
    totalAmount: t.finalPayable,
    paymentMethod,
    paymentRef: paymentRef || 'COD-PENDING',
    status: 'Placed'
  };

  orders.unshift(newOrder);
  localStorage.setItem('ss_orders', JSON.stringify(orders));
  localStorage.setItem('ss_cart', JSON.stringify([]));
  updateHeaderBadges();

  showToast('Order placed successfully!');
  setTimeout(() => {
    window.location.href = `orders.html?placed=${orderId}`;
  }, 700);
}

/* ---------------------------------------------------------
   Razorpay Checkout Integration (Test / Demo Mode Only)
   NOTE:
   1. Replace "rzp_test_YourTestKeyHere" with your own Razorpay Test Key ID.
   2. NEVER put your Razorpay key_secret in frontend code.
   3. In production, order creation & HMAC signature verification
      MUST happen on a backend server.
   --------------------------------------------------------- */
function launchRazorpayDemo(customer, totals) {
  if (typeof window.Razorpay === 'undefined') {
    showToast('Razorpay SDK not loaded. Check internet connection or use COD.');
    return;
  }

  const options = {
    key: 'rzp_test_YourTestKeyHere', // Public Test Key ID only (never secret)
    amount: Math.max(100, totals.finalPayable * 100), // Amount in paise (INR * 100)
    currency: 'INR',
    name: 'SareeStyle (Demo Store)',
    description: 'Saree Purchase – Frontend Test Mode',
    prefill: {
      name: customer.name,
      email: customer.email,
      contact: customer.phone
    },
    theme: {
      color: '#e91e63'
    },
    handler: function (response) {
      // Demo-only callback: in production, send response.razorpay_payment_id,
      // response.razorpay_order_id, and response.razorpay_signature to your backend
      // for cryptographic verification before confirming payment.
      saveCompletedOrder(
        customer,
        'Razorpay (Test Mode - Unverified Frontend Demo)',
        response.razorpay_payment_id || 'TEST_PAY_ID'
      );
    },
    modal: {
      ondismiss: function () {
        showToast('Razorpay test payment popup closed');
      }
    }
  };

  try {
    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (resp) {
      showToast('Test payment failed: ' + (resp.error && resp.error.description ? resp.error.description : 'Try again'));
    });
    rzp.open();
  } catch (err) {
    showToast('Configure a valid rzp_test_ key in js/checkout.js to open Razorpay popup.');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCheckoutSummary();

  const user = getCurrentUser();
  if (user) {
    const nameEl = document.getElementById('cust-name');
    const emailEl = document.getElementById('cust-email');
    const phoneEl = document.getElementById('cust-phone');
    if (nameEl && !nameEl.value) nameEl.value = user.name || '';
    if (emailEl && !emailEl.value) emailEl.value = user.email || '';
    if (phoneEl && !phoneEl.value) phoneEl.value = user.phone || '';
  }

  const couponBtn = document.getElementById('apply-coupon-btn');
  if (couponBtn) {
    couponBtn.addEventListener('click', applyCouponCode);
  }

  const form = document.getElementById('checkout-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const t = getCheckoutTotals();
      if (t.cart.length === 0) {
        showToast('Your cart is empty');
        return;
      }

      const customer = validateCheckoutForm();
      if (!customer) return;

      const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'COD';
      if (selectedMethod === 'RAZORPAY') {
        launchRazorpayDemo(customer, t);
      } else {
        saveCompletedOrder(customer, 'Cash on Delivery (COD)', 'COD');
      }
    });
  }
});
