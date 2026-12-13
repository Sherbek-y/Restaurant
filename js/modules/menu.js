
function displayMenuItems(argument) {
  const menuItems = document.getElementById('menu-items');
  menuItems.innerHTML = '';

  argument.forEach(item => {
    const itemElementHTML = `
      <div class="menu-item">
        <div class="menu-item-details">
          <span>${item.name} - $${item.price.toFixed(2)}</span>
          <span class="menu-item-category">${item.category}</span>
        </div>
        <button onclick="addToCart(${item.id})">
          Add to Cart
        </button>
      </div>
    `;

    menuItems.insertAdjacentHTML('beforeend', itemElementHTML);
  });
}

function filterByCategory(category) {
  let filteredMenu;

  if (category === 'all') {
    filteredMenu = menu;
  } else {
    filteredMenu = menu.filter(item => item.category === category);
  }

  displayMenuItems(filteredMenu);

  const buttons = document.querySelectorAll('.category-btn');

  buttons.forEach(btn => {
    btn.classList.toggle(
      'active',
      btn.dataset.category === category
    );
  });
}
