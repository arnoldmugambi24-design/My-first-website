# Arnold's Deals

A lightweight static shopping website built with HTML, CSS and JavaScript.

## Store contents

The homepage currently displays seven Kilimall affiliate product listings. Each product uses its supplied affiliate URL and opens the Kilimall listing in a new tab.

## Important operating notes

- Product prices and stock are not synchronized automatically. Customers should confirm the current price, availability, delivery and seller details on Kilimall.
- Affiliate links are external purchase destinations. The website does not process payments or orders.
- The cart and checkout are not part of the affiliate purchase flow; checkout remains disabled until a secure, supported ordering system is intentionally implemented.
- The product list is also documented in `affiliate-products.md`. Keep that file and the product cards in `index.html` consistent when adding or changing products.
- Do not publish passwords, API keys, payment information, private dashboard links or verification codes in this repository.
- Test the homepage, search, navigation and every product link after making changes.

## Main files

- `index.html` — store homepage and product listings
- `style.css` — responsive styling
- `app.js` — product search and cart-count utilities
- `cart.html` — cart page (checkout disabled)
- `messages.html` — informational messages
- `affiliate-products.md` — product and affiliate-link reference list
