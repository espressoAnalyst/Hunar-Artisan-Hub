document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("product-container");

  // Read category from data-category attribute
  const category = container?.getAttribute("data-category");

  fetch("../data/products.json")
    .then((res) => res.json())
    .then((data) => {
      const filtered = data.products.filter((p) => p.category === category);

      if (filtered.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
      }

    //   container.innerHTML = filtered
    //     .map(
    //       (product) => `
    //       <div class="shop-card">
    //         <img src="${product.image}" alt="${product.title}">
    //         <h3>${product.title}</h3>
    //         <p>${product.description}</p>
    //       </div>
    //     `
    //     )
    //     .join("");
        container.innerHTML = filtered

    
  .map(
    (product) => `
      <div class="shop-card">
        <div class="card-image-wrapper">
          <img src="${product.image}" alt="${product.title}">
         <button class="wishlist-btn"
        title="Add to Wishlist"
        onclick="toggleWishlist(this)"
        data-id="${product.id}"
        data-title="${product.title}"
        data-image="${product.image}"
        data-price="${product.price}">
  🤍
</button>

        </div>
        <h3>${product.title}</h3>
        <p class="description">${product.description}</p>
        <div class="price-cart">
          <span class="price">₹${product.price}</span>
          <button class="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
    `
  )
  .join("");

setupCartButtons(); 
  // setupCartButtons(); 


    })
    .catch((err) => {
      container.innerHTML = "<p>Error loading products.</p>";
      console.error("Fetch error:", err);
    });

    
});
