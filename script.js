// Array of Product Objects
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    description: "High-quality wireless sound with noise cancellation."
  },
  {
    id: 2,
    name: "Classic Leather Watch",
    category: "Accessories",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    description: "Timeless analog watch with a genuine leather strap."
  },
  {
    id: 3,
    name: "Running Sneakers",
    category: "Footwear",
    price: 65.50,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    description: "Lightweight and breathable sneakers built for daily runs."
  },
  {
    id: 4,
    name: "Minimalist Backpack",
    category: "Accessories",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    description: "Water-resistant backpack with a padded laptop slot."
  },
  {
    id: 5,
    name: "Smart Fitness Tracker",
    category: "Electronics",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=600&q=80",
    description: "Monitor your heart rate, steps, and daily fitness goals."
  },
  {
    id: 6,
    name: "Denim Jacket",
    category: "Clothing",
    price: 75.00,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
    description: "Classic blue denim jacket with comfortable stretch fabric."
  },
  {
    id: 7,
    name: "Ergonomic Desk Chair",
    category: "Furniture",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1580481072645-022f9a6d1294?auto=format&fit=crop&w=600&q=80",
    description: "Breathable mesh back with adjustable lumbar support."
  },
  {
    id: 8,
    name: "Hydrating Facial Cream",
    category: "Cosmetics",
    price: 24.50,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    description: "Nourishing skin cream made with organic ingredients."
  }
];

// Reusable function to render cards into a target container
function displayProducts(productList, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return; // Exit if the container element isn't on the current page

  container.innerHTML = "";

  productList.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <div class="product-image-wrapper">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-details">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="btn-add-cart" onclick="addToCart('${product.name}')">Add to Cart</button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// Mobile Hamburger Menu Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Add to Cart helper
let cartCount = 0;
function addToCart(name) {
  cartCount++;
  document.querySelectorAll(".cart-badge").forEach(badge => {
    badge.innerText = cartCount;
  });
  alert(`${name} has been added to your cart!`);
}

// Check which page we are on and render accordingly:
displayProducts(products.slice(0, 4), "featuredGrid"); // Show top 4 on Home
displayProducts(products, "allProductsGrid");         // Show all 8 on Products page