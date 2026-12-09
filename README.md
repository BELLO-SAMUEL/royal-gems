# 💎 Royal Gems — Luxury Jewelry E-Commerce Website

A responsive, gold-on-black jewelry storefront built with plain **HTML, CSS and JavaScript** — no frameworks, no build step.

## ✨ Features

- Sticky navigation with mobile hamburger menu
- Auto-playing hero slider (arrows + dots)
- Category filters: All, Rings, Necklaces, Earrings, Bracelets
- Live product search
- Shopping bag side panel: add, remove, quantity and total in KSh
- Cart saved in the browser (`localStorage`), so it survives a refresh
- Newsletter sign-up form and demo checkout
- Fully responsive (4 → 2 → 1 product columns)

## 📁 Project Structure

```
royal-gems/
├── index.html   # Page structure (header, hero, shop, about, newsletter, cart)
├── style.css    # Luxury black & gold theme + responsive rules
├── script.js    # Products, filtering, search, cart, slider, menu
├── README.md
└── .gitignore
```

## 🚀 Run Locally

Just open `index.html` in a browser. Or serve it:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## ⚙️ How It Works

| Part | What happens |
|------|--------------|
| **Products** | Defined in the `products` array in `script.js`. `displayProducts()` builds the cards. |
| **Filter + Search** | Category buttons carry `data-filter`; the search box calls `displayProducts(category, text)`. |
| **Cart** | "Add to Cart" uses event delegation on `#productGrid`. `updateCart()` redraws items, count and total, then saves to `localStorage`. |
| **Cart panel** | `openCart()` / `closeCart()` toggle `.open` and the dark `.overlay`. Press `Esc` to close. |
| **Slider** | `showSlide()` toggles `.active`; a 5-second timer advances slides. |
| **Mobile menu** | The ☰ button toggles `.show` on the nav (visible under 600px). |

## 🛍 Add or Edit a Product

Add an object to the `products` array in `script.js`:

```js
{
  id: 9,
  name: "Pearl Necklace",
  category: "necklaces",   // rings | necklaces | earrings | bracelets
  price: 1599,
  rating: 4.7,
  image: "https://your-image-url.jpg"
}
```

`id` must be unique.

## 🌍 Deploy Free with GitHub Pages

1. Push the project to GitHub.
2. Repo → **Settings → Pages**.
3. Source: **Deploy from a branch** → branch `main`, folder `/ (root)` → **Save**.
4. Your site goes live at `https://YOUR-USERNAME.github.io/royal-gems/`.

## 📝 Notes

- Images load from Unsplash, so an internet connection is needed. For production, download them into an `images/` folder.
- Checkout is a **demo** only. To accept real payments, connect a gateway (e.g. M-Pesa Daraja, Stripe, Paystack) with a backend.

## 📄 License

MIT — free to use and modify.
