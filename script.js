// ---------- Product data ----------
const products = [
    { id: 1, name: "Diamond Ring", category: "rings", price: 2499, rating: 4.9,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700" },
    { id: 2, name: "Diamond Necklace", category: "necklaces", price: 1999, rating: 4.8,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700" },
    { id: 3, name: "Diamond Earrings", category: "earrings", price: 1499, rating: 4.9,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700" },
    { id: 4, name: "Diamond Bracelet", category: "bracelets", price: 2299, rating: 4.8,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700" },
    { id: 5, name: "Gold Wedding Ring", category: "rings", price: 2999, rating: 4.7,
      image: "https://images.unsplash.com/photo-1598560912005-59a0b5c7b4b2?w=700" },
    { id: 6, name: "Gold Pendant", category: "necklaces", price: 1799, rating: 4.8,
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700" },
    { id: 7, name: "Luxury Earrings", category: "earrings", price: 1299, rating: 4.6,
      image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=700" },
    { id: 8, name: "Gold Bracelet", category: "bracelets", price: 1899, rating: 4.9,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=700" }
];

// ---------- Cart state (saved in the browser) ----------
let cart = [];
try {
    cart = JSON.parse(localStorage.getItem("royalGemsCart")) || [];
} catch (e) {
    cart = [];
}

function saveCart() {
    try { localStorage.setItem("royalGemsCart", JSON.stringify(cart)); } catch (e) {}
}

// ---------- Display products ----------
function displayProducts(category = "all", search = "") {
    const grid = document.getElementById("productGrid");

    const filtered = products.filter(product => {
        const matchesCategory = category === "all" || product.category === category;
        const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase().trim());
        return matchesCategory && matchesSearch;
    });

    grid.innerHTML = "";

    if (filtered.length === 0) {
        grid.innerHTML = "<p>No products found.</p>";
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">KSh ${product.price.toLocaleString()}</p>
                <p class="rating">★★★★★ ${product.rating}</p>
                <button class="add-button" data-product-id="${product.id}">
                    🛒 Add to Cart
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ---------- Add to cart ----------
document.getElementById("productGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-product-id]");
    if (!button) return;

    const productId = Number(button.dataset.productId);
    const product = products.find(item => item.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    openCart();
});

// ---------- Update cart ----------
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";
    let total = 0;
    let itemCount = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        itemCount += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>KSh ${item.price.toLocaleString()} × ${item.quantity}</p>
            </div>
            <button class="remove-item" data-remove-id="${item.id}">Remove</button>
        `;
        cartItems.appendChild(row);
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping bag is empty.</p>";
    }

    cartCount.textContent = itemCount;
    cartTotal.textContent = "KSh " + total.toLocaleString();
    saveCart();
}

// ---------- Remove from cart ----------
document.getElementById("cartItems").addEventListener("click", event => {
    const button = event.target.closest("[data-remove-id]");
    if (!button) return;

    const productId = Number(button.dataset.removeId);
    cart = cart.filter(item => item.id !== productId);
    updateCart();
});

// ---------- Category filtering ----------
document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        displayProducts(button.dataset.filter, document.getElementById("searchInput").value);
    });
});

// ---------- Search ----------
document.getElementById("searchToggle").addEventListener("click", () => {
    const panel = document.getElementById("searchPanel");
    panel.classList.toggle("show");
    if (panel.classList.contains("show")) {
        document.getElementById("searchInput").focus();
    }
});

document.getElementById("searchInput").addEventListener("input", event => {
    const activeCategory = document.querySelector(".category.active").dataset.filter;
    displayProducts(activeCategory, event.target.value);
});

// ---------- Cart panel open / close ----------
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function openCart() {
    cartPanel.classList.add("open");
    overlay.classList.add("show");
}

function closeCart() {
    cartPanel.classList.remove("open");
    overlay.classList.remove("show");
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCart();
});

// ---------- Checkout (demo) ----------
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert("Thank you for shopping with Royal Gems!\nOrder total: KSh " +
          total.toLocaleString() + "\n\n(This is a demo checkout.)");
    cart = [];
    updateCart();
    closeCart();
});

// ---------- Mobile menu ----------
const mainNav = document.getElementById("mainNav");
document.getElementById("menuToggle").addEventListener("click", () => {
    mainNav.classList.toggle("show");
});
mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => mainNav.classList.remove("show"));
});

// ---------- Hero slider ----------
const slides = document.querySelectorAll(".hero-slide");
const dotsContainer = document.getElementById("slideDots");
let currentSlide = 0;
let slideTimer;

slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Go to slide " + (index + 1));
    dot.addEventListener("click", () => { showSlide(index); restartTimer(); });
    dotsContainer.appendChild(dot);
});

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    dotsContainer.querySelectorAll("button").forEach((dot, i) =>
        dot.classList.toggle("active", i === currentSlide));
}

function restartTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
}

document.getElementById("nextSlide").addEventListener("click", () => {
    showSlide(currentSlide + 1); restartTimer();
});
document.getElementById("previousSlide").addEventListener("click", () => {
    showSlide(currentSlide - 1); restartTimer();
});

// ---------- Newsletter ----------
document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();
    const message = document.getElementById("newsletterMessage");
    message.textContent = "Thank you for subscribing to Royal Gems!";
    event.target.reset();
});

// ---------- Start ----------
displayProducts();
updateCart();
showSlide(0);
restartTimer();
