const products = [
  {
    id: 1,
    name: 'Baccarat Rouge 540',
    brand: 'Maison Francis Kurkdjian',
    gender: 'Унисекс',
    type: 'Extrait de Parfum',
    volume: '70 мл',
    oldPrice: 14990,
    price: 13200,
    notes: 'Шафран, жасмин, амбра, кедр. Воздушный, сияющий, дорогой по звучанию.'
  },
  {
    id: 2,
    name: 'Libre Intense',
    brand: 'Yves Saint Laurent',
    gender: 'Женский',
    type: 'Парфюмированная вода',
    volume: '90 мл',
    oldPrice: 6390,
    price: 5690,
    notes: 'Лаванда, жасмин самбак, ваниль. Яркий и женственный аромат с тёплой базой.'
  },
  {
    id: 3,
    name: 'Bleu de Chanel',
    brand: 'Chanel',
    gender: 'Мужской',
    type: 'Парфюмированная вода',
    volume: '100 мл',
    oldPrice: 6890,
    price: 6150,
    notes: 'Грейпфрут, ладан, сандал. Свежий старт и благородная древесная база.'
  },
  {
    id: 4,
    name: 'Black Orchid',
    brand: 'Tom Ford',
    gender: 'Унисекс',
    type: 'Парфюмированная вода',
    volume: '100 мл',
    oldPrice: 7990,
    price: 7350,
    notes: 'Трюфель, орхидея, пачули, шоколад. Густой, вечерний, чувственный.'
  },
  {
    id: 5,
    name: 'Sauvage',
    brand: 'Dior',
    gender: 'Мужской',
    type: 'Туалетная вода',
    volume: '100 мл',
    oldPrice: 5490,
    price: 4890,
    notes: 'Бергамот, перец, амброксан. Свежий, узнаваемый, уверенный.'
  },
  {
    id: 6,
    name: 'Delina',
    brand: 'Parfums de Marly',
    gender: 'Женский',
    type: 'Парфюмированная вода',
    volume: '75 мл',
    oldPrice: 10490,
    price: 9590,
    notes: 'Личи, роза, ревень, мускус. Романтичный и очень комплиментарный.'
  },
  {
    id: 7,
    name: 'Erba Pura',
    brand: 'Xerjoff',
    gender: 'Унисекс',
    type: 'Парфюмированная вода',
    volume: '100 мл',
    oldPrice: 9990,
    price: 9120,
    notes: 'Цитрусы, фрукты, белый мускус. Сочный, яркий, праздничный.'
  },
  {
    id: 8,
    name: 'Miss Dior Blooming Bouquet',
    brand: 'Dior',
    gender: 'Женский',
    type: 'Туалетная вода',
    volume: '100 мл',
    oldPrice: 5090,
    price: 4580,
    notes: 'Пион, роза, белый мускус. Лёгкий, чистый, очень нежный.'
  }
];

const productGrid = document.getElementById('productGrid');
const brandFilter = document.getElementById('brandFilter');
const genderFilter = document.getElementById('genderFilter');
const typeFilter = document.getElementById('typeFilter');
const searchInput = document.getElementById('searchInput');
const cartToggle = document.getElementById('cartToggle');
const cartClose = document.getElementById('cartClose');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartCount');

let cart = JSON.parse(localStorage.getItem('perfume-cart') || '[]');

function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' грн';
}

function populateBrandFilter() {
  [...new Set(products.map(item => item.brand))].sort().forEach(brand => {
    const option = document.createElement('option');
    option.value = brand;
    option.textContent = brand;
    brandFilter.appendChild(option);
  });
}

function getFilteredProducts() {
  const search = searchInput.value.toLowerCase().trim();
  return products.filter(product => {
    const matchGender = genderFilter.value === 'all' || product.gender === genderFilter.value;
    const matchBrand = brandFilter.value === 'all' || product.brand === brandFilter.value;
    const matchType = typeFilter.value === 'all' || product.type === typeFilter.value;
    const matchSearch = !search || `${product.name} ${product.brand} ${product.notes}`.toLowerCase().includes(search);
    return matchGender && matchBrand && matchType && matchSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();

  if (!filtered.length) {
    productGrid.innerHTML = `<div class="empty-state">По вашему запросу ничего не найдено. Попробуйте изменить фильтры или поиск.</div>`;
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-media"><span>${product.brand}</span></div>
      <div class="product-meta">
        <span>${product.gender}</span>
        <span>${product.volume}</span>
      </div>
      <h3>${product.name}</h3>
      <div class="product-meta">
        <span>${product.brand}</span>
        <span>${product.type}</span>
      </div>
      <p class="product-notes">${product.notes}</p>
      <div class="price-row">
        <span class="price-old">${formatPrice(product.oldPrice)}</span>
        <span class="price-new">${formatPrice(product.price)}</span>
      </div>
      <div class="card-actions">
        <button class="ghost" type="button">Подробнее</button>
        <button class="solid" type="button" onclick="addToCart(${product.id})">В корзину</button>
      </div>
    </article>
  `).join('');
}

function saveCart() {
  localStorage.setItem('perfume-cart', JSON.stringify(cart));
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
}
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;

function renderCart() {
  const detailed = cart.map(entry => {
    const product = products.find(item => item.id === entry.id);
    return { ...product, qty: entry.qty };
  });

  cartCountEl.textContent = detailed.reduce((sum, item) => sum + item.qty, 0);

  if (!detailed.length) {
    cartItemsEl.innerHTML = `<div class="empty-state">Корзина пока пустая. Добавьте несколько ароматов в каталогe.</div>`;
    cartTotalEl.textContent = formatPrice(0);
    return;
  }

  cartItemsEl.innerHTML = detailed.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <small>${item.brand} • ${item.volume} • ${item.qty} шт.</small>
      </div>
      <div>
        <strong>${formatPrice(item.price * item.qty)}</strong>
        <button type="button" onclick="removeFromCart(${item.id})">Удалить</button>
      </div>
    </div>
  `).join('');

  const total = detailed.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotalEl.textContent = formatPrice(total);
}

function openCart() {
  cartDrawer.classList.add('open');
  overlay.classList.add('show');
  cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  overlay.classList.remove('show');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

[brandFilter, genderFilter, typeFilter].forEach(el => el.addEventListener('change', renderProducts));
searchInput.addEventListener('input', renderProducts);
cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

populateBrandFilter();
renderProducts();
renderCart();
