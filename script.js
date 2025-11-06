// Initialize cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

// Display cart items
if (window.location.pathname.includes("cart.html")) {
  displayCart();
}

function displayCart() {
  const container = document.getElementById("cart-items");
  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      container.innerHTML += `
        <div class="cart-item">
          <h4>${item.name}</h4>
          <p>₹${item.price} × ${item.quantity}</p>
          <div class="cart-buttons">
            <button onclick="changeQty(${index}, 1)">+</button>
            <button onclick="changeQty(${index}, -1)">-</button>
            <button onclick="removeItem(${index})">Remove</button>
          </div>
        </div>
      `;
    });
  }

  document.getElementById("cart-total").textContent = `Total: ₹${total}`;
}

function changeQty(index, amount) {
  cart[index].quantity += amount;
  if (cart[index].quantity <= 0) cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

function goToCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  window.location.href = "checkout.html";
}

// Checkout summary
if (window.location.pathname.includes("checkout.html")) {
  const summary = document.getElementById("checkout-summary");
  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity;
    summary.innerHTML += `<p>${item.name} - ₹${item.price} × ${item.quantity}</p>`;
  });
  summary.innerHTML += `<h3>Total: ₹${total}</h3>`;

  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Order Confirmed! Thank you for shopping with Shiv Shakri Stationery.");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  });
}

updateCartCount();
