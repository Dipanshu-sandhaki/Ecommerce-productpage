/* ============================================================
   LUXORA — product-detail.js  (v1: Flipkart-style detail modal)

   Completely standalone — reads globals from script.js:
     products, cart, wishlist,
     addToCart(), toggleWishlist(),
     updateCartCardUI(), updateWishCardUI(),
     updateWishlistBadge(), updateCartBadge()
   ============================================================ */

'use strict';

// ─── Gallery images per product (main + 3 extra shots) ────────
const PD_GALLERY = {
    1: [
        'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?auto=format&fit=crop&w=900&q=80',
    ],
    2: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=80',
    ],
    3: [
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1473496169904-658ba7574f0a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=900&q=80',
    ],
    4: [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
    ],
    5: [
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1548624149-f9b7e66c0a5a?auto=format&fit=crop&w=900&q=80',
    ],
    6: [
        'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1584736286279-0e5e06e2cc8c?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1549989476-69a92fa57c36?auto=format&fit=crop&w=900&q=80',
    ],
    7: [
        'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1493106641515-5d3f6cac4d30?auto=format&fit=crop&w=900&q=80',
    ],
    8: [
        'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1614786269829-d24616faf56d?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?auto=format&fit=crop&w=900&q=80',
    ],
    9: [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1604644401890-0bd678c83788?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80',
    ],
    10: [
        'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1564221710304-0b37c8b4d729?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1595457097571-f28f7dbd0e57?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=900&q=80',
    ],
    11: [
        'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    ],
    12: [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1600717535275-0b18ede2f7fc?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80',
    ],
    13: [
        'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1567538096621-38d2284b23ff?auto=format&fit=crop&w=900&q=80',
    ],
    14: [
        'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    ],
    15: [
        'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
    ],
    16: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&w=900&q=80',
    ],
};

// ─── Product descriptions ─────────────────────────────────────
const PD_DESC = {
    1:  'Crafted from full-grain Italian leather with polished brass hardware. Structured silhouette, plush suede lining, three interior compartments, a zip pocket, and a removable adjustable crossbody strap.',
    2:  'Swiss-inspired minimalist timepiece with a 40mm stainless steel case, sapphire crystal glass, and a genuine leather strap. Water-resistant to 30m with a 42-hour power reserve.',
    3:  'UV400-protected designer lenses in a hand-polished lightweight acetate frame. Polarised optics reduce glare and enhance colour depth — built for effortless all-day wear.',
    4:  'Court-to-street sneakers on a cushioned OrthoFoam™ midsole. Breathable mesh upper with genuine leather overlays and a vulcanised rubber outsole for lasting grip.',
    5:  'Double-faced pure wool coat in a relaxed tailored silhouette. Notched lapels, two patch pockets, and a full interior lining — a wardrobe investment built to last decades.',
    6:  'Hand-rolled 100% mulberry silk with a hand-stitched rolled border. Original artwork print; each piece is individually numbered and arrives in a ribbon-tied gift box.',
    7:  'Hand-thrown stoneware with a speckled matte glaze and a watertight food-safe interior. Fired at high temperature for structural integrity. Height 28 cm, opening 6 cm.',
    8:  'Slim bifold in vegetable-tanned full-grain leather. Six card slots, two cash compartments, and a transparent ID window. Develops a rich personalised patina over time.',
    9:  'Two-ply pure cashmere crew-neck sweater — exceptionally lightweight yet warm. Ribbed cuffs and hem; machine washable on the delicate cycle with a gentle wool detergent.',
    10: 'Heavyweight 16 oz undyed natural canvas tote with double-reinforced drop handles and an interior zip pocket. Maintains its shape; gets more characterful with every use.',
    11: 'Modular solid bamboo desk organiser with five individually sized compartments, anti-slip silicone base, and a food-safe natural lacquer finish. No assembly required.',
    12: '27L carry-on backpack in water-resistant 900D recycled nylon. 15.6" padded laptop sleeve, ergonomic air-mesh shoulder straps, and a pass-through luggage handle sleeve.',
    13: 'Set of four 50×50 cm feather-insert cushions in a printed linen-cotton blend. Concealed zips, fully removable covers, dry-clean recommended. Mix and match freely.',
    14: 'Selvedge denim trucker jacket stonewashed to a perfectly lived-in character. Classic five-pocket silhouette with adjustable side tabs at hem for a tailored fit.',
    15: '256-page large-format photography and design compendium featuring 200+ full-bleed images. Hardcover with a foil-stamped spine and a lay-flat sewn binding.',
    16: '40mm over-ear wireless headphones with active noise cancellation, 30-hour battery life, Bluetooth 5.3, and premium protein-leather earcups. Foldable for easy travel.',
};

