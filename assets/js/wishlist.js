// wishlist.js

function toggleWishlist(button) {
  const id = button.dataset.id;
  const title = button.dataset.title;
  const image = button.dataset.image;
  const price = button.dataset.price;

  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  const existing = wishlist.find((item) => item.id === id);

  if (existing) {
    wishlist = wishlist.filter((item) => item.id !== id);
    button.textContent = "🤍";
    button.title = "Add to Wishlist";
  } else {
    wishlist.push({ id, title, image, price });
    button.textContent = "❤️";
    button.title = "Remove from Wishlist";
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// This runs once page is loaded to sync icon states
document.addEventListener("DOMContentLoaded", () => {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  document.querySelectorAll(".wishlist-btn").forEach((btn) => {
    const id = btn.dataset.id;
    const isInWishlist = wishlist.find((item) => item.id === id);
    if (isInWishlist) {
      btn.textContent = "❤️";
      btn.title = "Remove from Wishlist";
    }
  });
});
