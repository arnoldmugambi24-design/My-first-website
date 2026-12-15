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


## Store launch checklist

- [ ] Confirm GitHub Pages is enabled and note the published URL in repository settings.
- [ ] Open the published site on a phone and desktop.
- [ ] Test search, category navigation, the Messages page and every Kilimall affiliate link.
- [ ] Add product photos only from images the store owner is allowed to use; product photos are not currently included in the homepage cards.
- [ ] Check prices, stock, delivery and seller details on Kilimall before publishing price claims.
- [ ] Share the public store link only in relevant communities where promotion is allowed. Do not spam people or collect/share private contact details.
- [ ] Review Kilimall affiliate reports to measure clicks and commissions; the website does not currently provide click analytics.

## Customer-facing wording

Use clear, honest product descriptions. Avoid claims such as "best", "guaranteed", or "everyone is buying" unless independently verified. Keep the affiliate notice visible so visitors understand that the store may earn a commission.
