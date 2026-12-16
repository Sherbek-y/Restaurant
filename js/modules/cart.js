// @ts-check

/**
 * @file Manages shopping cart functionality including adding items,
 * updating quantities, calculating totals, and displaying the cart.
 */

/**
 * Represents the current state of the shopping cart.
 * @type {Array<CartItem>}
 */
let cart = [];

/**
 * Creates the HTML string for a single item to be displayed in the cart.
 * This is a helper function for updateCartDisplay.
 * @param {CartItem} cartItem - The cart item object.
 * @returns {string} The HTML string for the cart item.
 */
function createCartItemHTML(cartItem) {
    // Calculate subtotal for the item, formatted to two decimal places
    const itemSubtotal = (cartItem.price * cartItem.quantity).toFixed(2);
    return `
        <div class="cart-item">
            <span>${cartItem.name} (x${cartItem.quantity})</span>
            <div class="quantity-control">
                <button class="quantity-btn" onclick="updateItemQuantity(${cartItem.id}, -1)">-</button>
                <span class="quantity-display">${cartItem.quantity}</span>
                <button class="quantity-btn" onclick="updateItemQuantity(${cartItem.id}, 1)">+</button>
            </div>
            <span>$${itemSubtotal}</span>
        </div>
    `;
}

/**
 * Updates the shopping cart display in the UI.
 * Clears existing cart items and re-renders based on the current cart state.
 * Also updates the total amount.
 * @returns {void}
 */
function updateCartDisplay() {
  const cartItemsContainer = document.getElementById('cart-items');
  const totalAmountSpan = document.getElementById('total-amount');

  if (!cartItemsContainer || !totalAmountSpan) {
      // This check is important for robustness, in case HTML structure changes
      console.error("Cart display elements (#cart-items or #total-amount) not found in DOM.");
      return;
  }

  // Clear previous cart items to prevent duplication
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is currently empty.</p>';
  } else {
    cart.forEach(cartItem => {
      // Use the helper function to generate HTML for each item
      cartItemsContainer.innerHTML += createCartItemHTML(cartItem);
    });
  }

  // Calculate and display the new total
  totalAmountSpan.textContent = calculateTotal().toFixed(2);
}

/**
 * Adds a menu item to the cart or increments its quantity if it's already present.
 * @param {number|string} itemId - The ID of the menu item to add.
 *                                Will be parsed to a number.
 * @returns {void}
 */
function addToCart(itemId) {
  try {
    // Ensure itemId is treated as a number for consistent comparison
    const numericItemId = parseInt(String(itemId));
    const menuItem = menu.find(item => item.id === numericItemId);

    if (!menuItem) {
      // Item not found in the main menu
      throw new OrderError('Sorry, this menu item could not be found. Please try another.');
    }

    const cartItem = cart.find(item => item.id === numericItemId);

    if (cartItem) {
      // Item already in cart, increment quantity
      cartItem.quantity += 1;
    } else {
      // Item not in cart, add it with quantity 1
      cart.push({ ...menuItem, quantity: 1 });
    }

    updateCartDisplay(); // Refresh the cart display
  } catch (error) {
    handleError(error); // Display any errors to the user
  }
}

/**
 * Calculates the total price of all items currently in the cart.
 * @returns {number} The calculated total price.
 */
function calculateTotal(cartItems=cart) {
  // Use reduce to sum up the price * quantity for each item
  return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Updates the quantity of an item in the cart or removes it if quantity becomes zero or less.
 * @param {number|string} itemId - The ID of the cart item to update.
 *                                Will be parsed to a number.
 * @param {number} change - The amount to change the quantity by (e.g., 1 for increment, -1 for decrement).
 * @returns {void}
 */
function updateItemQuantity(itemId, change) {
  try {
    const numericItemId = parseInt(String(itemId));
    const cartItemIndex = cart.findIndex(item => item.id === numericItemId);

    if (cartItemIndex === -1) {
      // Item to update was not found in the cart
      throw new OrderError('Item not found in cart. Cannot update quantity.');
    }

    cart[cartItemIndex].quantity += change;

    // If quantity drops to 0 or below, remove the item from the cart
    if (cart[cartItemIndex].quantity < 1) {
      cart.splice(cartItemIndex, 1); // Removes 1 element at cartItemIndex
    }

    updateCartDisplay(); // Refresh the cart display
  } catch (error) {
    handleError(error); // Display any errors
  }
}