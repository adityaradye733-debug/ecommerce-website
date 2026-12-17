/* =========================================================
   SareeStyle - Product Listing & Product Details Logic
   ========================================================= */

const ITEMS_PER_PAGE = 8;

let filterState = {
  category: 'all',
  priceRange: 'all',
  search: '',
  sort: 'popular',
  page: 1
};

function readUrlFilters() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('category');
  const search = params.get('search');
  const sort = params.get('sort');

  if (cat) filterState.category = cat;
  if (search) {
    filterState.search = search.toLowerCase();
    const searchInput = document.getElementById('header-search-input');
    if (searchInput) searchInput.value = search;
  }
  if (sort) {
    filterState.sort = sort;
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = sort;
  }
}

function renderCategoryFilterOptions() {
  const container = document.getElementById('category-filter-list');
  if (!container) return;
  const categories = getCategories();

  let html = `
    <label class="filter-option">
      <input type="radio" name="catFilter" value="all" ${filterState.category === 'all' ? 'checked' : ''}>
      All Categories
    </label>
  `;

  html += categories.map(c => `
    <label class="filter-option">
      <input type="radio" name="catFilter" value="${c.name}" ${filterState.category === c.name ? 'checked' : ''}>
      ${c.name}
    </label>
  `).join('');

  container.innerHTML = html;

  container.querySelectorAll('input[name="catFilter"]').forEach(radio => {
    radio.addEventListener('change', e => {
      filterState.category = e.target.value;
      filterState.page = 1;
      applyFiltersAndRender();
    });
  });
}

