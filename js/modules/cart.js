// Cart array and functions for cart management will go here
let cart = []; // Initialize an empty cart array

function addToCart(itemId) {
  try {
    const numericItemId = parseInt(itemId); // Convert itemId to a number
    const menuItem = menu.find((item) => item.id === numericItemId);
    if (!menuItem) {
      throw new OrderError(
        "Sorry, this menu item could not be found. Please try another.",
      );
    }

    const cartItem = cart.find((item) => item.id === numericItemId);
   
    if (cartItem) {
      cartItem.quantity += 1;
    } else {
      cart.push({ ...menuItem, quantity: 1 });
    }
    updateCartDisplay();
    console.log("Cart updated:", cart); // For debugging
  } catch (error) {
    handleError(error);
  }
}


function calculateTotal(){
  return cart.reduce((sum,item)=> sum + (item.price * item.quantity), 0)
}

const updateCartDisplay = () => {
  const cartItemsContainer = document.getElementById('cart-items');
  const totalAmountSpan = document.getElementById('total-amount');

  if (!cartItemsContainer || !totalAmountSpan) {
      console.error("Cart display elements not found in DOM.");
      return;
  }

  cartItemsContainer.innerHTML = ''; // Clear previous items

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is currently empty.</p>';
  } else {
    cart.forEach(cartItem => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'cart-item'; // Styled in styles.css
      // Ensure prices are formatted to two decimal places
      const itemSubtotal = (cartItem.price * cartItem.quantity).toFixed(2);
      itemDiv.innerHTML = `
        <span>${cartItem.name} (x${cartItem.quantity})</span>
        <div class="quantity-control">
            <button class="quantity-btn" onclick="updateItemQuantity(${cartItem.id}, -1)">-</button>
            <span class="quantity-display">${cartItem.quantity}</span>
            <button class="quantity-btn" onclick="updateItemQuantity(${cartItem.id}, 1)">+</button>
        </div>
        <span>$${itemSubtotal}</span>
      `;
      cartItemsContainer.appendChild(itemDiv);
    });
  }

  totalAmountSpan.textContent = calculateTotal().toFixed(2);
}


function updateItemQuantity(itemId, change) {
  try {
    const numericItemId = parseInt(itemId);
    const cartItemIndex = cart.findIndex(item => item.id === numericItemId);

    if (cartItemIndex === -1) {
      throw new OrderError('Item not found in cart. Cannot update quantity.');
    }

    cart[cartItemIndex].quantity += change;

    if (cart[cartItemIndex].quantity < 1) {
      cart.splice(cartItemIndex, 1); // Remove item if quantity is 0 or less
    }

    updateCartDisplay();
  } catch (error) {
    handleError(error);
  }
}