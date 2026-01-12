const products = [
  { name: 'Tie-Dye Lounge Set', price: 150, image: 'assets/images/photo-1432149877166-f75d49000351.jpg' },
  { name: 'Sunburst Tracksuit', price: 500, image: 'assets/images/photo-1515886657613-9f3515b0c78f.jpg' },
  { name: 'Retro Red Streetwear', price: 300, image: 'assets/images/photo-1529139574466-a303027c1d8b.jpg' },
  { name: 'Urban Sportwear Combo', price: 250, image: 'assets/images/photo-1588117260148-b47818741c74.jpg' },
  { name: 'Oversized Knit & Coat', price: 450, image: 'assets/images/photo-1603344797033-f0f4f587ab60.jpg' },
  { name: 'Chic Monochrome Blazer', price: 550, image: 'assets/images/photo-1608748010899-18f300247112.jpg' },
];

const cart = new Map();

function renderProducts() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  products.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h4>${product.name}</h4>
      <p>$${product.price}</p>
      <button onclick="addToCart(${index})">Add to Bundle</button>
    `;
    grid.appendChild(card);
  });
}

function addToCart(index) {
  if (cart.has(index)) {
    cart.get(index).quantity += 1;
  } else {
    cart.set(index, { ...products[index], quantity: 1 });
  }
  updateCart();
}

function increment(index) {
  cart.get(index).quantity++;
  updateCart();
}

function decrement(index) {
  if (cart.get(index).quantity > 1) {
    cart.get(index).quantity--;
  } else {
    cart.delete(index);
  }
  updateCart();
}

function removeItem(index) {
  cart.delete(index);
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById('cartList');
  const discountText = document.getElementById('discount');
  const subtotalText = document.getElementById('subtotal');

  let total = 0;
  cartList.innerHTML = '';

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    const li = document.createElement('li');
    li.innerHTML = `
      <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;" />
      <span>${item.name}</span>
      <div class="cart-actions">
        <button onclick="decrement(${index})">-</button>
        <span>${item.quantity}</span>
        <button onclick="increment(${index})">+</button>
        <span>$${itemTotal}</span>
        <button onclick="removeItem(${index})">🗑️</button>
      </div>
    `;
    cartList.appendChild(li);
    total += itemTotal;
  });

  const discount = cart.size >= 3 ? total * 0.3 : 0;
  const subtotal = total - discount;

  discountText.innerText = `$${discount.toFixed(2)}`;
  subtotalText.innerText = `$${subtotal.toFixed(2)}`;
}

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.size === 0) {
    alert('Your bundle is empty!');
  } else {
    alert('Items added to cart! Total: ' + document.getElementById('subtotal').innerText);
  }
});

renderProducts();