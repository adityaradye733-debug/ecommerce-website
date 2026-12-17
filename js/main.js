/* =========================================================
   SareeStyle - Core JavaScript (Data Seed, Navbar, Search, Toast)
   ========================================================= */

const DEFAULT_CATEGORIES = [
  { id: 'cat-1', name: 'Silk Sarees', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-2', name: 'Banarasi Sarees', image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-3', name: 'Cotton Sarees', image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-4', name: 'Georgette Sarees', image: 'https://images.unsplash.com/photo-1609748340041-f5d61e061ebc?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-5', name: 'Chiffon Sarees', image: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-6', name: 'Party Wear Sarees', image: 'https://images.unsplash.com/photo-1610189012906-4c0aa9b9781e?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-7', name: 'Wedding Sarees', image: 'https://images.unsplash.com/photo-1583391733981-8498408ee4b6?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-8', name: 'Designer Sarees', image: 'https://images.unsplash.com/photo-1610030469668-93510c7c3e45?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-9', name: 'Printed Sarees', image: 'https://images.unsplash.com/photo-1623609163859-ca93c959b98a?auto=format&fit=crop&w=500&q=80' },
  { id: 'cat-10', name: 'Daily Wear Sarees', image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=500&q=80' }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'Royal Kanjivaram Silk Saree with Zari Border',
    category: 'Silk Sarees',
    price: 1499,
    originalPrice: 3999,
    rating: 4.6,
    reviews: 1280,
    stock: 25,
    fabric: 'Pure Art Silk',
    colors: ['Pink', 'Purple', 'Maroon'],
    tag: 'trending',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
    description: 'Elegant Kanjivaram-inspired silk saree featuring rich golden zari weaving on the border and pallu. Includes an unstitched matching blouse piece.'
  },
  {
    id: 'p2',
    name: 'Classic Banarasi Brocade Wedding Saree',
    category: 'Banarasi Sarees',
    price: 1899,
    originalPrice: 4999,
    rating: 4.8,
    reviews: 2140,
    stock: 18,
    fabric: 'Banarasi Silk Blend',
    colors: ['Red', 'Purple', 'Gold'],
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80',
    description: 'Timeless Banarasi saree crafted with intricate floral brocade patterns. Ideal for weddings, receptions, and festive occasions.'
  },
  {
    id: 'p3',
    name: 'Soft Handloom Cotton Daily Wear Saree',
    category: 'Cotton Sarees',
    price: 649,
    originalPrice: 1499,
    rating: 4.3,
    reviews: 890,
    stock: 40,
    fabric: '100% Pure Cotton',
    colors: ['White', 'Lavender', 'Peach'],
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80',
    description: 'Breathable and lightweight handloom cotton saree perfect for office wear and warm summer days.'
  },
  {
    id: 'p4',
    name: 'Embroidered Georgette Party Wear Saree',
    category: 'Georgette Sarees',
    price: 1199,
    originalPrice: 2899,
    rating: 4.5,
    reviews: 1520,
    stock: 30,
    fabric: 'Fox Georgette',
    colors: ['Magenta', 'Violet', 'Black'],
    tag: 'trending',
    image: 'https://images.unsplash.com/photo-1609748340041-f5d61e061ebc?auto=format&fit=crop&w=600&q=80',
    description: 'Flowy georgette saree adorned with delicate sequin and thread embroidery for effortless evening glamour.'
  },
  {
    id: 'p5',
    name: 'Lightweight Floral Chiffon Saree',
    category: 'Chiffon Sarees',
    price: 799,
    originalPrice: 1999,
    rating: 4.4,
    reviews: 640,
    stock: 35,
    fabric: 'Soft Chiffon',
    colors: ['Rose Pink', 'Sky Blue', 'Mint'],
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?auto=format&fit=crop&w=600&q=80',
    description: 'Easy-to-drape chiffon saree with vibrant floral prints and a sleek satin border.'
  },
  {
    id: 'p6',
    name: 'Shimmer Sequin Party Wear Designer Saree',
    category: 'Party Wear Sarees',
    price: 1599,
    originalPrice: 3699,
    rating: 4.7,
    reviews: 1120,
    stock: 15,
    fabric: 'Georgette with Sequins',
    colors: ['Wine Purple', 'Blush Pink', 'Silver'],
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1610189012906-4c0aa9b9781e?auto=format&fit=crop&w=600&q=80',
    description: 'Show-stopping party wear saree featuring all-over shimmer sequins and a designer blouse piece.'
  },
  {
    id: 'p7',
    name: 'Bridal Heavy Zari Wedding Saree',
    category: 'Wedding Sarees',
    price: 2999,
    originalPrice: 7499,
    rating: 4.9,
    reviews: 980,
    stock: 10,
    fabric: 'Premium Silk',
    colors: ['Crimson', 'Rani Pink', 'Royal Purple'],
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1583391733981-8498408ee4b6?auto=format&fit=crop&w=600&q=80',
    description: 'Grand bridal saree with heavy stone and zari embroidery crafted to make your special day unforgettable.'
  },
  {
    id: 'p8',
    name: 'Contemporary Ruffle Designer Saree',
    category: 'Designer Sarees',
    price: 1749,
    originalPrice: 4199,
    rating: 4.6,
    reviews: 730,
    stock: 20,
    fabric: 'Organza & Georgette',
    colors: ['Lilac', 'Hot Pink', 'Ivory'],
    tag: 'trending',
    image: 'https://images.unsplash.com/photo-1610030469668-93510c7c3e45?auto=format&fit=crop&w=600&q=80',
    description: 'Modern pre-styled ruffle saree designed for cocktail nights, sangeet, and trendy festive looks.'
  },
  {
    id: 'p9',
    name: 'Digital Print Crepe Saree',
    category: 'Printed Sarees',
    price: 499,
    originalPrice: 1299,
    rating: 4.2,
    reviews: 1650,
    stock: 50,
    fabric: 'Soft Crepe',
    colors: ['Multi Pink', 'Purple Floral', 'Teal'],
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1623609163859-ca93c959b98a?auto=format&fit=crop&w=600&q=80',
    description: 'Wrinkle-free digital printed crepe saree ideal for casual outings and everyday elegance.'
  },
  {
    id: 'p10',
    name: 'Comfort Soft Daily Wear Linen Saree',
    category: 'Daily Wear Sarees',
    price: 579,
    originalPrice: 1399,
    rating: 4.3,
    reviews: 540,
    stock: 42,
    fabric: 'Cotton Linen Blend',
    colors: ['Pastel Pink', 'Grey', 'Lavender'],
    tag: 'new',
    image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=600&q=80',
    description: 'Soft, comfortable daily wear saree with subtle woven stripes and tassel edging.'
  },
  {
    id: 'p11',
    name: 'Paithani Inspired Purple Silk Saree',
    category: 'Silk Sarees',
    price: 2199,
    originalPrice: 5499,
    rating: 4.8,
    reviews: 1410,
    stock: 14,
    fabric: 'Rich Silk Blend',
    colors: ['Royal Purple', 'Magenta', 'Peacock Blue'],
    tag: 'trending',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
    description: 'Traditional Paithani-inspired peacock motif pallu with lustrous purple body and contrast border.'
  },
  {
    id: 'p12',
    name: 'Organza Pearl Work Festive Saree',
    category: 'Designer Sarees',
    price: 1349,
    originalPrice: 3199,
    rating: 4.5,
    reviews: 620,
    stock: 22,
    fabric: 'Pure Organza',
    colors: ['Baby Pink', 'Cream', 'Orchid'],
    tag: 'bestseller',
    image: 'https://images.unsplash.com/photo-1609748340041-f5d61e061ebc?auto=format&fit=crop&w=600&q=80',
    description: 'Feather-light organza saree embellished with delicate pearl detailing along the scalloped border.'
  }
];

const DEFAULT_COUPONS = [
  { code: 'SAREE10', discountPercent: 10, description: '10% off on all orders' },
  { code: 'FESTIVE20', discountPercent: 20, description: '20% off festive special' }
];

function seedDatabase() {
  if (!localStorage.getItem('ss_categories')) {
    localStorage.setItem('ss_categories', JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!localStorage.getItem('ss_products')) {
    localStorage.setItem('ss_products', JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem('ss_coupons')) {
    localStorage.setItem('ss_coupons', JSON.stringify(DEFAULT_COUPONS));
  }
  if (!localStorage.getItem('ss_cart')) {
    localStorage.setItem('ss_cart', JSON.stringify([]));
  }
  if (!localStorage.getItem('ss_wishlist')) {
    localStorage.setItem('ss_wishlist', JSON.stringify([]));
  }
  if (!localStorage.getItem('ss_users')) {
    localStorage.setItem('ss_users', JSON.stringify([
      { id: 'u1', name: 'Priya Sharma', email: 'priya@example.com', password: 'password123', phone: '9876543210' }
    ]));
  }
  if (!localStorage.getItem('ss_orders')) {
    localStorage.setItem('ss_orders', JSON.stringify([]));
  }
}

function getProducts() {
  return JSON.parse(localStorage.getItem('ss_products')) || [];
}

function getCategories() {
  return JSON.parse(localStorage.getItem('ss_categories')) || [];
}

function getCart() {
  return JSON.parse(localStorage.getItem('ss_cart')) || [];
}

function getWishlist() {
  return JSON.parse(localStorage.getItem('ss_wishlist')) || [];
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('ss_current_user')) || null;
}

function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

function showToast(message) {
  let toast = document.getElementById('ss-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ss-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function updateHeaderBadges() {
  const cart = getCart();
  const wishlist = getWishlist();
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartBadge = document.getElementById('cart-count');
  const wishBadge = document.getElementById('wishlist-count');
  if (cartBadge) cartBadge.textContent = cartCount;
  if (wishBadge) wishBadge.textContent = wishlist.length;

  const user = getCurrentUser();
  const authText = document.getElementById('auth-label');
  const authLink = document.getElementById('auth-link');
  if (user && authText && authLink) {
    authText.textContent = user.name.split(' ')[0];
    authLink.href = 'profile.html';
  }
}

function addToCartGlobal(productId) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      qty: 1
    });
  }
  localStorage.setItem('ss_cart', JSON.stringify(cart));
  updateHeaderBadges();
  showToast('Added to cart!');
}

