/* =========================================================
   SareeStyle - Admin Panel CRUD Logic (localStorage Demo)
   ========================================================= */

const DEMO_ADMIN_EMAIL = 'admin@sareestyle.demo';
const DEMO_ADMIN_PASS = 'admin123';

function isAdminLoggedIn() {
  return localStorage.getItem('ss_admin_auth') === 'true';
}

function requireAdminAuth() {
  const onLoginPage = window.location.pathname.endsWith('login.html');
  if (!onLoginPage && !isAdminLoggedIn()) {
    window.location.href = 'login.html';
  }
}

function initAdminLogin() {
  const form = document.getElementById('admin-login-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('admin-email').value.trim().toLowerCase();
    const pass = document.getElementById('admin-password').value;

    if (email === DEMO_ADMIN_EMAIL && pass === DEMO_ADMIN_PASS) {
      localStorage.setItem('ss_admin_auth', 'true');
      showToast('Admin login successful');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    } else {
      showToast('Invalid admin demo credentials');
    }
  });
}

function initAdminLogout() {
  const btn = document.getElementById('admin-logout-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    localStorage.removeItem('ss_admin_auth');
    window.location.href = 'login.html';
  });
}

/* ---------- Dashboard & Coupons ---------- */
function renderAdminDashboard() {
  const statsEl = document.getElementById('admin-stats-grid');
  if (!statsEl) return;

  const products = getProducts();
  const categories = getCategories();
  const orders = JSON.parse(localStorage.getItem('ss_orders')) || [];
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  statsEl.innerHTML = `
    <div class="stat-card">
      <div class="label">Total Revenue (Demo)</div>
      <div class="value">₹${totalRevenue}</div>
      <div class="sub">${orders.length} orders placed</div>
    </div>
    <div class="stat-card">
      <div class="label">Total Sarees</div>
      <div class="value">${products.length}</div>
      <div class="sub">Active catalog items</div>
    </div>
    <div class="stat-card">
      <div class="label">Categories</div>
      <div class="value">${categories.length}</div>
      <div class="sub">Saree collections</div>
    </div>
    <div class="stat-card">
      <div class="label">Total Orders</div>
      <div class="value">${orders.length}</div>
      <div class="sub">COD & Test payments</div>
    </div>
  `;

  const recentBox = document.getElementById('recent-orders-summary');
  if (recentBox) {
    if (orders.length === 0) {
      recentBox.innerHTML = '<p style="font-size:13px;color:var(--text-muted);">No orders placed yet. Test checkout on the storefront to see orders here.</p>';
    } else {
      recentBox.innerHTML = orders.slice(0, 5).map(o => `
        <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f0e8f4;font-size:13px;">
          <div><strong>${o.id}</strong> — ${o.customerName}</div>
          <div><strong>₹${o.totalAmount}</strong> (${o.status})</div>
        </div>
      `).join('');
    }
  }

  renderCouponsAdmin();
  const couponForm = document.getElementById('add-coupon-form');
  if (couponForm) {
    couponForm.addEventListener('submit', e => {
      e.preventDefault();
      const code = document.getElementById('coupon-code-input').value.trim().toUpperCase();
      const disc = Number(document.getElementById('coupon-disc-input').value);
      if (!code || !disc || disc < 1 || disc > 80) {
        showToast('Enter a valid code and discount (1-80%)');
        return;
      }
      const coupons = JSON.parse(localStorage.getItem('ss_coupons')) || [];
      if (coupons.some(c => c.code === code)) {
        showToast('Coupon code already exists');
        return;
      }
      coupons.push({ code, discountPercent: disc, description: `${disc}% off` });
      localStorage.setItem('ss_coupons', JSON.stringify(coupons));
      couponForm.reset();
      renderCouponsAdmin();
      showToast('Coupon added!');
    });
  }
}

