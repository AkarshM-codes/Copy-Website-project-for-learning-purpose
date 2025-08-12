async function loadProducts() {
  const response = await fetch('products.json');
  const products = await response.json();
  const grid = document.getElementById('productGrid');

  grid.innerHTML = ''; // Clear existing

  products.forEach(product => {
    const card = document.createElement('div');
    card.className = "card bg-gray-100 rounded-lg overflow-hidden shadow hover:shadow-lg transition duration-300";
    card.innerHTML = `
      <a href="product.html">
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
        <div class="p-4">
          <h4 class="text-xl font-semibold">${product.name}</h4>
          <p class="text-sm text-gray-600">${product.description}</p>
        </div>
      </a>
    `;
    grid.appendChild(card);
  });
}

function filterCards() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    const title = card.querySelector('h4').innerText.toLowerCase();
    card.style.display = title.includes(input) ? "block" : "none";
  });
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("hidden");
}

window.onload = loadProducts;