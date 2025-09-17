// Initial products
const products = [
  { name: 'Handmade Bag', artisan: 'Anita', img: 'images/handmadelamp.jpeg' },
  { name: 'Bamboo Lamp', artisan: 'Ramesh', img: 'images/bamboolamp.jpeg' },
  { name: 'Clay Pot', artisan: 'Sita', img: 'images/claypot.jpeg' }
];

const productsContainer = document.getElementById('productsContainer');
const artisanForm = document.getElementById('artisanForm');
const loadProducts = document.getElementById('loadProducts');
const langToggle = document.getElementById('langToggle');
let hindiMode = false;

function renderProducts() {
  productsContainer.innerHTML = '';
  products.forEach((item, index) => {
    productsContainer.innerHTML += `
      <div class="product-card">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>By: ${item.artisan}</p>
        <span class="favorite" onclick="toggleFavorite(${index})">★</span>
      </div>
    `;
  });
}

function toggleFavorite(index) {
  alert(`Marked ${products[index].name} as favorite!`);
}

artisanForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const product = document.getElementById('product').value;
  const img = document.getElementById('img').value;
  products.push({ name: product, artisan: name, img });
  renderProducts();
  artisanForm.reset();
});

loadProducts.addEventListener('click', renderProducts);

// Language Toggle
langToggle.addEventListener('click', () => {
  hindiMode = !hindiMode;
  document.getElementById('title').innerText = hindiMode
    ? 'स्थानीय कारीगर बाज़ार'
    : 'Local Artisans Marketplace';
  document.getElementById('heroTitle').innerText = hindiMode
    ? 'हस्तनिर्मित उत्पाद खोजें'
    : 'Discover Handmade Products';
  document.getElementById('heroDesc').innerText = hindiMode
    ? 'स्थानीय कारीगरों के लिए एआई अनुशंसाएँ'
    : 'Powered by AI recommendations for local artisans';
  langToggle.innerText = hindiMode ? '🌐 English' : '🌐 Hindi';
});

renderProducts();
