/* =========================================================
   SareeStyle - Customer Auth (Demo localStorage)
   ========================================================= */

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (btn) btn.textContent = 'Hide';
  } else {
    input.type = 'password';
    if (btn) btn.textContent = 'Show';
  }
}

function getUsers() {
  return JSON.parse(localStorage.getItem('ss_users')) || [];
}

function saveUsers(users) {
  localStorage.setItem('ss_users', JSON.stringify(users));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ---------- Login Handler ---------- */
function initLoginForm() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address');
      return;
    }
    if (!password) {
      showToast('Please enter your password');
      return;
    }

    const users = getUsers();
    const matched = users.find(u => u.email.toLowerCase() === email && u.password === password);

    if (!matched) {
      showToast('Invalid email or password');
      return;
    }

    localStorage.setItem('ss_current_user', JSON.stringify({
      id: matched.id,
      name: matched.name,
      email: matched.email,
      phone: matched.phone || ''
    }));

    showToast(`Welcome back, ${matched.name}!`);
    setTimeout(() => {
      window.location.href = 'profile.html';
    }, 600);
  });
}

/* ---------- Register Handler ---------- */
function initRegisterForm() {
  const form = document.getElementById('register-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const phone = document.getElementById('reg-phone').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    if (name.length < 2) {
      showToast('Please enter your full name');
      return;
    }
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address');
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      showToast('Please enter a valid 10-digit mobile number');
      return;
    }
    if (password.length < 6) {
      showToast('Password must be at least 6 characters');
      return;
    }
    if (password !== confirm) {
      showToast('Passwords do not match');
      return;
    }

    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email)) {
      showToast('An account with this email already exists');
      return;
    }

    const newUser = {
      id: 'u-' + Date.now(),
      name,
      email,
      phone,
      password
    };

    users.push(newUser);
    saveUsers(users);
    localStorage.setItem('ss_current_user', JSON.stringify({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone
    }));

    showToast('Account created successfully!');
    setTimeout(() => {
      window.location.href = 'profile.html';
    }, 600);
  });
}

/* ---------- Forgot Password Handler ---------- */
function initForgotPasswordForm() {
  const form = document.getElementById('forgot-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('fp-email').value.trim().toLowerCase();
    const newPass = document.getElementById('fp-new-password').value;

    if (!isValidEmail(email)) {
      showToast('Enter a valid registered email');
      return;
    }
    if (newPass.length < 6) {
      showToast('New password must be at least 6 characters');
      return;
    }

    const users = getUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === email);
    if (idx === -1) {
      showToast('No account found with that email');
      return;
    }

    users[idx].password = newPass;
    saveUsers(users);
    showToast('Password updated! Please login.');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 700);
  });
}

/* ---------- Profile Page Renderer ---------- */
function initProfilePage() {
  const container = document.getElementById('profile-content');
  if (!container) return;

  const user = getCurrentUser();
  if (!user) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>You are not logged in</h3>
        <p style="margin:10px 0 18px;color:var(--text-muted);">Please sign in to view your profile and saved preferences.</p>
        <a href="login.html" class="btn btn-primary">Go to Login</a>
      </div>
    `;
    return;
  }

  const orders = JSON.parse(localStorage.getItem('ss_orders')) || [];
  const myOrders = orders.filter(o => o.customerEmail === user.email);

  container.innerHTML = `
    <div class="two-col-layout">
      <div class="panel">
        <h3 style="color:var(--secondary);margin-bottom:14px;">Account Information</h3>
        <table class="specs-table">
          <tr><td>Name</td><td>${user.name}</td></tr>
          <tr><td>Email</td><td>${user.email}</td></tr>
          <tr><td>Phone</td><td>${user.phone || 'Not provided'}</td></tr>
          <tr><td>Total Orders</td><td>${myOrders.length}</td></tr>
        </table>
        <div style="display:flex;gap:12px;margin-top:20px;flex-wrap:wrap;">
          <a href="orders.html" class="btn btn-primary btn-sm">View My Orders</a>
          <a href="wishlist.html" class="btn btn-outline btn-sm">My Wishlist</a>
          <button class="btn btn-outline btn-sm" onclick="logoutCustomer()">Logout</button>
        </div>
      </div>

      <div class="panel">
        <h3 style="color:var(--secondary);margin-bottom:10px;">Quick Actions</h3>
        <p style="font-size:14px;color:var(--text-muted);margin-bottom:16px;">Continue shopping our latest saree arrivals or check your delivery status.</p>
        <a href="products.html" class="btn btn-primary btn-block" style="margin-bottom:10px;">Browse Saree Collection</a>
        <a href="cart.html" class="btn btn-outline btn-block">Go to Shopping Cart</a>
      </div>
    </div>
  `;
}

function logoutCustomer() {
  localStorage.removeItem('ss_current_user');
  showToast('Logged out successfully');
  setTimeout(() => {
    window.location.href = 'login.html';
  }, 500);
}

document.addEventListener('DOMContentLoaded', () => {
  initLoginForm();
  initRegisterForm();
  initForgotPasswordForm();
  initProfilePage();
});
