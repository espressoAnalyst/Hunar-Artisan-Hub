// // cart.js

// document.addEventListener("DOMContentLoaded", () => {
//   const cartContainer = document.getElementById("cart-items");
//   const summary = document.getElementById("cart-summary");

//   let cart = JSON.parse(localStorage.getItem("cart")) || [];

//   function renderCart() {
//     if (cart.length === 0) {
//       cartContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
//       summary.textContent = "";
//       return;
//     }

//     cartContainer.innerHTML = cart.map(item => `
//       <div class="cart-card">
//         <img src="${item.image}" alt="${item.title}" />
//         <h3>${item.title}</h3>
//         <span class="price">₹${item.price}</span>
//         <div class="quantity-controls">
//           <button onclick="updateQuantity('${item.id}', -1)">-</button>
//           <span>${item.quantity}</span>
//           <button onclick="updateQuantity('${item.id}', 1)">+</button>
//         </div>
//         <button class="remove-btn" onclick="removeItem('${item.id}')">Remove</button>
//       </div>
//     `).join("");

//     const total = cart.reduce((sum, item) => sum + item.quantity * parseFloat(item.price), 0);
//     summary.textContent = `Total: ₹${total.toFixed(2)}`;
//   }

//   window.updateQuantity = function (id, delta) {
//     const item = cart.find(i => i.id === id);
//     if (!item) return;

//     item.quantity += delta;
//     if (item.quantity <= 0) {
//       cart = cart.filter(i => i.id !== id);
//     }
//     localStorage.setItem("cart", JSON.stringify(cart));
//     renderCart();
//   }

//   window.removeItem = function (id) {
//     cart = cart.filter(item => item.id !== id);
//     localStorage.setItem("cart", JSON.stringify(cart));
//     renderCart();
//   }

//   renderCart();
// });

//********************************************************************************************************************************* */

// // This function attaches click listeners to all cart buttons
// function setupCartButtons() {
//   document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
//     btn.addEventListener("click", () => {
//       const card = btn.closest(".shop-card");
//       const id = card.querySelector(".wishlist-btn")?.dataset?.id;
//       const title = card.querySelector("h3").textContent;
//       const image = card.querySelector("img").src;
//       const price = card.querySelector(".price").textContent.replace("₹", "");

//       let cart = JSON.parse(localStorage.getItem("cart")) || [];

//       const existing = cart.find((item) => item.id === id);

//       if (existing) {
//         existing.quantity += 1;
//       } else {
//         cart.push({
//           id,
//           title,
//           image,
//           price,
//           quantity: 1,
//         });
//       }

//       localStorage.setItem("cart", JSON.stringify(cart));
//       btn.textContent = "Added 🛒";
//       btn.disabled = true;

//       setTimeout(() => {
//         btn.textContent = "Add to Cart";
//         btn.disabled = false;
//       }, 1000);
//     });
//   });
// }

// cart.js

document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    if (cart.length === 0) {
      cartContainer.innerHTML = `<p class="empty-cart-message">Your cart is empty 🛒</p>`;
      summary.innerHTML = "";
      return;
    }

    // Render cart item cards
    cartContainer.innerHTML = cart.map(item => `
      <div class="cart-card">
        <img src="${item.image}" alt="${item.title}" />
        <div class="cart-details">
          <h3>${item.title}</h3>
          <p>Price: ₹${item.price} × ${item.quantity}</p>
          <div class="quantity-controls">
            <button onclick="updateQuantity('${item.id}', -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="updateQuantity('${item.id}', 1)">+</button>
          </div>
          <button class="remove-btn" onclick="removeItem('${item.id}')">Remove</button>
        </div>
      </div>
    `).join("");

    // Calculate total
    const total = cart.reduce((sum, item) => sum + item.quantity * parseFloat(item.price), 0);

    // Render summary section with checkout button
    summary.innerHTML = `
      <p class="summary-text">You have ${cart.length} item${cart.length > 1 ? "s" : ""} in your cart</p>
      <p class="total-amount">Total: ₹${total.toFixed(2)}</p>
      <button id="checkout-btn" class="checkout-button">Proceed to Checkout</button>
    `;

    // Attach click handler to checkout button
    document.getElementById("checkout-btn").addEventListener("click", () => {
      window.location.href = "../pages/checkout.html";
    });
  }

  // Update quantity function
  window.updateQuantity = function (id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  };

  // Remove item function
  window.removeItem = function (id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  };

  // Initial render
  renderCart();
});