function buyNowGlobal(productId) {
  addToCartGlobal(productId);
  window.location.href = 'cart.html';
}

function toggleWishlistGlobal(productId, btn) {
  let wishlist = getWishlist();
  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    if (btn) btn.textContent = '🤍';
    showToast('Removed from wishlist');
  } else {
    wishlist.push(productId);
    if (btn) btn.textContent = '❤️';
    showToast('Added to wishlist!');
  }
  localStorage.setItem('ss_wishlist', JSON.stringify(wishlist));
  updateHeaderBadges();
}

function createProductCardHTML(p) {
  const wishlist = getWishlist();
  const isWished = wishlist.includes(p.id);
  const disc = getDiscountPercent(p.price, p.originalPrice);
  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <a href="product-details.html?id=${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </a>
        ${disc > 0 ? `<span class="discount-badge">${disc}% OFF</span>` : ''}
        <button class="wishlist-btn" title="Wishlist" onclick="toggleWishlistGlobal('${p.id}', this)">
          ${isWished ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <a href="product-details.html?id=${p.id}" class="product-title">${p.name}</a>
        <div class="price-row">
          <span class="current-price">₹${p.price}</span>
          <span class="original-price">₹${p.originalPrice}</span>
          ${disc > 0 ? `<span class="discount-text">${disc}% off</span>` : ''}
        </div>
        <div class="rating-row">
          <span class="rating-pill">${p.rating} ★</span>
          <span class="review-count">(${p.reviews} reviews)</span>
        </div>
        <div class="card-actions">
          <button class="btn btn-outline btn-sm" onclick="addToCartGlobal('${p.id}')">Add to Cart</button>
          <button class="btn btn-primary btn-sm" onclick="buyNowGlobal('${p.id}')">Buy Now</button>
        </div>
      </div>
    </div>
  `;
}

function handleSearchSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('header-search-input');
  const query = input ? input.value.trim() : '';
  window.location.href = `products.html?search=${encodeURIComponent(query)}`;
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('nav-bar');
  if (btn && nav) {
    btn.addEventListener('click', () => nav.classList.toggle('open'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  seedDatabase();
  updateHeaderBadges();
  initMobileMenu();

  const searchForm = document.getElementById('header-search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', handleSearchSubmit);
  }
});
