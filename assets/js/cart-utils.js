// assets/js/cart-utils.js
function setupCartButtons() {
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".shop-card");
      const id = card.querySelector(".wishlist-btn")?.dataset?.id;
      const title = card.querySelector("h3").textContent;
      const image = card.querySelector("img").src;
      const price = card.querySelector(".price").textContent.replace("₹", "");

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existing = cart.find((item) => item.id === id);

      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({
          id,
          title,
          image,
          price,
          quantity: 1,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      btn.textContent = "Added 🛒";
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = "Add to Cart";
        btn.disabled = false;
      }, 1000);
    });
  });
}
