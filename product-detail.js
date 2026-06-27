document.addEventListener('DOMContentLoaded', () => {
  // References
  const productLayout = document.getElementById('product-detail-layout');
  const reviewsSection = document.getElementById('reviews-container-section');
  const notFoundSection = document.getElementById('product-not-found');
  
  const breadcrumbCategory = document.getElementById('breadcrumb-category');
  const breadcrumbProductName = document.getElementById('breadcrumb-product-name');
  
  const productTitle = document.getElementById('product-title');
  const productBrandLink = document.getElementById('product-brand-link');
  const productRatingRow = document.getElementById('product-rating-row');
  const priceDisplay = document.getElementById('product-price-display');
  
  const selectedColorLabel = document.getElementById('selected-color-label');
  const colorChipsContainer = document.getElementById('color-chips-container');
  
  const selectedSizeLabel = document.getElementById('selected-size-label');
  const sizeChipsContainer = document.getElementById('size-chips-container');
  
  const specsTableBody = document.getElementById('specs-table-body');
  const bulletsContainer = document.getElementById('bullets-container');
  
  const mainImage = document.getElementById('main-product-image');
  const thumbnailsContainer = document.getElementById('thumbnails-container');
  
  const buyboxPrice = document.getElementById('buybox-price-display');
  const qtySelect = document.getElementById('qty-select');
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  const buyNowBtn = document.getElementById('buy-now-btn');
  const cartCounter = document.getElementById('cart-counter');
  
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const searchCategory = document.getElementById('search-category');
  const backToTopBtn = document.getElementById('back-to-top');

  // Parse URL Parameters
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  // Find product
  const product = window.products ? window.products.find(p => p.id === productId) : null;

  if (!product) {
    // Show not found
    if (productLayout) productLayout.style.display = 'none';
    if (reviewsSection) reviewsSection.style.display = 'none';
    if (notFoundSection) notFoundSection.style.display = 'block';
    return;
  }

  // 1. Populate Breadcrumbs
  if (breadcrumbCategory) {
    breadcrumbCategory.textContent = product.category;
    breadcrumbCategory.href = `index.html?category=${encodeURIComponent(product.category)}`;
  }
  if (breadcrumbProductName) {
    breadcrumbProductName.textContent = product.name;
  }

  // 2. Populate Detail Info
  if (productTitle) productTitle.textContent = product.name;
  if (productBrandLink) {
    productBrandLink.textContent = product.brand;
    productBrandLink.href = `index.html?search=${encodeURIComponent(product.brand)}`;
  }

  // Ratings Stars
  if (productRatingRow) {
    const fullStars = Math.floor(product.rating);
    const hasHalf = product.rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    
    let starsHTML = '';
    for (let i = 0; i < fullStars; i++) starsHTML += '★';
    if (hasHalf) starsHTML += '½';
    for (let i = 0; i < emptyStars; i++) starsHTML += '☆';

    productRatingRow.innerHTML = `
      <span class="stars-icon" style="font-size:16px;">${starsHTML}</span>
      <span style="color:var(--amazon-link); margin-left:8px; cursor:pointer;">${product.rating} out of 5 stars</span>
      <span style="color:var(--text-light); margin-left:12px;">| ${product.ratingCount.toLocaleString()} ratings</span>
    `;
  }

  // Prices
  const wholePrice = Math.floor(product.price);
  const centsPrice = Math.round((product.price - wholePrice) * 100).toString().padStart(2, '0');
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  if (priceDisplay) {
    priceDisplay.innerHTML = `
      ${product.originalPrice ? `<span class="discount-tag">-${discountPercent}%</span>` : ''}
      <span class="price-symbol">$</span>
      <span class="price-whole">${wholePrice}</span>
      <span class="price-cents">${centsPrice}</span>
    `;
  }

  if (buyboxPrice) {
    buyboxPrice.textContent = `$${product.price.toFixed(2)}`;
  }

  // 3. Image & Color Selection Logic
  let activeColor = product.colors[0];
  let activeSize = product.sizes[0];

  function applyColorStyle(colorObj) {
    if (!mainImage) return;
    
    // Apply CSS filters to dynamically shift color based on parameters in products.js
    let filterString = '';
    if (colorObj.hueShift) {
      filterString += `hue-rotate(${colorObj.hueShift}deg) `;
    }
    if (colorObj.saturation !== undefined) {
      filterString += `saturate(${colorObj.saturation}%) `;
    }
    if (colorObj.brightness !== undefined) {
      filterString += `brightness(${colorObj.brightness}%) `;
    }
    
    mainImage.style.filter = filterString.trim() || 'none';
  }

  // Setup Image Viewer
  if (mainImage) {
    mainImage.src = product.image;
    applyColorStyle(activeColor);
  }

  // Render Thumbnails
  if (thumbnailsContainer && mainImage) {
    thumbnailsContainer.innerHTML = '';
    
    // Thumbnail 1 (Default/Current color style)
    const thumb1 = document.createElement('div');
    thumb1.className = 'thumb-item active';
    thumb1.innerHTML = `<img src="${product.image}" alt="Thumbnail 1">`;
    thumb1.addEventListener('click', () => {
      document.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
      thumb1.classList.add('active');
      applyColorStyle(activeColor);
    });
    thumbnailsContainer.appendChild(thumb1);

    // Thumbnail 2 (Close up / scale effect)
    const thumb2 = document.createElement('div');
    thumb2.className = 'thumb-item';
    thumb2.innerHTML = `<img src="${product.image}" alt="Thumbnail 2" style="transform: scale(1.3)">`;
    thumb2.addEventListener('click', () => {
      document.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
      thumb2.classList.add('active');
      applyColorStyle(activeColor);
    });
    thumbnailsContainer.appendChild(thumb2);
  }

  // Render Color Selection Chips
  if (colorChipsContainer) {
    colorChipsContainer.innerHTML = '';
    selectedColorLabel.textContent = activeColor.name;

    product.colors.forEach((color, index) => {
      const chip = document.createElement('div');
      chip.className = `color-chip ${color.class} ${index === 0 ? 'active' : ''}`;
      chip.innerHTML = `<div class="color-chip-inner"></div>`;
      chip.title = color.name;
      
      chip.addEventListener('click', () => {
        document.querySelectorAll('.color-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeColor = color;
        selectedColorLabel.textContent = color.name;
        applyColorStyle(color);
      });

      colorChipsContainer.appendChild(chip);
    });
  }

  // 4. Size Selection Logic
  if (sizeChipsContainer) {
    sizeChipsContainer.innerHTML = '';
    selectedSizeLabel.textContent = activeSize;

    product.sizes.forEach((size, index) => {
      const chip = document.createElement('button');
      chip.className = `size-chip ${index === 0 ? 'active' : ''}`;
      chip.textContent = size;
      
      chip.addEventListener('click', () => {
        document.querySelectorAll('.size-chip').forEach(s => s.classList.remove('active'));
        chip.classList.add('active');
        activeSize = size;
        selectedSizeLabel.textContent = size;
      });

      sizeChipsContainer.appendChild(chip);
    });
  }

  // 5. Product Specifications
  if (specsTableBody) {
    specsTableBody.innerHTML = '';
    Object.entries(product.specifications).forEach(([key, val]) => {
      const row = document.createElement('tr');
      row.innerHTML = `<td>${key}</td><td>${val}</td>`;
      specsTableBody.appendChild(row);
    });
  }

  // 6. About Bullets
  if (bulletsContainer) {
    bulletsContainer.innerHTML = '';
    product.highlights.forEach(bullet => {
      const item = document.createElement('li');
      // Format bold lead-in if there is a colon
      if (bullet.includes(':')) {
        const parts = bullet.split(':');
        item.innerHTML = `<strong>${parts[0]}:</strong>${parts.slice(1).join(':')}`;
      } else {
        item.textContent = bullet;
      }
      bulletsContainer.appendChild(item);
    });
  }

  // 7. Shopping Cart Logic
  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCounter) {
      cartCounter.textContent = totalItems;
    }
  }
  updateCartBadge();

  function showToast(message) {
    const toast = document.getElementById('cart-toast');
    const toastMsg = document.getElementById('cart-toast-message');
    if (toast && toastMsg) {
      toastMsg.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }
  }

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      const qty = parseInt(qtySelect.value) || 1;
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      
      // Check if product with same size/color is already in cart
      const existingItemIndex = cart.findIndex(item => 
        item.id === product.id && 
        item.color === activeColor.name && 
        item.size === activeSize
      );

      if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += qty;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          color: activeColor.name,
          size: activeSize,
          quantity: qty,
          image: product.image
        });
      }

      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartBadge();
      showToast(`Added ${qty} item(s) to Cart!`);
    });
  }

  if (buyNowBtn) {
    buyNowBtn.addEventListener('click', () => {
      // Simulate quick purchase checkout screen
      const qty = parseInt(qtySelect.value) || 1;
      
      const modal = document.createElement('div');
      modal.style.position = 'fixed';
      modal.style.top = '0';
      modal.style.left = '0';
      modal.style.width = '100vw';
      modal.style.height = '100vh';
      modal.style.backgroundColor = 'rgba(0,0,0,0.6)';
      modal.style.display = 'flex';
      modal.style.justifyContent = 'center';
      modal.style.alignItems = 'center';
      modal.style.zIndex = '99999';
      modal.style.backdropFilter = 'blur(5px)';

      modal.innerHTML = `
        <div style="background: var(--white); padding: 32px; border-radius: 8px; max-width: 450px; width: 90%; box-shadow: 0 10px 40px rgba(0,0,0,0.3); text-align: center; animation: slideUp 0.3s ease-out;">
          <div style="background-color: #4caf50; color: white; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; margin: 0 auto 16px;">✓</div>
          <h2 style="font-family: var(--header-font); font-weight: 700; margin-bottom: 8px;">Order Placed Successfully!</h2>
          <p style="color: var(--text-light); margin-bottom: 24px;">Thank you for shopping with SlipperZone. Your order of <strong>${qty}x ${product.brand} Slippers</strong> has been placed.</p>
          <div style="border-top: 1px solid var(--border-gray); padding-top: 16px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px;"><span>Subtotal:</span><span>$${(product.price * qty).toFixed(2)}</span></div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px;"><span>Shipping:</span><span style="color:#007600; font-weight:700;">FREE</span></div>
            <div style="display:flex; justify-content:space-between; margin-bottom:16px; font-size:16px; font-weight:700;"><span>Total:</span><span>$${(product.price * qty).toFixed(2)}</span></div>
          </div>
          <button id="close-modal-btn" class="buy-box-btn btn-add-cart" style="width:100%; border-radius:4px; padding:12px; margin-bottom:0;">Continue Shopping</button>
        </div>
      `;

      document.body.appendChild(modal);

      document.getElementById('close-modal-btn').addEventListener('click', () => {
        document.body.removeChild(modal);
        // Clear simulated buy
        window.location.href = 'index.html';
      });
    });
  }

  // 8. Populate Reviews & Star Histogram
  const totalReviewsCountLabel = document.getElementById('total-reviews-count-label');
  if (totalReviewsCountLabel) {
    totalReviewsCountLabel.textContent = `${product.ratingCount.toLocaleString()} global ratings`;
  }

  const avgStarsSummary = document.getElementById('avg-stars-summary');
  if (avgStarsSummary) {
    const fullStars = Math.floor(product.rating);
    const hasHalf = product.rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    
    let starsHTML = '';
    for (let i = 0; i < fullStars; i++) starsHTML += '★';
    if (hasHalf) starsHTML += '½';
    for (let i = 0; i < emptyStars; i++) starsHTML += '☆';

    avgStarsSummary.innerHTML = `
      <span class="stars-icon" style="font-size: 20px;">${starsHTML}</span>
      <span class="avg-rating-text">${product.rating} out of 5</span>
    `;
  }

  // Populate star percentages dynamically based on product ratings
  let distribution = [80, 12, 5, 2, 1]; // defaults
  if (product.rating >= 4.8) distribution = [84, 11, 3, 1, 1];
  else if (product.rating >= 4.7) distribution = [78, 14, 5, 2, 1];
  else if (product.rating >= 4.6) distribution = [72, 18, 6, 3, 1];

  const starsRows = [5, 4, 3, 2, 1];
  starsRows.forEach((star, index) => {
    const pct = distribution[index];
    const fillBar = document.getElementById(`bar-${star}-star`);
    const pctLabel = document.getElementById(`pct-${star}-star`);
    
    if (fillBar && pctLabel) {
      pctLabel.textContent = `${pct}%`;
      // Trigger CSS width transition with a slight delay
      setTimeout(() => {
        fillBar.style.width = `${pct}%`;
      }, 100);
    }
  });

  // Populate review list items
  const reviewsList = document.getElementById('reviews-list');
  if (reviewsList) {
    reviewsList.innerHTML = '';
    
    product.reviews.forEach(review => {
      const item = document.createElement('div');
      item.className = 'review-item';

      const fullStars = Math.floor(review.rating);
      const emptyStars = 5 - fullStars;
      let starsHTML = '';
      for (let i = 0; i < fullStars; i++) starsHTML += '★';
      for (let i = 0; i < emptyStars; i++) starsHTML += '☆';

      item.innerHTML = `
        <div class="reviewer-profile">
          <div class="reviewer-avatar">${review.username[0]}</div>
          <span class="reviewer-name">${review.username}</span>
        </div>
        <div class="review-title-row">
          <span class="stars-icon">${starsHTML}</span>
          <span class="review-title">${review.title}</span>
        </div>
        <div class="review-date">Reviewed in the United States on ${review.date}</div>
        ${review.verified ? `<div class="verified-purchase">Verified Purchase</div>` : ''}
        <div class="review-comment">${review.comment}</div>
      `;
      reviewsList.appendChild(item);
    });
  }

  // 9. Search Redirect Logic
  function handleSearch() {
    const query = searchInput.value.trim();
    const category = searchCategory.value;
    window.location.href = `index.html?search=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}`;
  }

  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleSearch();
      }
    });
  }

  // 10. Back to top button
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