// ─── Module state ─────────────────────────────────────────────
let _currentProduct  = null;
let _activeImgIndex  = 0;
let _images          = [];

// ─── Cached DOM references ────────────────────────────────────
let _overlay, _modal, _mainImg, _thumbsWrap, _lens, _zoomResult;
let _prevBtn, _nextBtn, _dotsWrap, _infoPanel, _zoomContainer;

// ─── Helpers ─────────────────────────────────────────────────
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

function _isTouchDevice() {
    return window.matchMedia('(pointer: coarse)').matches;
}

// ─── Build & inject modal HTML (called once on DOMContentLoaded)
function _buildModal() {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
    <div class="pd-overlay" id="pdOverlay" role="dialog" aria-modal="true"
         aria-label="Product detail" aria-hidden="true">
        <div class="pd-modal" id="pdModal">

            <!-- Close -->
            <button class="pd-close" id="pdClose" aria-label="Close product detail">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="2.5" width="15" height="15">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6"  y1="6" x2="18" y2="18"/>
                </svg>
            </button>

            <!-- ── Gallery ── -->
            <div class="pd-gallery" id="pdGallery">
                <div class="pd-thumbs" id="pdThumbs"></div>

                <div class="pd-image-area" id="pdImageArea">
                    <div class="pd-zoom-container" id="pdZoomContainer">
                        <img id="pdMainImg" class="pd-main-img" src="" alt=""
                             draggable="false">
                        <div  class="pd-lens"      id="pdLens"></div>
                        <span class="pd-zoom-hint" id="pdZoomHint">Hover to zoom</span>
                    </div>

                    <!-- Prev / Next arrows -->
                    <button class="pd-img-nav pd-img-nav-prev" id="pdPrev" aria-label="Previous image">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.5" width="13" height="13">
                            <polyline points="15,18 9,12 15,6"/>
                        </svg>
                    </button>
                    <button class="pd-img-nav pd-img-nav-next" id="pdNext" aria-label="Next image">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.5" width="13" height="13">
                            <polyline points="9,18 15,12 9,6"/>
                        </svg>
                    </button>

                    <!-- Mobile dot indicators -->
                    <div class="pd-dots" id="pdDots"></div>
                </div>
            </div>

            <!-- ── Product info ── -->
            <div class="pd-info" id="pdInfo"></div>

            <!-- ── Zoom result panel (overlays info on hover) ── -->
            <div class="pd-zoom-result" id="pdZoomResult"></div>

        </div>
    </div>`;

    document.body.appendChild(wrapper.firstElementChild);

    // Cache refs
    _overlay      = document.getElementById('pdOverlay');
    _modal        = document.getElementById('pdModal');
    _mainImg      = document.getElementById('pdMainImg');
    _thumbsWrap   = document.getElementById('pdThumbs');
    _lens         = document.getElementById('pdLens');
    _zoomResult   = document.getElementById('pdZoomResult');
    _prevBtn      = document.getElementById('pdPrev');
    _nextBtn      = document.getElementById('pdNext');
    _dotsWrap     = document.getElementById('pdDots');
    _infoPanel    = document.getElementById('pdInfo');
    _zoomContainer= document.getElementById('pdZoomContainer');

    _bindBaseEvents();
    _initZoom();
}

// ─── Base events (close, keyboard, prev/next) ─────────────────
function _bindBaseEvents() {
    // Close on X or backdrop
    document.getElementById('pdClose').addEventListener('click', pdClose);
    _overlay.addEventListener('click', e => { if (e.target === _overlay) pdClose(); });

    // Keyboard
    document.addEventListener('keydown', e => {
        if (!_overlay.classList.contains('pd-open')) return;
        if (e.key === 'Escape')      { pdClose(); return; }
        if (e.key === 'ArrowRight')  _pdSetImage(_activeImgIndex + 1);
        if (e.key === 'ArrowLeft')   _pdSetImage(_activeImgIndex - 1);
    });

    // Prev / Next
    _prevBtn.addEventListener('click', () => _pdSetImage(_activeImgIndex - 1));
    _nextBtn.addEventListener('click', () => _pdSetImage(_activeImgIndex + 1));

    // Delegated clicks on info panel (buttons re-rendered on open)
    _infoPanel.addEventListener('click', e => {
        if (!_currentProduct) return;
        const id = _currentProduct.id;

        if (e.target.closest('#pdAddBtn')) {
            addToCart(id, null);
            _syncActionButtons();
            return;
        }
        if (e.target.closest('#pdWishBtn')) {
            toggleWishlist(id, e);
            _syncActionButtons();
        }
    });

    // Touch swipe on image area
    _initSwipe();
}

// ─── Touch swipe (mobile gallery nav) ────────────────────────
function _initSwipe() {
    let startX = 0;
    const area = document.getElementById('pdImageArea');
    area.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    area.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) _pdSetImage(_activeImgIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
}

// ─── Flipkart-style zoom lens ─────────────────────────────────
function _initZoom() {
    let rafId = null;

    _zoomContainer.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch' || _isTouchDevice()) return;

        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
            const rect  = _mainImg.getBoundingClientRect();
            const imgW  = rect.width;
            const imgH  = rect.height;
            const lensW = _lens.offsetWidth;
            const lensH = _lens.offsetHeight;

            // Mouse relative to image
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;

            // Clamp lens inside image bounds
            const lensX = clamp(mx - lensW / 2, 0, imgW - lensW);
            const lensY = clamp(my - lensH / 2, 0, imgH - lensH);

            _lens.style.left    = lensX + 'px';
            _lens.style.top     = lensY + 'px';
            _lens.style.display = 'block';

            // Zoom factor: fills result panel exactly with lens region
            const resultW  = _zoomResult.offsetWidth  || 480;
            const resultH  = _zoomResult.offsetHeight || 520;
            const zoomX    = resultW / lensW;
            const zoomY    = resultH / lensH;

            _zoomResult.style.backgroundSize     = `${imgW * zoomX}px ${imgH * zoomY}px`;
            _zoomResult.style.backgroundPosition = `-${lensX * zoomX}px -${lensY * zoomY}px`;
            _zoomResult.style.display            = 'block';

            // Mark container so hint fades out
            _zoomContainer.classList.add('pd-zooming');
        });
    });

    _zoomContainer.addEventListener('pointerleave', e => {
        if (e.pointerType === 'touch') return;
        cancelAnimationFrame(rafId);
        _lens.style.display         = 'none';
        _zoomResult.style.display   = 'none';
        _zoomContainer.classList.remove('pd-zooming');
    });
}

// ─── Open product detail modal ────────────────────────────────
function pdOpen(productId) {
    const product = (typeof products !== 'undefined')
        ? products.find(p => p.id === productId)
        : null;
    if (!product) return;

    _currentProduct = product;
    _activeImgIndex = 0;
    _images = PD_GALLERY[productId] || [product.image];

    // Render sections
    _renderThumbs();
    _renderDots();
    _renderInfo(product);
    _pdSetImage(0, true);  // sets main image + active thumb

    // Lock body scroll
    document.body.classList.add('pd-body-lock');

    // Show overlay
    _overlay.setAttribute('aria-hidden', 'false');
    _overlay.classList.add('pd-open');

    // Trap focus to close button on open
    document.getElementById('pdClose').focus();
}

// ─── Close modal ──────────────────────────────────────────────
function pdClose() {
    _overlay.classList.remove('pd-open');
    _overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('pd-body-lock');

    // Reset zoom state
    _lens.style.display       = 'none';
    _zoomResult.style.display = 'none';
    _zoomContainer.classList.remove('pd-zooming');
}

// ─── Thumbnails ───────────────────────────────────────────────
function _renderThumbs() {
    _thumbsWrap.innerHTML = _images.map((src, i) => `
        <img class="pd-thumb" data-idx="${i}" src="${src}"
             alt="View ${i + 1}" loading="lazy"
             onerror="this.src='https://placehold.co/80x80/f0f0f0/999?text=?'">`
    ).join('');

    // Delegated thumb click — avoids re-attaching per image
    _thumbsWrap.onclick = e => {
        const thumb = e.target.closest('.pd-thumb');
        if (thumb) _pdSetImage(parseInt(thumb.dataset.idx, 10));
    };
}

// ─── Mobile dot indicators ────────────────────────────────────
function _renderDots() {
    if (_images.length <= 1) { _dotsWrap.innerHTML = ''; return; }
    _dotsWrap.innerHTML = _images.map((_, i) =>
        `<button class="pd-dot${i === 0 ? ' active' : ''}" data-idx="${i}"
                 aria-label="Go to image ${i + 1}"></button>`
    ).join('');

    _dotsWrap.onclick = e => {
        const dot = e.target.closest('.pd-dot');
        if (dot) _pdSetImage(parseInt(dot.dataset.idx, 10));
    };
}

function _updateDots(index) {
    _dotsWrap.querySelectorAll('.pd-dot').forEach((d, i) =>
        d.classList.toggle('active', i === index)
    );
}

// ─── Switch active gallery image ──────────────────────────────
function _pdSetImage(index, immediate = false) {
    _activeImgIndex = clamp(index, 0, _images.length - 1);
    const src = _images[_activeImgIndex];

    // Fade main image during switch
    if (!immediate) {
        _mainImg.classList.add('pd-img-switching');
        setTimeout(() => {
            _mainImg.src = src;
            _mainImg.alt = _currentProduct ? _currentProduct.name : '';
            _mainImg.classList.remove('pd-img-switching');
        }, 120);
    } else {
        _mainImg.src = src;
        _mainImg.alt = _currentProduct ? _currentProduct.name : '';
    }

    // Error fallback
    _mainImg.onerror = () => {
        _mainImg.src = 'https://placehold.co/800x600/f0f0f0/999?text=Image+unavailable';
    };

    // Sync zoom result background
    _zoomResult.style.backgroundImage = `url('${src}')`;
    _zoomResult.style.display         = 'none';
    _lens.style.display               = 'none';

    // Update thumbnails active state
    _thumbsWrap.querySelectorAll('.pd-thumb').forEach((t, i) => {
        const active = i === _activeImgIndex;
        t.classList.toggle('pd-thumb-active', active);
        if (active) t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    });

    // Update dots
    _updateDots(_activeImgIndex);

    // Show/hide prev-next arrows
    _prevBtn.style.visibility = _activeImgIndex > 0                    ? 'visible' : 'hidden';
    _nextBtn.style.visibility = _activeImgIndex < _images.length - 1  ? 'visible' : 'hidden';
}

// ─── Render info panel ────────────────────────────────────────
function _renderInfo(product) {
    const inCart       = (typeof cart !== 'undefined') && cart.has(product.id);
    const cartQty      = inCart ? cart.get(product.id).qty : 0;
    const isWishlisted = (typeof wishlist !== 'undefined') && wishlist.has(product.id);

    const desc         = PD_DESC[product.id] || `Premium ${product.name} from our curated collection.`;
    const fullStars    = Math.floor(product.rating);
    const emptyStars   = 5 - fullStars;
    const starHTML     = '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
    // Deterministic review count — no randomness so it's stable across opens
    const reviewCount  = ((product.id * 179 + product.price * 3) % 800) + 120;
    const isFreeShip   = product.price >= 200;

    _infoPanel.innerHTML = `
        <div class="pd-cat">${product.category}</div>
        <h2 class="pd-name">${product.name}</h2>

        <div class="pd-rating-row">
            <span class="pd-stars" aria-label="${product.rating} out of 5">${starHTML}</span>
            <span class="pd-rating-num">${product.rating}</span>
            <span class="pd-review-count">${reviewCount} reviews</span>
        </div>

        <div class="pd-price-row">
            <span class="pd-price">$${product.price}</span>
            <span class="pd-price-note">inc. tax</span>
        </div>

        <div class="pd-divider"></div>

        <p class="pd-desc">${desc}</p>

        <div class="pd-attrs">
            <div class="pd-attr">
                <span class="pd-attr-key">Category</span>
                <span class="pd-attr-val">${product.category}</span>
            </div>
            <div class="pd-attr">
                <span class="pd-attr-key">Colour</span>
                <span class="pd-attr-val">${product.color}</span>
            </div>
            <div class="pd-attr">
                <span class="pd-attr-key">Rating</span>
                <span class="pd-attr-val">${product.rating} / 5.0</span>
            </div>
            <div class="pd-attr">
                <span class="pd-attr-key">Shipping</span>
                <span class="pd-attr-val" style="color:${isFreeShip ? '#2d7a4f' : 'inherit'}">
                    ${isFreeShip ? 'Free' : `Standard ($12) — add $${200 - product.price} for free`}
                </span>
            </div>
        </div>

        <div class="pd-divider"></div>

        <div class="pd-actions">
            <button class="pd-add-btn${inCart ? ' in-cart' : ''}" id="pdAddBtn"
                    aria-label="${inCart ? 'Already in bag, add more' : 'Add to bag'}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="2" width="18" height="18">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                <span class="pd-btn-label">
                    ${inCart ? `In Bag (${cartQty}) — Add More` : 'Add to Bag'}
                </span>
            </button>

            <button class="pd-wish-btn${isWishlisted ? ' wishlisted' : ''}" id="pdWishBtn"
                    aria-pressed="${isWishlisted}"
                    aria-label="${isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}">
                <svg class="pd-wish-icon" viewBox="0 0 24 24" width="17" height="17"
                     stroke="currentColor" stroke-width="2"
                     fill="${isWishlisted ? 'currentColor' : 'none'}">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06
                             a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78
                             1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                <span class="pd-wish-label">
                    ${isWishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
                </span>
            </button>

            <p class="pd-shipping${isFreeShip ? ' pd-free' : ''}">
                ${isFreeShip
                    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2.5" width="13" height="13">
                           <polyline points="20,6 9,17 4,12"/>
                       </svg>
                       Free shipping on this order`
                    : `📦 Add $${200 - product.price} more for free shipping`}
            </p>
        </div>`;
}

// ─── Sync action buttons after cart / wishlist state changes ──
// Called after addToCart / toggleWishlist so buttons stay current
// without re-rendering the entire info panel (surgical update).
function _syncActionButtons() {
    if (!_currentProduct) return;
    const product = _currentProduct;
    const id      = product.id;

    const inCart       = (typeof cart !== 'undefined') && cart.has(id);
    const cartQty      = inCart ? cart.get(id).qty : 0;
    const isWishlisted = (typeof wishlist !== 'undefined') && wishlist.has(id);

    // ── Add button ──
    const addBtn   = document.getElementById('pdAddBtn');
    const addLabel = addBtn && addBtn.querySelector('.pd-btn-label');
    if (addBtn) {
        addBtn.classList.toggle('in-cart', inCart);
        addBtn.setAttribute('aria-label', inCart ? 'Already in bag, add more' : 'Add to bag');
    }
    if (addLabel) {
        addLabel.textContent = inCart ? `In Bag (${cartQty}) — Add More` : 'Add to Bag';
    }

    // ── Wishlist button ──
    const wishBtn   = document.getElementById('pdWishBtn');
    const wishLabel = wishBtn && wishBtn.querySelector('.pd-wish-label');
    const wishIcon  = wishBtn && wishBtn.querySelector('.pd-wish-icon');
    if (wishBtn) {
        wishBtn.classList.toggle('wishlisted', isWishlisted);
        wishBtn.setAttribute('aria-pressed', String(isWishlisted));
        wishBtn.setAttribute('aria-label', isWishlisted ? 'Remove from wishlist' : 'Save to wishlist');
    }
    if (wishLabel) {
        wishLabel.textContent = isWishlisted ? 'Saved to Wishlist' : 'Save to Wishlist';
    }
    if (wishIcon) {
        wishIcon.setAttribute('fill', isWishlisted ? 'currentColor' : 'none');
    }
}

// ─── Card click delegation ────────────────────────────────────
// Uses document-level delegation so it works through grid re-renders.
function _bindCardClicks() {
    document.addEventListener('click', e => {
        const card = e.target.closest('.product-card');
        if (!card) return;

        // Skip clicks on any interactive card element
        if (e.target.closest(
            '.wish-btn, .overlay-btn, .mobile-add-btn, .card-overlay, .qty-btn, .item-remove-btn'
        )) return;

        const id = parseInt(card.dataset.id, 10);
        if (!isNaN(id)) pdOpen(id);
    });
}

// ─── Boot ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    _buildModal();
    _bindCardClicks();
});