// @ts-check

/**
 * @file Manages the display of menu items and category filtering.
 */

/**
 * Creates the HTML string for a single menu item to be displayed.
 * This is a helper function for displayMenuItems.
 * @param {MenuItem} menuItem - The menu item object.
 * @returns {string} The HTML string for the menu item.
 */
function createMenuItemHTML(menuItem) {
    return `
        <div class="menu-item">
            <div class="menu-item-details">
                <span>${menuItem.name} - $${menuItem.price.toFixed(2)}</span>
                <span class="menu-item-category">${menuItem.category}</span>
            </div>
            <button onclick="addToCart(${menuItem.id})">Add to Cart</button>
        </div>
    `;
}

/**
 * Displays an array of menu items in the UI.
 * @param {Array<MenuItem>} menuItemsToDisplay - Array of menu item objects to display.
 * @returns {void}
 */
function displayMenuItems(menuItemsToDisplay) {
    const menuItemsContainer = document.getElementById('menu-items');
    if (!menuItemsContainer) {
        console.error("Menu items container (#menu-items) not found in DOM.");
        return;
    }
    // Clear existing items to prevent duplication on re-render
    menuItemsContainer.innerHTML = '';

    menuItemsToDisplay.forEach(item => {
        // Use the helper function to generate HTML for each item
        menuItemsContainer.innerHTML += createMenuItemHTML(item);
    });
}

/**
 * Filters the main menu based on the selected category and updates the display.
 * @param {string} category - The category to filter by. Use "all" to show all items.
 * @returns {void}
 */
function filterByCategory(category) {
    let filteredMenu;
    if (category === 'all') {
        filteredMenu = menu; // 'menu' is globally available from menu-data.js
    } else {
        filteredMenu = menu.filter(item => item.category === category);
    }
    // displayMenuItems(filteredMenu);

    // Update the active state of category buttons
    const buttons = document.querySelectorAll('.category-btn');
    // buttons.forEach(btn => {
    //     // Toggle 'active' class based on whether the button's data-category matches the selected category
    //     btn.classList.toggle('active', btn.dataset.category === category);
    // });
    return filteredMenu
}

// The addToCart function called by onclick is now defined in js/modules/cart.js
// No placeholder needed here anymore.