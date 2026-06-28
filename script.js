document.addEventListener('DOMContentLoaded', () => {
  // References
  const productsGrid = document.getElementById('products-grid-container');
  const sectionTitle = document.getElementById('products-section-title');
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const searchCategory = document.getElementById('search-category');
  const cartCounter = document.getElementById('cart-counter');
  const backToTopBtn = document.getElementById('back-to-top');
  const subNavItems = document.querySelectorAll('.nav-sub-item');
  const subNavPanelTitle = document.getElementById('nav-sub-panel-title');
  const subNavPanelText = document.getElementById('nav-sub-panel-text');

  const subNavContent = {
    all: {
      title: 'All Categories',
      text: 'Explore the newest seasonal slippers, daily offers, and premium comfort picks.'
    },
    deals: {
      title: 'Today\'s Deals',
      text: 'Enjoy limited-time offers on cozy winter slippers, summer slides, and premium leather picks.'
    },
    service: {
      title: 'Customer Service',
      text: 'Need help? Call our care team at 1-800-SLIPPER or chat with us anytime for order support.'
    },
    registry: {
      title: 'Registry',
      text: 'Create a gift registry for weddings, baby showers, and housewarmings with comfort-first picks.'
    },
    giftcards: {
      title: 'Gift Cards',
      text: 'Send a gift card for $25, $50, or $100 and let your loved one choose their favorite pair.'
    },
    sell: {
      title: 'Sell with Us',
      text: 'Start selling your slipper collections and reach shoppers looking for cozy, stylish comfort.'
    }
  };

  function updateSubNavPanel(panelKey) {
    const content = subNavContent[panelKey] || subNavContent.all;
    if (subNavPanelTitle) {
      subNavPanelTitle.textContent = content.title;
    }
    if (subNavPanelText) {
      subNavPanelText.textContent = content.text;
    }

    subNavItems.forEach((item) => {
      item.classList.toggle('active', item.dataset.panel === panelKey);
    });
  }

  subNavItems.forEach((item) => {
    item.addEventListener('click', () => updateSubNavPanel(item.dataset.panel));
  });

  updateSubNavPanel('all');

  // Carousel References
  const slider = document.getElementById('hero-slider');
  const arrowLeft = document.getElementById('carousel-left');
  const arrowRight = document.getElementById('carousel-right');

  // 1. Carousel Logic
  let currentSlide = 0;
  const totalSlides = 3;
  let carouselInterval;

  function updateCarousel() {
    slider.style.transform = `translateX(-${currentSlide * 33.333}%)`;
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
  }

  function startCarouselAutoPlay() {
    carouselInterval = setInterval(nextSlide, 5000);
  }

  function stopCarouselAutoPlay() {
    clearInterval(carouselInterval);
  }

  if (arrowLeft && arrowRight && slider) {
    arrowLeft.addEventListener('click', () => {
      stopCarouselAutoPlay();
      prevSlide();
      startCarouselAutoPlay();
    });

    arrowRight.addEventListener('click', () => {
      stopCarouselAutoPlay();
      nextSlide();
      startCarouselAutoPlay();
    });

    // Pause on hover
    const heroContainer = document.querySelector('.hero-container');
    if (heroContainer) {
      heroContainer.addEventListener('mouseenter', stopCarouselAutoPlay);
      heroContainer.addEventListener('mouseleave', startCarouselAutoPlay);
    }

    startCarouselAutoPlay();
  }

  // 2. Cart Logic
  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCounter) {
      cartCounter.textContent = totalItems;
    }
  }
  updateCartBadge();

  // Listen for storage updates (in case user updates cart in another tab/page)
  window.addEventListener('storage', updateCartBadge);

  // 3. Render Product Card helper
  function generateStarsHTML(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    
    let starsHTML = '';
    for (let i = 0; i < fullStars; i++) {
      starsHTML += '★';
    }
    if (hasHalf) {
      starsHTML += '½'; // standard half star text or icon representation
    }
    for (let i = 0; i < emptyStars; i++) {
      starsHTML += '☆';
    }
    return `<span class="stars-icon">${starsHTML}</span>`;
  }

  function renderProducts(productList) {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    if (productList.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-light); font-size: 16px;">
          <h3>No products match your search.</h3>
          <p style="margin-top: 8px;">Try checking your spelling or adjusting your keywords.</p>
        </div>
      `;
      return;
    }

    productList.forEach(product => {
      const wholePrice = Math.floor(product.price);
      const centsPrice = Math.round((product.price - wholePrice) * 100).toString().padStart(2, '0');

      const card = document.createElement('div');
      card.className = 'product-card';
      
      // Badge HTML
      const badgeHTML = product.badge 
        ? `<div class="product-card-badge">${product.badge}</div>` 
        : '';

      card.innerHTML = `
        ${badgeHTML}
        <a href="product.html?id=${product.id}" class="product-card-img-wrapper">
          <img src="${product.image}" alt="${product.name}">
        </a>
        <a href="product.html?id=${product.id}" class="product-card-title">${product.name}</a>
        
        <div class="rating-container">
          ${generateStarsHTML(product.rating)}
          <span class="rating-count-label">${product.ratingCount.toLocaleString()}</span>
        </div>

        <div class="price-container">
          <span class="price-symbol">$</span>
          <span class="price-whole">${wholePrice}</span>
          <span class="price-cents">${centsPrice}</span>
          ${product.originalPrice ? `<span class="original-price-label">$${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>

        <div class="prime-delivery">
          <span class="prime-badge">✓ prime</span>
          <span>FREE Delivery tomorrow</span>
        </div>

        <a href="product.html?id=${product.id}" class="product-view-btn">See Details</a>
      `;
      
      productsGrid.appendChild(card);
    });
  }

  // Initial load products & URL parameters check
  const urlParams = new URLSearchParams(window.location.search);
  const urlSearch = urlParams.get('search');
  const urlCategory = urlParams.get('category');

  if (urlSearch !== null || urlCategory !== null) {
    if (urlSearch !== null) searchInput.value = decodeURIComponent(urlSearch);
    if (urlCategory !== null) searchCategory.value = decodeURIComponent(urlCategory);
    performSearch();
  } else if (window.products) {
    renderProducts(window.products);
  }

  // 4. Search & Filter Logic
  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    const category = searchCategory.value;

    let filtered = window.products || [];

    // Filter by department first
    if (category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    // Filter by search query
    if (query) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
      sectionTitle.textContent = `Search Results for "${searchInput.value}" (${filtered.length} products)`;
    } else {
      if (category !== 'all') {
        sectionTitle.textContent = `${category} Slippers (${filtered.length} products)`;
      } else {
        sectionTitle.textContent = "Explore All Premium Slippers";
      }
    }

    renderProducts(filtered);
    
    // Smooth scroll down to products grid
    productsGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  }

  if (searchCategory) {
    searchCategory.addEventListener('change', performSearch);
  }

  // 5. Back to top button
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
