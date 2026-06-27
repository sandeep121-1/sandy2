document.addEventListener('DOMContentLoaded', () => {
  // References
  const cartItemsList = document.getElementById('cart-items-list');
  const cartItemsSubtotal = document.getElementById('cart-items-subtotal');
  const cartSummaryContainer = document.getElementById('cart-summary-container');
  const checkoutSubtotalLabel = document.getElementById('checkout-subtotal-label');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryTax = document.getElementById('summary-tax');
  const summaryTotal = document.getElementById('summary-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  const cartCounter = document.getElementById('cart-counter');
  
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const searchCategory = document.getElementById('search-category');
  const backToTopBtn = document.getElementById('back-to-top');

  // Load and Render Cart
  function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Update header badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCounter) cartCounter.textContent = totalItems;

    if (cart.length === 0) {
      // Render Empty State
      cartItemsList.innerHTML = `
        <div class="empty-cart-message">
          <h2>Your SlipperZone Cart is empty.</h2>
          <p>Your Shopping Cart lives to serve. Give it purpose — fill it with cozy, premium slippers.</p>
          <a href="index.html" class="hero-btn" style="text-decoration:none;">Continue Shopping</a>
        </div>
      `;
      if (cartItemsSubtotal) cartItemsSubtotal.style.display = 'none';
      if (cartSummaryContainer) cartSummaryContainer.style.display = 'none';
      return;
    }

    // Render Cart Items
    cartItemsList.innerHTML = '';
    let itemsSubtotalVal = 0;

    cart.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      itemsSubtotalVal += itemTotal;

      const itemRow = document.createElement('div');
      itemRow.className = 'cart-item-row';
      itemRow.id = `cart-item-${index}`;

      // Build options for Qty Select dropdown
      let qtyOptions = '';
      for (let q = 1; q <= 10; q++) {
        qtyOptions += `<option value="${q}" ${item.quantity === q ? 'selected' : ''}>${q}</option>`;
      }

      itemRow.innerHTML = `
        <div class="cart-item-img-box">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details-box">
          <h2 class="cart-item-name"><a href="product.html?id=${item.id}">${item.name}</a></h2>
          <div class="cart-item-meta">
            Color: <span>${item.color}</span> | Size: <span>${item.size}</span>
          </div>
          <div style="font-size:12px; color:#007600; font-weight:600; margin-top:2px;">In Stock</div>
          <div class="cart-item-actions">
            <div>
              <label for="qty-${index}" style="margin-right:4px;">Qty:</label>
              <select class="cart-item-qty-select" id="qty-${index}" data-index="${index}">
                ${qtyOptions}
              </select>
            </div>
            <span class="cart-item-delete-link" data-index="${index}">Delete</span>
          </div>
        </div>
        <div class="cart-item-price-box">
          $${item.price.toFixed(2)}
        </div>
      `;

      cartItemsList.appendChild(itemRow);
    });

    // Populate Subtotal displays
    const taxVal = itemsSubtotalVal * 0.06;
    const orderTotalVal = itemsSubtotalVal + taxVal;

    if (cartItemsSubtotal) {
      cartItemsSubtotal.style.display = 'block';
      cartItemsSubtotal.innerHTML = `Subtotal (${totalItems} item${totalItems !== 1 ? 's' : ''}): <strong>$${itemsSubtotalVal.toFixed(2)}</strong>`;
    }

    if (cartSummaryContainer) {
      cartSummaryContainer.style.display = 'block';
      if (checkoutSubtotalLabel) {
        checkoutSubtotalLabel.innerHTML = `Subtotal (${totalItems} item${totalItems !== 1 ? 's' : ''}): <strong style="color:#B12704; font-weight:700;">$${itemsSubtotalVal.toFixed(2)}</strong>`;
      }
      if (summarySubtotal) summarySubtotal.textContent = `$${itemsSubtotalVal.toFixed(2)}`;
      if (summaryTax) summaryTax.textContent = `$${taxVal.toFixed(2)}`;
      if (summaryTotal) summaryTotal.textContent = `$${orderTotalVal.toFixed(2)}`;
    }

    // Attach Event Listeners to dynamic components
    document.querySelectorAll('.cart-item-qty-select').forEach(select => {
      select.addEventListener('change', (e) => {
        const itemIdx = parseInt(e.target.dataset.index);
        const newQty = parseInt(e.target.value);
        updateItemQuantity(itemIdx, newQty);
      });
    });

    document.querySelectorAll('.cart-item-delete-link').forEach(deleteLink => {
      deleteLink.addEventListener('click', (e) => {
        const itemIdx = parseInt(e.target.dataset.index);
        deleteCartItem(itemIdx);
      });
    });
  }

  // Helper function to update quantities
  function updateItemQuantity(index, qty) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index]) {
      cart[index].quantity = qty;
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    }
  }

  // Helper function to delete items with smooth fade out
  function deleteCartItem(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemElement = document.getElementById(`cart-item-${index}`);
    
    if (itemElement) {
      // Smooth fade transition
      itemElement.style.transition = 'opacity 0.25s ease-out, transform 0.25s ease-out';
      itemElement.style.opacity = '0';
      itemElement.style.transform = 'translateX(-20px)';
      
      setTimeout(() => {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        showToast('Item deleted from cart!');
      }, 250);
    }
  }

  // Toast notifier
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

  // Simulated Checkout Dialog
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      const subtotalVal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const taxVal = subtotalVal * 0.06;
      const orderTotalVal = subtotalVal + taxVal;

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
          <p style="color: var(--text-light); margin-bottom: 24px;">Thank you for shopping. Your billing checkout of <strong>${totalItems} slipper(s)</strong> is complete.</p>
          <div style="border-top: 1px solid var(--border-gray); padding-top: 16px; margin-bottom: 20px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px;"><span>Items Subtotal:</span><span>$${subtotalVal.toFixed(2)}</span></div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px;"><span>Estimated Tax:</span><span>$${taxVal.toFixed(2)}</span></div>
            <div style="display:flex; justify-content:space-between; margin-bottom:16px; font-size:16px; font-weight:700; color:#B12704;"><span>Grand Total:</span><span>$${orderTotalVal.toFixed(2)}</span></div>
          </div>
          <button id="close-modal-btn" class="buy-box-btn btn-add-cart" style="width:100%; border-radius:4px; padding:12px; margin-bottom:0;">Continue Shopping</button>
        </div>
      `;

      document.body.appendChild(modal);

      document.getElementById('close-modal-btn').addEventListener('click', () => {
        document.body.removeChild(modal);
        // Clear cart
        localStorage.removeItem('cart');
        window.location.href = 'index.html';
      });
    });
  }

  // Header Search Redirection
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

  // Back to Top button
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Initial Execution
  renderCart();
});
