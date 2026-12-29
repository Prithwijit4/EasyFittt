(() => {
  'use strict';

  const PRODUCTS = [
    {
      id: 'ef-01',
      name: 'Boxy Heavyweight Tee — Stone',
      category: 'essentials',
      price: 1899,
      tag: 'New',
      fabric: '280 GSM Combed Cotton',
      fit: 'Dropped Shoulder / Boxy',
      desc: 'Our signature everyday tee knitted from dense 280 GSM combed cotton. Features a slightly cropped body, thick 2.5cm ribbed collar, and enzyme-washed matte handfeel.',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'ef-02',
      name: 'Structured Studio Overshirt',
      category: 'outerwear',
      price: 4299,
      tag: 'Limited',
      fabric: '340 GSM Cotton Twill',
      fit: 'Relaxed Straight',
      desc: 'Architectural utility overshirt built with double-layer chest pockets, concealed placket buttons, and crisp structured cuffs that layer cleanly over tees or knitwear.',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'ef-03',
      name: 'Loopback Essential Hoodie',
      category: 'essentials',
      price: 3899,
      tag: 'Bestseller',
      fabric: '420 GSM French Terry',
      fit: 'Oversized / No-Drawstring',
      desc: 'Minimalist double-lined hood with zero dangling drawstrings. Heavyweight 420 GSM loopback terry delivers effortless drape and all-day warmth.',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'ef-04',
      name: 'Pleated Wide-Leg Trouser',
      category: 'bottoms',
      price: 3499,
      tag: 'New',
      fabric: '290 GSM Linen-Cotton',
      fit: 'Wide / Full Drape',
      desc: 'Single-pleat tailored trousers cut from a breathable raw linen and cotton blend. Designed to break cleanly over minimalist sneakers or leather loafers.',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'ef-05',
      name: 'Chore Jacket — Warm Charcoal',
      category: 'outerwear',
      price: 6499,
      tag: 'Drop 01',
      fabric: '380 GSM Brushed Canvas',
      fit: 'Relaxed Layering',
      desc: 'Inspired by vintage atelier workwear, reinterpreted with clean tonal topstitching, reinforced welt pockets, and a garment-dyed matte charcoal finish.',
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'ef-06',
      name: 'Raw Hem Relaxed Sweatpant',
      category: 'bottoms',
      price: 2999,
      tag: 'Core',
      fabric: '360 GSM Fleece Cotton',
      fit: 'Straight Open Hem',
      desc: 'Elevated loungewear engineered for the street. Clean open-hem silhouette with concealed elastic waist and deep zippered side pockets.',
      image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'ef-07',
      name: 'Heavy Canvas Atelier Tote',
      category: 'accessories',
      price: 1999,
      tag: 'New',
      fabric: '450 GSM Duck Canvas',
      fit: 'One Size / 24L',
      desc: 'Oversized studio tote with triple-stitched gusset base, internal laptop sleeve, and minimalist tonal EasyFittt® woven label.',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'ef-08',
      name: 'Washed Twill 6-Panel Cap',
      category: 'accessories',
      price: 1899,
      tag: 'Core',
      fabric: '240 GSM Peached Twill',
      fit: 'Adjustable Strap',
      desc: 'Unstructured low-profile cap with brushed bronze metal buckle and subtle embroidered monogram.',
      image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=85'
    }
  ];

  const LOOKBOOK = [
    { id: 'lb-1', className: 'lb-1', title: 'Look 01 — Concrete & Linen', sub: 'Drop 01 / Studio Campaign', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85' },
    { id: 'lb-2', className: 'lb-2', title: 'Look 02 — Layered Silhouette', sub: 'Heavyweight Basics', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85' },
    { id: 'lb-3', className: 'lb-3', title: 'Look 03 — Neutral Drape', sub: 'Tailored Relaxed', img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85' },
    { id: 'lb-4', className: 'lb-4', title: 'Look 04 — Utility Detail', sub: 'Structured Outerwear', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=85' },
    { id: 'lb-5', className: 'lb-5', title: 'Look 05 — Atelier Archive', sub: 'Small-Batch Production', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=85' },
    { id: 'lb-6', className: 'lb-6', title: 'Look 06 — Monochrome Form', sub: 'EasyFittt® Studio', img: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=85' }
  ];

  const SIZES = ['S', 'M', 'L', 'XL'];
  const FREE_SHIPPING_THRESHOLD = 3500;
  const CART_KEY = 'easyfittt_cart';

  const productMap = new Map(PRODUCTS.map((p) => [p.id, p]));
  const lookbookMap = new Map(LOOKBOOK.map((l) => [l.id, l]));

  const $ = (id) => document.getElementById(id);
  const el = {
    productGrid: $('productGrid'),
    lookbookGrid: $('lookbookGrid'),
    toastContainer: $('toastContainer'),
    navCartCount: $('navCartCount'),
    drawerCartCount: $('drawerCartCount'),
    shippingFill: $('shippingFill'),
    shippingPct: $('shippingPct'),
    shippingMsg: $('shippingMsg'),
    cartSubtotal: $('cartSubtotal'),
    cartItems: $('cartItems'),
    backdrop: $('backdrop'),
    cartDrawer: $('cartDrawer'),
    quickViewModal: $('quickViewModal'),
    searchOverlay: $('searchOverlay'),
    lightbox: $('lightbox'),
    mobileDrawer: $('mobileDrawer'),
    qvImg: $('qvImg'),
    qvCategory: $('qvCategory'),
    qvTitle: $('qvTitle'),
    qvPrice: $('qvPrice'),
    qvDesc: $('qvDesc'),
    qvFabric: $('qvFabric'),
    qvFit: $('qvFit'),
    qvSizes: $('qvSizes'),
    searchInput: $('searchInput'),
    searchResults: $('searchResults'),
    lightboxImg: $('lightboxImg'),
    lightboxTitle: $('lightboxTitle'),
    lightboxSub: $('lightboxSub'),
    newsletterEmail: $('newsletterEmail')
  };

  const state = {
    cart: JSON.parse(localStorage.getItem(CART_KEY) || '[]'),
    selectedSizes: {},
    qvProduct: null,
    qvSize: 'M'
  };

  const formatINR = (amount) => `₹${Number(amount).toLocaleString('en-IN')}`;
  const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  const findCartItem = (id, size) => state.cart.find((item) => item.id === id && item.size === size);

  const showToast = (msg) => {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.cssText = 'opacity:0;transform:translateY(8px);transition:all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  };

  const toggleOverlay = (target) => {
    [el.cartDrawer, el.quickViewModal, el.searchOverlay, el.lightbox, el.mobileDrawer]
      .forEach((node) => node.classList.remove('open'));
    el.backdrop.classList.remove('active');
    document.body.classList.remove('no-scroll');

    if (!target) return;
    if (target !== el.lightbox && target !== el.mobileDrawer) {
      el.backdrop.classList.add('active');
    }
    target.classList.add('open');
    document.body.classList.add('no-scroll');
  };

  const renderProducts = (filter = 'all') => {
    const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
    el.productGrid.innerHTML = list.map((p) => {
      const activeSize = state.selectedSizes[p.id] || 'M';
      return `
        <article class="product-card reveal is-visible" data-id="${p.id}">
          <div class="product-media" data-quickview="${p.id}">
            <span class="product-tag">${p.tag}</span>
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <div class="product-quick-overlay">
              <div class="size-pills" data-size-group="${p.id}">
                ${SIZES.map((s) => `<button type="button" class="size-pill${s === activeSize ? ' selected' : ''}" data-product="${p.id}" data-size="${s}">${s}</button>`).join('')}
              </div>
              <button type="button" class="quick-add-btn" data-add="${p.id}">Add to Bag</button>
            </div>
          </div>
          <div class="product-info">
            <div class="product-info-top">
              <h3 class="product-title" data-quickview="${p.id}">${p.name}</h3>
              <span class="product-price">${formatINR(p.price)}</span>
            </div>
            <span class="product-meta">${p.fabric}</span>
          </div>
        </article>
      `;
    }).join('');
  };

  const renderLookbook = () => {
    el.lookbookGrid.innerHTML = LOOKBOOK.map((item) => `
      <div class="lookbook-item ${item.className} reveal" data-lb-id="${item.id}">
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
        <div class="lookbook-caption">
          <span>${item.title}</span>
          <span>Expand &nearr;</span>
        </div>
      </div>
    `).join('');
  };

  const updateCartUI = () => {
    let totalItems = 0;
    let subtotal = 0;
    for (const item of state.cart) {
      totalItems += item.qty;
      subtotal += item.price * item.qty;
    }

    el.navCartCount.textContent = totalItems;
    el.drawerCartCount.textContent = totalItems;

    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    el.shippingFill.style.width = `${pct}%`;
    el.shippingPct.textContent = `${pct}%`;
    el.shippingMsg.textContent = remaining === 0
      ? 'You unlocked free shipping across India'
      : `Add ${formatINR(remaining)} more for free shipping`;
    el.cartSubtotal.textContent = formatINR(subtotal);

    if (!state.cart.length) {
      el.cartItems.innerHTML = `
        <div class="cart-empty">
          <span class="micro-label">[ EMPTY ]</span>
          <p style="font-size:0.9rem">Your shopping bag is currently empty.</p>
          <button class="btn btn-ghost" data-close-overlay>Continue Shopping</button>
        </div>
      `;
      return;
    }

    el.cartItems.innerHTML = state.cart.map((item) => `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${item.image}" alt="${item.name}" /></div>
        <div class="cart-item-details">
          <div>
            <div class="cart-item-top">
              <span class="cart-item-name">${item.name}</span>
              <button class="cart-item-remove" data-action="remove" data-id="${item.id}" data-size="${item.size}">Remove</button>
            </div>
            <div class="cart-item-meta">Size: ${item.size}</div>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button class="qty-btn" data-action="dec" data-id="${item.id}" data-size="${item.size}" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn" data-action="inc" data-id="${item.id}" data-size="${item.size}" aria-label="Increase quantity">+</button>
            </div>
            <span class="product-price">${formatINR(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `).join('');
  };

  const addToCart = (productId, size = 'M') => {
    const product = productMap.get(productId);
    if (!product) return;

    const existing = findCartItem(productId, size);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, size, qty: 1 });
    }

    saveCart();
    updateCartUI();
    el.navCartCount.classList.remove('bump');
    void el.navCartCount.offsetWidth;
    el.navCartCount.classList.add('bump');
    showToast(`Added ${product.name} (${size}) to bag`);
  };

  const openQuickView = (productId) => {
    const p = productMap.get(productId);
    if (!p) return;

    state.qvProduct = p;
    state.qvSize = state.selectedSizes[p.id] || 'M';
    el.qvImg.src = p.image;
    el.qvImg.alt = p.name;
    el.qvCategory.textContent = `[ ${p.category.toUpperCase()} ]`;
    el.qvTitle.textContent = p.name;
    el.qvPrice.textContent = formatINR(p.price);
    el.qvDesc.textContent = p.desc;
    el.qvFabric.textContent = p.fabric;
    el.qvFit.textContent = p.fit;

    el.qvSizes.querySelectorAll('.size-pill').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.size === state.qvSize);
    });

    toggleOverlay(el.quickViewModal);
  };

  const renderSearch = (query = '') => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter((p) => `${p.name} ${p.category} ${p.fabric}`.toLowerCase().includes(q))
      : PRODUCTS.slice(0, 4);

    if (!matches.length) {
      el.searchResults.innerHTML = `<p style="font-size:0.85rem;color:var(--text-muted);grid-column:1 / -1">No pieces found for "${query}".</p>`;
      return;
    }

    el.searchResults.innerHTML = matches.map((p) => `
      <div class="search-result-card" data-search-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <div style="font-size:0.84rem;font-weight:500;color:var(--primary)">${p.name}</div>
          <div style="font-size:0.78rem;color:var(--text-muted)">${formatINR(p.price)}</div>
        </div>
      </div>
    `).join('');
  };

  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderProducts(tab.dataset.filter);
    });
  });

  document.querySelectorAll('[data-collection-filter], [data-footer-filter]').forEach((node) => {
    node.addEventListener('click', (e) => {
      e.preventDefault();
      const filter = node.dataset.collectionFilter || node.dataset.footerFilter;
      const tab = document.querySelector(`.filter-tab[data-filter="${filter}"]`);
      if (tab) {
        tab.click();
        $('shop').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  el.productGrid.addEventListener('click', (e) => {
    const sizeBtn = e.target.closest('.size-pill');
    if (sizeBtn) {
      e.stopPropagation();
      const { product, size } = sizeBtn.dataset;
      state.selectedSizes[product] = size;
      sizeBtn.closest('.size-pills').querySelectorAll('.size-pill').forEach((b) => b.classList.toggle('selected', b === sizeBtn));
      return;
    }

    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.add, state.selectedSizes[addBtn.dataset.add] || 'M');
      return;
    }

    const qvTrigger = e.target.closest('[data-quickview]');
    if (qvTrigger) openQuickView(qvTrigger.dataset.quickview);
  });

  el.cartItems.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-overlay]')) {
      toggleOverlay(null);
      return;
    }

    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const { action, id, size } = btn.dataset;
    const item = findCartItem(id, size);
    if (!item) return;

    if (action === 'inc') {
      item.qty += 1;
    } else if (action === 'dec') {
      item.qty -= 1;
      if (item.qty <= 0) state.cart = state.cart.filter((i) => i !== item);
    } else if (action === 'remove') {
      state.cart = state.cart.filter((i) => i !== item);
    }

    saveCart();
    updateCartUI();
  });

  el.qvSizes.addEventListener('click', (e) => {
    const btn = e.target.closest('.size-pill');
    if (!btn) return;
    state.qvSize = btn.dataset.size;
    el.qvSizes.querySelectorAll('.size-pill').forEach((b) => b.classList.toggle('selected', b === btn));
  });

  $('qvAddBtn').addEventListener('click', () => {
    if (!state.qvProduct) return;
    addToCart(state.qvProduct.id, state.qvSize);
    toggleOverlay(el.cartDrawer);
  });

  $('checkoutBtn').addEventListener('click', () => {
    if (!state.cart.length) {
      showToast('Your bag is empty');
      return;
    }
    state.cart = [];
    saveCart();
    updateCartUI();
    toggleOverlay(null);
    showToast('Order placed — EasyFittt Studio confirmation sent');
  });

  $('openCartBtn').addEventListener('click', () => toggleOverlay(el.cartDrawer));
  $('openMobileMenu').addEventListener('click', () => toggleOverlay(el.mobileDrawer));
  $('openSearchBtn').addEventListener('click', () => {
    toggleOverlay(el.searchOverlay);
    renderSearch('');
    setTimeout(() => el.searchInput.focus(), 180);
  });

  ['closeCartBtn', 'closeQuickView', 'closeLightbox', 'closeMobileMenu', 'closeSearchBtn', 'backdrop']
    .forEach((id) => $(id).addEventListener('click', () => toggleOverlay(null)));

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => toggleOverlay(null));
  });

  el.searchInput.addEventListener('input', (e) => renderSearch(e.target.value));
  el.searchResults.addEventListener('click', (e) => {
    const card = e.target.closest('[data-search-id]');
    if (card) openQuickView(card.dataset.searchId);
  });

  el.lookbookGrid.addEventListener('click', (e) => {
    const itemEl = e.target.closest('.lookbook-item');
    if (!itemEl) return;
    const data = lookbookMap.get(itemEl.dataset.lbId);
    if (!data) return;

    el.lightboxImg.src = data.img;
    el.lightboxImg.alt = data.title;
    el.lightboxTitle.textContent = data.title;
    el.lightboxSub.textContent = data.sub;
    toggleOverlay(el.lightbox);
  });

  el.lightbox.addEventListener('click', (e) => {
    if (e.target === el.lightbox) toggleOverlay(null);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleOverlay(null);
  });

  $('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!el.newsletterEmail.value.trim()) return;
    el.newsletterEmail.value = '';
    showToast('Subscribed — welcome to EasyFittt® Atelier');
  });

  const initReveal = () => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    els.forEach((node) => observer.observe(node));
  };

  $('currentYear').textContent = new Date().getFullYear();
  renderProducts();
  renderLookbook();
  updateCartUI();
  initReveal();
})();
