document.addEventListener("DOMContentLoaded", () => {
  const summaryContainer = document.getElementById("order-summary");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    summaryContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
    return;
  }

  let total = 0;
  summaryContainer.innerHTML = cart.map(item => {
    const itemTotal = item.quantity * parseFloat(item.price);
    total += itemTotal;
    return `
      <div class="summary-item">
        <p><strong>${item.title}</strong> × ${item.quantity}</p>
        <p>₹${itemTotal.toFixed(2)}</p>
      </div>
    `;
  }).join("") + `<hr><p><strong>Total: ₹${total.toFixed(2)}</strong></p>`;
});

function selectPayment(method) {
  if (method === "cod") {
    window.location.href = "payment-cod.html";
  } else if (method === "upi") {
    window.location.href = "payment-upi.html";
  } else if (method === "card") {
    window.location.href = "payment-card.html";
  }
}