function renderCouponsAdmin() {
  const box = document.getElementById('coupons-list-box');
  if (!box) return;
  const coupons = JSON.parse(localStorage.getItem('ss_coupons')) || [];
  box.innerHTML = coupons.map(c => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border-color);border-radius:var(--radius-sm);margin-bottom:8px;font-size:13px;">
      <div><strong>${c.code}</strong> — ${c.discountPercent}% OFF</div>
      <button type="button" class="btn btn-outline btn-sm" onclick="deleteCouponAdmin('${c.code}')">Delete</button>
    </div>
  `).join('');
}

function deleteCouponAdmin(code) {
  const coupons = (JSON.parse(localStorage.getItem('ss_coupons')) || []).filter(c => c.code !== code);
  localStorage.setItem('ss_coupons', JSON.stringify(coupons));
  renderCouponsAdmin();
  showToast('Coupon removed');
}

/* ---------- Manage Products ---------- */
function renderAdminProducts() {
  const tbody = document.getElementById('admin-products-tbody');
  if (!tbody) return;
  const products = getProducts();

  tbody.innerHTML = products.map(p => `
    <tr>
      <td><img class="thumb" src="${p.image}" alt="${p.name}"></td>
      <td><strong>${p.name}</strong></td>
      <td>${p.category}</td>
      <td>₹${p.price}</td>
      <td>₹${p.originalPrice}</td>
      <td>${p.stock}</td>
      <td style="white-space:nowrap;">
        <a href="add-product.html?edit=${p.id}" class="btn btn-outline btn-sm">Edit</a>
        <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);border-color:var(--danger);" onclick="deleteProductAdmin('${p.id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

function deleteProductAdmin(id) {
  const updated = getProducts().filter(p => p.id !== id);
  localStorage.setItem('ss_products', JSON.stringify(updated));
  renderAdminProducts();
  showToast('Saree deleted');
}

/* ---------- Add / Edit Product ---------- */
function initProductCrudForm() {
  const form = document.getElementById('product-crud-form');
  if (!form) return;

  const catSelect = document.getElementById('prod-category');
  const categories = getCategories();
  catSelect.innerHTML = categories.map(c => `<option value="${c.name}">${c.name}</option>`).join('');

  const fileInput = document.getElementById('prod-image-file');
  const urlInput = document.getElementById('prod-image-url');
  const previewImg = document.getElementById('prod-image-preview');

  if (fileInput) {
    fileInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        previewImg.src = ev.target.result;
        urlInput.value = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (urlInput) {
    urlInput.addEventListener('input', () => {
      if (urlInput.value.trim()) previewImg.src = urlInput.value.trim();
    });
  }

  const params = new URLSearchParams(window.location.search);
  const editId = params.get('edit');
  if (editId) {
    const prod = getProducts().find(p => p.id === editId);
    if (prod) {
      document.getElementById('product-form-heading').textContent = 'Edit Saree';
      document.getElementById('edit-product-id').value = prod.id;
      document.getElementById('prod-name').value = prod.name;
      catSelect.value = prod.category;
      document.getElementById('prod-fabric').value = prod.fabric || 'Art Silk';
      document.getElementById('prod-price').value = prod.price;
      document.getElementById('prod-mrp').value = prod.originalPrice;
      document.getElementById('prod-stock').value = prod.stock;
      urlInput.value = prod.image;
      previewImg.src = prod.image;
      document.getElementById('prod-desc').value = prod.description || '';
    }
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const idVal = document.getElementById('edit-product-id').value;
    const name = document.getElementById('prod-name').value.trim();
    const category = catSelect.value;
    const fabric = document.getElementById('prod-fabric').value.trim() || 'Art Silk';
    const price = Number(document.getElementById('prod-price').value);
    const originalPrice = Number(document.getElementById('prod-mrp').value);
    const stock = Number(document.getElementById('prod-stock').value);
    const image = urlInput.value.trim();
    const description = document.getElementById('prod-desc').value.trim();

    if (!name || !price || !originalPrice || !image) {
      showToast('Please fill in name, price, MRP, and image');
      return;
    }

    const products = getProducts();
    if (idVal) {
      const idx = products.findIndex(p => p.id === idVal);
      if (idx > -1) {
        products[idx] = { ...products[idx], name, category, fabric, price, originalPrice, stock, image, description };
      }
      showToast('Saree updated!');
    } else {
      products.unshift({
        id: 'p-' + Date.now(),
        name,
        category,
        fabric,
        price,
        originalPrice,
        stock,
        rating: 4.5,
        reviews: 12,
        colors: ['Pink', 'Purple'],
        tag: 'new',
        image,
        description: description || 'Beautiful handpicked saree from SareeStyle.'
      });
      showToast('New saree added!');
    }

    localStorage.setItem('ss_products', JSON.stringify(products));
    setTimeout(() => {
      window.location.href = 'products.html';
    }, 500);
  });
}

/* ---------- Manage Orders ---------- */
function renderAdminOrders() {
  const tbody = document.getElementById('admin-orders-tbody');
  if (!tbody) return;
  const orders = JSON.parse(localStorage.getItem('ss_orders')) || [];

  if (orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);">No orders found</td></tr>';
    return;
  }

  tbody.innerHTML = orders.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.customerName}<br><span style="font-size:11px;color:var(--text-muted);">${o.customerEmail}</span></td>
      <td>${o.date}</td>
      <td><strong>₹${o.totalAmount}</strong></td>
      <td>${o.paymentMethod}</td>
      <td><strong>${o.status}</strong></td>
      <td>
        <select class="form-control" style="width:auto;padding:5px 8px;font-size:12px;" onchange="updateOrderStatusAdmin('${o.id}', this.value)">
          <option value="Placed" ${o.status === 'Placed' ? 'selected' : ''}>Placed</option>
          <option value="Packed" ${o.status === 'Packed' ? 'selected' : ''}>Packed</option>
          <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
          <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
      </td>
    </tr>
  `).join('');
}

function updateOrderStatusAdmin(orderId, newStatus) {
  const orders = JSON.parse(localStorage.getItem('ss_orders')) || [];
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx > -1) {
    orders[idx].status = newStatus;
    localStorage.setItem('ss_orders', JSON.stringify(orders));
    renderAdminOrders();
    showToast(`Order ${orderId} marked as ${newStatus}`);
  }
}

/* ---------- Manage Customers ---------- */
function renderAdminCustomers() {
  const tbody = document.getElementById('admin-customers-tbody');
  if (!tbody) return;
  const users = JSON.parse(localStorage.getItem('ss_users')) || [];

  tbody.innerHTML = users.map(u => `
    <tr>
      <td>${u.id}</td>
      <td><strong>${u.name}</strong></td>
      <td>${u.email}</td>
      <td>${u.phone || '—'}</td>
    </tr>
  `).join('');
}

/* ---------- Manage Categories ---------- */
function renderAdminCategories() {
  const tbody = document.getElementById('admin-categories-tbody');
  if (!tbody) return;
  const categories = getCategories();

  tbody.innerHTML = categories.map(c => `
    <tr>
      <td><img class="thumb" src="${c.image}" alt="${c.name}"></td>
      <td><strong>${c.name}</strong></td>
      <td><button type="button" class="btn btn-outline btn-sm" onclick="deleteCategoryAdmin('${c.id}')">Delete</button></td>
    </tr>
  `).join('');

  const form = document.getElementById('add-category-form');
  if (form && !form.dataset.bound) {
    form.dataset.bound = 'true';
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('cat-name-input').value.trim();
      const image = document.getElementById('cat-img-input').value.trim() ||
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80';
      if (!name) return;
      const cats = getCategories();
      cats.push({ id: 'cat-' + Date.now(), name, image });
      localStorage.setItem('ss_categories', JSON.stringify(cats));
      form.reset();
      renderAdminCategories();
      showToast('Category added!');
    });
  }
}

function deleteCategoryAdmin(id) {
  const cats = getCategories().filter(c => c.id !== id);
  localStorage.setItem('ss_categories', JSON.stringify(cats));
  renderAdminCategories();
  showToast('Category deleted');
}

document.addEventListener('DOMContentLoaded', () => {
  seedDatabase();
  requireAdminAuth();
  initAdminLogin();
  initAdminLogout();

  const page = document.body.dataset.adminPage;
  if (page === 'dashboard') renderAdminDashboard();
  if (page === 'products') renderAdminProducts();
  if (page === 'add-product') initProductCrudForm();
  if (page === 'orders') renderAdminOrders();
  if (page === 'customers') renderAdminCustomers();
  if (page === 'categories') renderAdminCategories();
});
