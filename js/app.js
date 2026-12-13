
document.addEventListener("DOMContentLoaded", function () {

  const categoryButtons = document.getElementById('category-buttons');

  // All button
  const allButton = document.createElement('button');

  allButton.className = 'category-btn active';
  allButton.textContent = 'All';

  allButton.setAttribute('data-category', 'all');

  allButton.onclick = () => filterByCategory('all');

  categoryButtons.appendChild(allButton);

  // Other category buttons
  categories.forEach(arg => {

    const categoryBtn = document.createElement('button');

    categoryBtn.textContent = arg;
    categoryBtn.className = 'category-btn';

    categoryBtn.setAttribute('data-category', arg);

    categoryBtn.onclick = () => filterByCategory(arg);

    categoryButtons.appendChild(categoryBtn);
  });

  filterByCategory('all');

});