function getFilteredProducts() {
  let list = [...getProducts()];

  if (filterState.category && filterState.category !== 'all') {
    list = list.filter(p => p.category.toLowerCase() === filterState.category.toLowerCase());
  }

  if (filterState.priceRange === 'under700') {
    list = list.filter(p => p.price < 700);
  } else if (filterState.priceRange === '700to1500') {
    list = list.filter(p => p.price >= 700 && p.price <= 1500);
  } else if (filterState.priceRange === 'above1500') {
    list = list.filter(p => p.price > 1500);
  }

  if (filterState.search) {
    const q = filterState.search.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.fabric && p.fabric.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q))
    );
  }

  if (filterState.sort === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (filterState.sort === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (filterState.sort === 'newest') {
    list.sort((a, b) => (b.tag === 'new' ? 1 : 0) - (a.tag === 'new' ? 1 : 0));
  } else {
    list.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
  }

  return list;
}

function renderPagination(totalItems) {
  const container = document.getElementById('pagination-controls');
  if (!container) return;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = '';
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn ${i === filterState.page ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }
  container.innerHTML = html;
}

function goToPage(pageNum) {
  filterState.page = pageNum;
  applyFiltersAndRender();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyFiltersAndRender() {
  const grid = document.getElementById('products-listing-grid');
  if (!grid) return;

  const filtered = getFilteredProducts();
  const total = filtered.length;
  const start = (filterState.page - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(start, start + ITEMS_PER_PAGE);

  const heading = document.getElementById('listing-heading');
  if (heading) {
    heading.textContent = filterState.category !== 'all' ? filterState.category : 'All Sarees';
  }

  const countEl = document.getElementById('results-count');
  if (countEl) {
    countEl.textContent = `Showing ${paginated.length} of ${total} sarees`;
  }

  if (paginated.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <h3>No sarees match your filters</h3>
        <p style="margin:10px 0 18px;color:var(--text-muted);">Try clearing your search or selecting another category.</p>
        <button class="btn btn-primary" onclick="resetAllFilters()">Reset Filters</button>
      </div>
    `;
  } else {
    grid.innerHTML = paginated.map(createProductCardHTML).join('');
  }

  renderPagination(total);
}

function resetAllFilters() {
  filterState = { category: 'all', priceRange: 'all', search: '', sort: 'popular', page: 1 };
  const searchInput = document.getElementById('header-search-input');
  if (searchInput) searchInput.value = '';
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.value = 'popular';
  const allPriceRadio = document.querySelector('input[name="priceFilter"][value="all"]');
  if (allPriceRadio) allPriceRadio.checked = true;
  renderCategoryFilterOptions();
  applyFiltersAndRender();
}

/* ---------- Product Details Page Logic ---------- */
function initProductDetailsPage() {
  const container = document.getElementById('product-details-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const products = getProducts();
  const product = products.find(p => p.id === id) || products[0];

  if (!product) {
    container.innerHTML = '<div class="empty-state"><h3>Product not found</h3></div>';
    return;
  }

  const disc = getDiscountPercent(product.price, product.originalPrice);
  const galleryImages = [
    product.image,
    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1609748340041-f5d61e061ebc?auto=format&fit=crop&w=600&q=80'
  ];

  const colors = product.colors && product.colors.length ? product.colors : ['Pink', 'Purple'];
  const isWished = getWishlist().includes(product.id);

  container.innerHTML = `
    <div class="details-grid">
      <div>
        <div class="gallery-main">
          <img id="main-gallery-img" src="${galleryImages[0]}" alt="${product.name}">
        </div>
        <div class="gallery-thumbs">
          ${galleryImages.map((img, idx) => `
            <div class="gallery-thumb ${idx === 0 ? 'active' : ''}" onclick="switchGalleryImg('${img}', this)">
              <img src="${img}" alt="View ${idx + 1}">
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <span class="product-category">${product.category}</span>
        <h1 style="font-size:24px;margin:6px 0 12px;color:var(--text-dark);">${product.name}</h1>

        <div class="rating-row">
          <span class="rating-pill">${product.rating} ★</span>
          <span class="review-count">${product.reviews} Verified Ratings & Reviews</span>
        </div>

        <div class="price-row" style="margin:14px 0;">
          <span class="current-price" style="font-size:28px;">₹${product.price}</span>
          <span class="original-price" style="font-size:16px;">₹${product.originalPrice}</span>
          ${disc > 0 ? `<span class="discount-text" style="font-size:14px;">${disc}% OFF</span>` : ''}
        </div>

        <p style="font-size:14px;color:#444;margin-bottom:16px;">${product.description}</p>

        <div>
          <strong style="font-size:13px;color:var(--secondary);">Select Colour:</strong>
          <div class="color-swatches" id="color-swatches">
            ${colors.map((c, i) => `
              <button type="button" class="color-swatch ${i === 0 ? 'active' : ''}" onclick="selectColorSwatch(this)">${c}</button>
            `).join('')}
          </div>
        </div>

        <table class="specs-table">
          <tr><td>Fabric</td><td>${product.fabric || 'Art Silk Blend'}</td></tr>
          <tr><td>Blouse Piece</td><td>Unstitched Matching Blouse Included</td></tr>
          <tr><td>Availability</td><td style="color:${product.stock > 0 ? 'var(--success)' : 'var(--danger)'};font-weight:600;">
            ${product.stock > 0 ? `In Stock (${product.stock} left)` : 'Out of Stock'}
          </td></tr>
        </table>

        <div style="display:flex;gap:12px;margin-top:20px;flex-wrap:wrap;">
          <button class="btn btn-outline" style="flex:1;" onclick="addToCartGlobal('${product.id}')">🛒 Add to Cart</button>
          <button class="btn btn-primary" style="flex:1;" onclick="buyNowGlobal('${product.id}')">⚡ Buy Now</button>
          <button class="btn btn-outline" onclick="toggleWishlistGlobal('${product.id}', this)">${isWished ? '❤️ Saved' : '🤍 Wishlist'}</button>
        </div>
      </div>
    </div>

    <div class="panel" style="margin-bottom:36px;">
      <h3 style="color:var(--secondary);margin-bottom:16px;">Customer Reviews (${product.reviews})</h3>
      <div class="reviews-grid">
        <div class="review-card">
          <div class="review-stars">★★★★★</div>
          <p>"Lovely drape and rich colour. Looks just like the photos and arrived on time."</p>
          <strong>Kavita Nair</strong>
        </div>
        <div class="review-card">
          <div class="review-stars">★★★★☆</div>
          <p>"Great value for money! The blouse fabric matches nicely with the saree border."</p>
          <strong>Meera Joshi</strong>
        </div>
        <div class="review-card">
          <div class="review-stars">★★★★★</div>
          <p>"Soft texture and comfortable to wear for hours during family functions."</p>
          <strong>Pooja Malhotra</strong>
        </div>
      </div>
    </div>
  `;
}

function switchGalleryImg(src, thumbEl) {
  const mainImg = document.getElementById('main-gallery-img');
  if (mainImg) mainImg.src = src;
  document.querySelectorAll('.gallery-thumb').forEach(el => el.classList.remove('active'));
  if (thumbEl) thumbEl.classList.add('active');
}

function selectColorSwatch(btn) {
  document.querySelectorAll('.color-swatch').forEach(el => el.classList.remove('active'));
  btn.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('products-listing-grid')) {
    readUrlFilters();
    renderCategoryFilterOptions();
    applyFiltersAndRender();

    document.querySelectorAll('input[name="priceFilter"]').forEach(radio => {
      radio.addEventListener('change', e => {
        filterState.priceRange = e.target.value;
        filterState.page = 1;
        applyFiltersAndRender();
      });
    });

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', e => {
        filterState.sort = e.target.value;
        applyFiltersAndRender();
      });
    }

    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetAllFilters);
    }

    const searchForm = document.getElementById('header-search-form');
    if (searchForm) {
      searchForm.addEventListener('submit', e => {
        e.preventDefault();
        const val = document.getElementById('header-search-input').value.trim();
        filterState.search = val.toLowerCase();
        filterState.page = 1;
        applyFiltersAndRender();
      });
    }
  }

  initProductDetailsPage();
});
