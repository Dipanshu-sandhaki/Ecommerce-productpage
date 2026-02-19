// ============================================================
// LUXORA — script.js  (v4: surgical updates — zero flicker)
// ============================================================

// ─── Product Data ────────────────────────────────────────────
const products = [
    { id: 1,  name: "Classic Leather Bag",   category: "Accessories", price: 189, color: "Black",    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80", rating: 4.5 },
    { id: 2,  name: "Minimalist Watch",      category: "Accessories", price: 249, color: "Black",    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80", rating: 4.8 },
    { id: 3,  name: "Designer Sunglasses",   category: "Accessories", price: 159, color: "Black",    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80", rating: 4.6 },
    { id: 4,  name: "Premium Sneakers",      category: "Fashion",     price: 179, color: "White",    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80", rating: 4.7 },
    { id: 5,  name: "Wool Coat",             category: "Fashion",     price: 399, color: "Neutral",  image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80", rating: 4.9 },
    { id: 6,  name: "Silk Scarf",            category: "Accessories", price: 89,  color: "Colorful", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80", rating: 4.4 },
    { id: 7,  name: "Ceramic Vase",          category: "Home",        price: 129, color: "Neutral",  image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80", rating: 4.5 },
    { id: 8,  name: "Leather Wallet",        category: "Accessories", price: 79,  color: "Black",    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80", rating: 4.6 },
    { id: 9,  name: "Cashmere Sweater",      category: "Fashion",     price: 289, color: "Neutral",  image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80", rating: 4.8 },
    { id: 10, name: "Canvas Tote",           category: "Accessories", price: 69,  color: "White",    image: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=800&q=80", rating: 4.3 },
    { id: 11, name: "Desk Organizer",        category: "Lifestyle",   price: 45,  color: "Neutral",  image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=800&q=80", rating: 4.4 },
    { id: 12, name: "Travel Backpack",       category: "Accessories", price: 199, color: "Black",    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80", rating: 4.7 },
    { id: 13, name: "Throw Pillow Set",      category: "Home",        price: 89,  color: "Colorful", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80", rating: 4.5 },
    { id: 14, name: "Denim Jacket",          category: "Fashion",     price: 149, color: "Neutral",  image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80", rating: 4.6 },
    { id: 15, name: "Coffee Table Book",     category: "Lifestyle",   price: 59,  color: "Colorful", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80", rating: 4.7 },
    { id: 16, name: "Wireless Headphones",   category: "Accessories", price: 299, color: "Black",    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80", rating: 4.8 },
];

// ─── State ──────────────────────────────────────────────────
let filteredProducts = [...products];
let currentView      = 'grid';
let searchQuery      = '';
let isInitialLoad    = true;

// Cart:     Map<productId, { product, qty }>
const cart     = new Map();
// Wishlist: Map<productId, product>
const wishlist = new Map();

// ─── Anti-flicker render pipeline ───────────────────────────
// scheduleRender is ONLY for filter/sort/search changes — not cart/wishlist ops.
let renderDebounce = null;
let fadeTimer      = null;
const FADE_MS      = 150;

function scheduleRender(productsToDisplay, immediate = false) {
    clearTimeout(renderDebounce);
    renderDebounce = setTimeout(() => commitRender(productsToDisplay), immediate ? 0 : 60);
}

function commitRender(productsToDisplay) {
    const grid = document.getElementById('productsGrid');
    grid.classList.add('is-fading');
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => {
        grid.innerHTML = buildCardsHTML(productsToDisplay);
        void grid.offsetHeight;
        grid.classList.remove('is-fading');
        updateResultCount(productsToDisplay.length);
        updateActiveFilters();
    }, FADE_MS);
}

// ─── Card HTML builder (pure — no side effects) ─────────────
function buildCardsHTML(productsToDisplay) {
    if (productsToDisplay.length === 0) {
        return `
        <div class="no-results">
            <div class="no-results-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your filters or search term, or
               <button class="inline-reset" onclick="resetFilters()">reset all filters</button>
               to browse everything.</p>
        </div>`;
    }

    return productsToDisplay.map((product, index) => {
        const fullStars  = Math.floor(product.rating);
        const emptyStars = 5 - fullStars;
        const starHTML   = '★'.repeat(fullStars) + '☆'.repeat(emptyStars);

        const badge = product.rating >= 4.8 ? '<span class="badge badge-top">Top Rated</span>'
                    : product.price  <= 89  ? '<span class="badge badge-value">Great Value</span>'
                    : '';

        const isWishlisted = wishlist.has(product.id);
        const inCart       = cart.has(product.id);
        const cartQty      = inCart ? cart.get(product.id).qty : 0;

        const staggerStyle = isInitialLoad
            ? `style="animation-delay:${Math.min(index * 55, 500)}ms"` : '';

        return `
        <div class="product-card ${isInitialLoad ? 'card-enter' : ''}" data-id="${product.id}" ${staggerStyle}>
            <div class="product-img-wrap">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy"
                     onerror="this.src='https://placehold.co/800x600/f0f0f0/999?text=Image+unavailable'"/>
                ${badge}

                <button class="wish-btn ${isWishlisted ? 'wishlisted' : ''}"
                    onclick="toggleWishlist(${product.id}, event)"
                    title="${isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}"
                    aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
                    aria-pressed="${isWishlisted}">
                    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2"
                         fill="${isWishlisted ? 'currentColor' : 'none'}">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>

                <div class="card-overlay">
                    <button class="overlay-btn" onclick="addToCart(${product.id}, event)">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17">
                            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                            <line x1="3" y1="6" x2="21" y2="6"/>
                            <path d="M16 10a4 4 0 0 1-8 0"/>
                        </svg>
                        ${inCart ? `Add Again (${cartQty} in bag)` : 'Add to Bag'}
                    </button>
                </div>
            </div>

            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-footer">
                    <div class="product-price">$${product.price}</div>
                    <div class="product-rating" title="${product.rating} out of 5">
                        <span class="stars">${starHTML}</span>
                        <span class="rating-num">${product.rating}</span>
                    </div>
                </div>
                <button class="mobile-add-btn" onclick="addToCart(${product.id}, event)">
                    ${inCart ? `In Bag (${cartQty}) · Add More` : 'Add to Bag'}
                </button>
            </div>
        </div>`;
    }).join('');
}

// ─── displayProducts wrapper ─────────────────────────────────
function displayProducts(productsToDisplay) {
    scheduleRender(productsToDisplay);
}

// ─── applyFilters ─────────────────────────────────────────────
function applyFilters() {
    let filtered = [...products];

    const categories = [];
    if (document.getElementById('fashion').checked)     categories.push('Fashion');
    if (document.getElementById('accessories').checked) categories.push('Accessories');
    if (document.getElementById('lifestyle').checked)   categories.push('Lifestyle');
    if (document.getElementById('home').checked)        categories.push('Home');
    if (categories.length > 0) filtered = filtered.filter(p => categories.includes(p.category));

    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

    if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.color.toLowerCase().includes(q)
        );
    }

    filteredProducts = filtered;
    sortProducts();
}

// ─── sortProducts ─────────────────────────────────────────────
function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    let sorted = [...filteredProducts];
    switch (sortValue) {
        case 'price-low':  sorted.sort((a, b) => a.price - b.price);            break;
        case 'price-high': sorted.sort((a, b) => b.price - a.price);            break;
        case 'rating':     sorted.sort((a, b) => b.rating - a.rating);          break;
        case 'name':       sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    scheduleRender(sorted);
}

// ─── resetFilters ─────────────────────────────────────────────
function resetFilters() {
    document.querySelectorAll('aside.filter-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
    const min = document.getElementById('minPrice'); if (min) min.value = '';
    const max = document.getElementById('maxPrice'); if (max) max.value = '';
    searchQuery = '';
    const searchEl = document.getElementById('globalSearch');
    if (searchEl) searchEl.value = '';
    toggleSearchClear();
    filteredProducts = [...products];
    scheduleRender(filteredProducts, true);
    showToast('All filters cleared', 'info');
}

// ─── INIT ────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    const skeleton = document.getElementById('skeletonGrid');
    const grid     = document.getElementById('productsGrid');

    grid.innerHTML = buildCardsHTML(filteredProducts);
    updateResultCount(filteredProducts.length);

    renderWishlistDrawer();
    renderCartDrawer();

    setTimeout(() => {
        skeleton.classList.add('skeleton-done');
        grid.classList.add('grid-ready');
        setTimeout(() => { skeleton.style.display = 'none'; isInitialLoad = false; }, 400);
    }, 850);
});

// ─── Search ──────────────────────────────────────────────────
let searchDebounce = null;

function handleSearch(value) {
    searchQuery = value;
    toggleSearchClear();
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => applyFilters(), 200);
}

function clearSearch() {
    searchQuery = '';
    document.getElementById('globalSearch').value = '';
    toggleSearchClear();
    applyFilters();
}

function toggleSearchClear() {
    const btn = document.getElementById('searchClear');
    if (!btn) return;
    const show = searchQuery.trim() !== '';
    btn.style.opacity       = show ? '1' : '0';
    btn.style.pointerEvents = show ? 'auto' : 'none';
}

// ═══════════════════════════════════════════════════════════
// SURGICAL CARD UPDATE — zero flicker, no grid re-render
// ═══════════════════════════════════════════════════════════

/**
 * Updates a single product card's CTA buttons to reflect current cart state.
 * This is called instead of scheduleRender() for all cart mutations.
 */
function updateCartCardUI(productId) {
    const card = document.querySelector(`.product-card[data-id="${productId}"]`);
    if (!card) return;

    const inCart  = cart.has(productId);
    const qty     = inCart ? cart.get(productId).qty : 0;

    // Overlay button (desktop hover)
    const overlayBtn = card.querySelector('.overlay-btn');
    if (overlayBtn) {
        // Rebuild inner HTML — keep icon, update label only
        overlayBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            ${inCart ? `Add Again (${qty} in bag)` : 'Add to Bag'}`;
    }

    // Mobile add button
    const mobileBtn = card.querySelector('.mobile-add-btn');
    if (mobileBtn) {
        mobileBtn.textContent = inCart ? `In Bag (${qty}) · Add More` : 'Add to Bag';
    }
}

/**
 * Refreshes ALL visible product cards' cart UI state.
 * Used after clearCart() or moveAllToBag() where multiple cards change.
 */
function updateAllCartCardUIs() {
    document.querySelectorAll('.product-card[data-id]').forEach(card => {
        const id = parseInt(card.dataset.id, 10);
        if (!isNaN(id)) updateCartCardUI(id);
    });
}

// ─── CART ────────────────────────────────────────────────────
function addToCart(productId, event) {
    event && event.stopPropagation();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (cart.has(productId)) {
        cart.get(productId).qty += 1;
    } else {
        cart.set(productId, { product, qty: 1 });
    }

    updateCartBadge();
    renderCartDrawer();
    updateCartCardUI(productId); // ← surgical: only this card updates, grid stays still

    showToast(`"${product.name}" added to bag 🛍`, 'success', 'Undo', () => undoAddToCart(productId));
}

function undoAddToCart(productId) {
    if (!cart.has(productId)) return;
    const entry = cart.get(productId);
    if (entry.qty > 1) { entry.qty -= 1; } else { cart.delete(productId); }
    updateCartBadge();
    renderCartDrawer();
    updateCartCardUI(productId); // ← surgical
    showToast('Removed from bag', 'info');
}

function removeFromCart(productId) {
    if (!cart.has(productId)) return;
    const { product, qty } = cart.get(productId);
    cart.delete(productId);
    updateCartBadge();
    renderCartDrawer();
    updateCartCardUI(productId); // ← surgical

    showToast(`"${product.name}" removed`, 'info', 'Undo', () => {
        cart.set(productId, { product, qty });
        updateCartBadge();
        renderCartDrawer();
        updateCartCardUI(productId); // ← surgical
    });
}

function changeQty(productId, delta) {
    if (!cart.has(productId)) return;
    const entry  = cart.get(productId);
    const newQty = entry.qty + delta;
    if (newQty <= 0) { removeFromCart(productId); return; }
    entry.qty = newQty;
    updateCartBadge();
    renderCartDrawer();
    updateCartCardUI(productId); // ← surgical
}

function clearCart() {
    if (cart.size === 0) return;
    const snapshot = new Map(cart);
    const affectedIds = [...cart.keys()];
    cart.clear();
    updateCartBadge();
    renderCartDrawer();
    affectedIds.forEach(id => updateCartCardUI(id)); // ← surgical: only affected cards

    showToast('Bag cleared', 'info', 'Undo', () => {
        snapshot.forEach((val, key) => cart.set(key, val));
        updateCartBadge();
        renderCartDrawer();
        affectedIds.forEach(id => updateCartCardUI(id)); // ← surgical
    });
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    const total = [...cart.values()].reduce((s, e) => s + e.qty, 0);
    badge.textContent = total;
    badge.classList.toggle('badge-hidden', total === 0);
    if (total > 0) {
        badge.classList.remove('badge-bounce');
        void badge.offsetWidth;
        badge.classList.add('badge-bounce');
    }
}

function renderCartDrawer() {
    const body    = document.getElementById('cartDrawerBody');
    const footer  = document.getElementById('cartDrawerFooter');
    const counter = document.getElementById('cartDrawerCount');
    const entries = [...cart.values()];
    const totalQty   = entries.reduce((s, e) => s + e.qty, 0);
    const totalPrice = entries.reduce((s, e) => s + e.product.price * e.qty, 0);

    counter.textContent = totalQty === 1 ? '1 item' : `${totalQty} items`;

    if (entries.length === 0) {
        body.innerHTML = `
        <div class="drawer-empty">
            <div class="drawer-empty-icon">🛍</div>
            <p>Your bag is empty</p>
            <span>Add items from the collection to get started.</span>
        </div>`;
        footer.style.display = 'none';
        return;
    }

    body.innerHTML = entries.map(({ product, qty }) => `
    <div class="drawer-item" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name}" class="drawer-item-img" loading="lazy"
             onerror="this.src='https://placehold.co/80x80/f0f0f0/999?text=?'">
        <div class="drawer-item-info">
            <div class="drawer-item-name">${product.name}</div>
            <div class="drawer-item-cat">${product.category}</div>
            <div class="drawer-item-price">$${product.price}</div>
            <div class="drawer-item-controls">
                <button class="qty-btn" onclick="changeQty(${product.id}, -1)" aria-label="Decrease quantity">−</button>
                <span class="qty-display">${qty}</span>
                <button class="qty-btn" onclick="changeQty(${product.id}, 1)" aria-label="Increase quantity">+</button>
                <button class="item-remove-btn" onclick="removeFromCart(${product.id})" title="Remove" aria-label="Remove from bag">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                        <polyline points="3,6 5,6 21,6"/>
                        <path d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6m3,0V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2v2"/>
                    </svg>
                </button>
            </div>
        </div>
        <div class="drawer-item-total">$${product.price * qty}</div>
    </div>`).join('');

    document.getElementById('cartSubtotal').textContent = `$${totalPrice}`;
    const note = document.getElementById('cartShippingNote');
    if (totalPrice >= 200) {
        note.textContent = '✓ You qualify for free shipping!';
        note.className   = 'cart-shipping-note shipping-ok';
    } else {
        note.textContent = `Add $${200 - totalPrice} more for free shipping`;
        note.className   = 'cart-shipping-note';
    }
    footer.style.display = 'block';
}

function toggleCartDrawer() {
    _toggleDrawer('cartDrawer', 'cartBackdrop');
    _closeDrawer('wishlistDrawer', 'wishlistBackdrop');
}

// ─── WISHLIST ────────────────────────────────────────────────

function toggleWishlist(productId, event) {
    event && event.stopPropagation();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const wasWishlisted = wishlist.has(productId);
    if (wasWishlisted) {
        wishlist.delete(productId);
    } else {
        wishlist.set(productId, product);
    }

    updateWishCardUI(productId); // ← surgical: only this card's heart updates
    updateWishlistBadge();
    renderWishlistDrawer();

    const msg = wasWishlisted
        ? `"${product.name}" removed from wishlist`
        : `"${product.name}" saved to wishlist ♡`;

    showToast(msg, wasWishlisted ? 'info' : 'success', 'Undo', () => {
        if (wasWishlisted) { wishlist.set(productId, product); }
        else               { wishlist.delete(productId); }
        updateWishCardUI(productId);
        updateWishlistBadge();
        renderWishlistDrawer();
    });
}

// Surgical update: only the single card's heart — no grid re-render
function updateWishCardUI(productId) {
    const btn = document.querySelector(`.product-card[data-id="${productId}"] .wish-btn`);
    if (!btn) return;
    const isNow = wishlist.has(productId);
    btn.classList.toggle('wishlisted', isNow);
    btn.title = isNow ? 'Remove from wishlist' : 'Save to wishlist';
    btn.setAttribute('aria-pressed', String(isNow));
    const path = btn.querySelector('path');
    if (path) path.setAttribute('fill', isNow ? 'currentColor' : 'none');
}

function updateWishlistBadge() {
    const badge = document.getElementById('wishlistBadge');
    if (!badge) return;
    const count = wishlist.size;
    badge.textContent = count;
    badge.classList.toggle('badge-hidden', count === 0);
    if (count > 0) {
        badge.classList.remove('badge-bounce');
        void badge.offsetWidth;
        badge.classList.add('badge-bounce');
    }
}

function renderWishlistDrawer() {
    const body    = document.getElementById('wishlistDrawerBody');
    const footer  = document.getElementById('wishlistDrawerFooter');
    const counter = document.getElementById('wishlistDrawerCount');
    const hint    = document.getElementById('wishlistHint');
    const entries = [...wishlist.values()];

    counter.textContent = entries.length === 1 ? '1 saved' : `${entries.length} saved`;

    if (entries.length === 0) {
        body.innerHTML = `
        <div class="drawer-empty">
            <div class="drawer-empty-icon wishlist-empty-icon">♡</div>
            <p>Nothing saved yet</p>
            <span>Tap the heart on any product to save it here for later.</span>
        </div>`;
        footer.style.display = 'none';
        if (hint) hint.style.display = 'none';
        return;
    }

    if (hint) hint.style.display = 'flex';

    body.innerHTML = entries.map(product => {
        const fullStars  = Math.floor(product.rating);
        const emptyStars = 5 - fullStars;
        const starHTML   = '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
        const inCart     = cart.has(product.id);

        return `
        <div class="drawer-item wishlist-drawer-item" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="drawer-item-img" loading="lazy"
                 onerror="this.src='https://placehold.co/80x80/f0f0f0/999?text=?'">
            <div class="drawer-item-info">
                <div class="drawer-item-name">${product.name}</div>
                <div class="drawer-item-cat">${product.category}</div>
                <div class="drawer-item-price">$${product.price}</div>
                <div class="wishlist-item-rating" title="${product.rating} out of 5">
                    <span class="stars">${starHTML}</span>
                    <span class="rating-num">${product.rating}</span>
                </div>
                <button class="wishlist-move-btn ${inCart ? 'already-in-cart' : ''}"
                        onclick="moveToCart(${product.id})"
                        title="${inCart ? 'Already in bag — add another' : 'Move to bag'}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <path d="M16 10a4 4 0 0 1-8 0"/>
                    </svg>
                    ${inCart ? 'In Bag — Add More' : 'Move to Bag'}
                </button>
            </div>
            <button class="item-remove-btn wishlist-remove-btn" onclick="removeFromWishlist(${product.id})"
                    title="Remove from wishlist" aria-label="Remove from wishlist">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        </div>`;
    }).join('');

    footer.style.display = 'block';
}

// Move single item: add to cart, keep in wishlist
function moveToCart(productId) {
    addToCart(productId, null);
    renderWishlistDrawer(); // refresh move-btn state in drawer
}

// Move ALL wishlist items to cart
function moveAllToBag() {
    if (wishlist.size === 0) return;
    const affectedIds = [...wishlist.keys()];

    affectedIds.forEach(productId => {
        const product = wishlist.get(productId);
        if (cart.has(productId)) {
            cart.get(productId).qty += 1;
        } else {
            cart.set(productId, { product, qty: 1 });
        }
    });

    updateCartBadge();
    renderCartDrawer();
    renderWishlistDrawer();
    affectedIds.forEach(id => updateCartCardUI(id)); // ← surgical: only affected cards

    const count = affectedIds.length;
    showToast(
        `${count} item${count > 1 ? 's' : ''} moved to bag 🛍`,
        'success',
        'Undo',
        () => {
            affectedIds.forEach(productId => {
                if (cart.has(productId)) {
                    const entry = cart.get(productId);
                    if (entry.qty > 1) { entry.qty -= 1; }
                    else { cart.delete(productId); }
                }
            });
            updateCartBadge();
            renderCartDrawer();
            renderWishlistDrawer();
            affectedIds.forEach(id => updateCartCardUI(id)); // ← surgical
        }
    );
}

// Remove single item from wishlist
function removeFromWishlist(productId) {
    if (!wishlist.has(productId)) return;
    const product = wishlist.get(productId);
    wishlist.delete(productId);
    updateWishCardUI(productId); // ← surgical
    updateWishlistBadge();
    renderWishlistDrawer();

    showToast(`"${product.name}" removed from wishlist`, 'info', 'Undo', () => {
        wishlist.set(productId, product);
        updateWishCardUI(productId);
        updateWishlistBadge();
        renderWishlistDrawer();
    });
}

// Clear all wishlist items
function clearWishlist() {
    if (wishlist.size === 0) return;
    const snapshot  = new Map(wishlist);
    const affectedIds = [...wishlist.keys()];
    wishlist.clear();
    affectedIds.forEach(id => updateWishCardUI(id)); // ← surgical: only affected cards
    updateWishlistBadge();
    renderWishlistDrawer();

    showToast('Wishlist cleared', 'info', 'Undo', () => {
        snapshot.forEach((product, id) => wishlist.set(id, product));
        affectedIds.forEach(id => updateWishCardUI(id));
        updateWishlistBadge();
        renderWishlistDrawer();
    });
}

function toggleWishlistDrawer() {
    _toggleDrawer('wishlistDrawer', 'wishlistBackdrop');
    _closeDrawer('cartDrawer', 'cartBackdrop');
}

// ─── Drawer helpers ──────────────────────────────────────────
function _toggleDrawer(drawerId, backdropId) {
    const drawer   = document.getElementById(drawerId);
    const backdrop = document.getElementById(backdropId);
    const isOpen   = drawer.classList.contains('open');
    drawer.classList.toggle('open', !isOpen);
    backdrop.classList.toggle('open', !isOpen);
    drawer.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
    document.body.classList.toggle('drawer-open', !isOpen);
}

function _closeDrawer(drawerId, backdropId) {
    const drawer   = document.getElementById(drawerId);
    const backdrop = document.getElementById(backdropId);
    if (!drawer || !drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.side-drawer.open');
    if (!anyOpen) document.body.classList.remove('drawer-open');
}

// ─── View toggle ─────────────────────────────────────────────
function setView(mode) {
    currentView = mode;
    const grid    = document.getElementById('productsGrid');
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    grid.classList.toggle('list-view', mode === 'list');
    listBtn.classList.toggle('active', mode === 'list');
    gridBtn.classList.toggle('active', mode === 'grid');
    listBtn.setAttribute('aria-pressed', String(mode === 'list'));
    gridBtn.setAttribute('aria-pressed', String(mode === 'grid'));
}

// ─── Result count ─────────────────────────────────────────────
function updateResultCount(count) {
    const el = document.getElementById('resultCount');
    if (!el) return;
    const total = products.length;
    el.textContent = count === total ? `Showing all ${total} products` : `Showing ${count} of ${total} products`;
    el.classList.toggle('count-filtered', count < total);
}

// ─── Active filter pills ─────────────────────────────────────
function updateActiveFilters() {
    const container = document.getElementById('activeFilters');
    if (!container) return;
    container.innerHTML = '';

    ['fashion','accessories','lifestyle','home'].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.checked) {
            container.appendChild(makePill(el.value, () => { el.checked = false; applyFilters(); }));
        }
    });

    const min = document.getElementById('minPrice').value;
    const max = document.getElementById('maxPrice').value;
    if (min || max) {
        const label = min && max ? `$${min}–$${max}` : min ? `≥ $${min}` : `≤ $${max}`;
        container.appendChild(makePill(label, () => {
            document.getElementById('minPrice').value = '';
            document.getElementById('maxPrice').value = '';
            applyFilters();
        }));
    }

    if (searchQuery.trim()) {
        container.appendChild(makePill(`"${searchQuery}"`, () => clearSearch()));
    }

    container.style.display = container.children.length ? 'flex' : 'none';
}

function makePill(label, onRemove) {
    const pill = document.createElement('span');
    pill.className = 'filter-pill';
    pill.innerHTML = `${label} <button class="pill-x" title="Remove filter" aria-label="Remove filter: ${label}">✕</button>`;
    pill.querySelector('.pill-x').addEventListener('click', onRemove);
    return pill;
}

// ─── Toast notifications ─────────────────────────────────────
function showToast(message, type = 'success', actionLabel = null, actionFn = null) {
    const container = document.getElementById('toastContainer');
    const toast     = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const undoBtn = actionLabel && actionFn
        ? `<button class="toast-action">${actionLabel}</button>` : '';

    toast.innerHTML = `
        <span class="toast-msg">${message}</span>
        <div class="toast-controls">
            ${undoBtn}
            <button class="toast-close" aria-label="Dismiss">✕</button>
        </div>`;

    if (actionFn && toast.querySelector('.toast-action')) {
        toast.querySelector('.toast-action').addEventListener('click', () => {
            actionFn();
            dismissToast(toast);
        });
    }
    toast.querySelector('.toast-close').addEventListener('click', () => dismissToast(toast));

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast-visible'));
    toast._timer = setTimeout(() => dismissToast(toast), 4500);
}

function dismissToast(toast) {
    if (!toast || toast._dismissed) return;
    toast._dismissed = true;
    clearTimeout(toast._timer);
    toast.classList.remove('toast-visible');
    toast.classList.add('toast-hide');
    setTimeout(() => toast.remove(), 350);
}

// ─── Helpers ─────────────────────────────────────────────────
function getCurrentSortedProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    let sorted = [...filteredProducts];
    switch (sortValue) {
        case 'price-low':  sorted.sort((a, b) => a.price - b.price);            break;
        case 'price-high': sorted.sort((a, b) => b.price - a.price);            break;
        case 'rating':     sorted.sort((a, b) => b.rating - a.rating);          break;
        case 'name':       sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return sorted;
}