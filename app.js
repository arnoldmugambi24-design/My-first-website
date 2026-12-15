/* =====================================
   ARNOLD'S DEALS — SHARED JAVASCRIPT
===================================== */

(function () {
    "use strict";

    const CART_KEY = "arnoldCart";

    function getCart() {
        try {
            const savedCart = localStorage.getItem(CART_KEY);
            const parsed = JSON.parse(savedCart || "[]");

            if (!Array.isArray(parsed)) return [];

            return parsed.filter(function (item) {
                return item &&
                    typeof item.name === "string" &&
                    Number.isFinite(Number(item.price)) &&
                    Number(item.price) >= 0 &&
                    Number.isFinite(Number(item.quantity)) &&
                    Number(item.quantity) > 0;
            });
        } catch (error) {
            console.error("Could not read shopping cart:", error);
            return [];
        }
    }

    function updateCartCount() {
        const totalItems = getCart().reduce(function (total, item) {
            return total + Number(item.quantity);
        }, 0);

        document.querySelectorAll(
            ".cart-count, #cartCount, #cart-count, [data-cart-count]"
        ).forEach(function (counter) {
            counter.textContent = totalItems;
            counter.hidden = totalItems === 0;
            counter.setAttribute("aria-label", totalItems + " items in cart");
        });

        return totalItems;
    }

    let messageTimer;

    function showMessage(message) {
        let notification = document.getElementById("site-message");

        if (!notification) {
            notification = document.createElement("div");
            notification.id = "site-message";
            notification.setAttribute("role", "status");
            notification.setAttribute("aria-live", "polite");
            notification.style.cssText =
                "position:fixed;top:15px;left:10px;right:10px;z-index:2000;" +
                "padding:14px;background:linear-gradient(120deg,#d94718,#f05a28,#ff9f1c);color:white;text-align:center;" +
                "border-radius:10px;font-weight:bold;box-shadow:0 3px 12px rgba(0,0,0,.2)";
            document.body.appendChild(notification);
        }

        notification.textContent = message;
        notification.hidden = false;
        clearTimeout(messageTimer);
        messageTimer = setTimeout(function () {
            notification.hidden = true;
        }, 2500);
    }

    function saveCart(cart) {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
            updateCartCount();
            return true;
        } catch (error) {
            console.error("Could not save shopping cart:", error);
            showMessage("Your cart could not be saved. Please try again.");
            return false;
        }
    }

    function addToCart(name, price, image) {
        const productName = String(name || "").trim();
        const productPrice = Number(price);

        if (!productName || !Number.isFinite(productPrice) || productPrice <= 0) {
            showMessage("This product cannot be added because its details are incomplete.");
            return;
        }

        const imageUrl = typeof image === "string" ? image : "";
        const cart = getCart();
        const existing = cart.find(function (item) {
            return item.name.toLowerCase() === productName.toLowerCase();
        });

        if (existing) {
            existing.quantity = Number(existing.quantity) + 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                image: imageUrl,
                quantity: 1
            });
        }

        if (saveCart(cart)) {
            showMessage(productName + " added to your cart.");
        }
    }

    function searchProducts() {
        const searchBox = document.getElementById("productSearch");
        if (!searchBox) return 0;

        const term = searchBox.value.trim().toLowerCase();
        const products = document.querySelectorAll(
            ".product-card, .product-item, [data-product-card]"
        );
        let visible = 0;

        products.forEach(function (product) {
            const searchable = (
                product.textContent + " " +
                (product.dataset.name || "") + " " +
                (product.dataset.category || "")
            ).toLowerCase();

            const matches = searchable.includes(term);
            product.hidden = !matches;
            if (matches) visible++;
        });

        const message = document.getElementById("searchMessage");
        if (message) {
            if (!term) {
                message.textContent = "";
            } else if (visible === 0) {
                message.textContent = "No matching products found. Try another search.";
            } else {
                message.textContent = visible + (visible === 1
                    ? " matching listing found."
                    : " matching listings found.");
            }
        }

        return visible;
    }

    function initializeWebsite() {
        updateCartCount();

        const searchBox = document.getElementById("productSearch");
        if (searchBox) {
            searchBox.addEventListener("input", searchProducts);
        }
    }

    window.getArnoldCart = getCart;
    window.saveArnoldCart = saveCart;
    window.updateCartCount = updateCartCount;
    window.addToCart = addToCart;
    window.searchProducts = searchProducts;
    window.showArnoldMessage = showMessage;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeWebsite);
    } else {
        initializeWebsite();
    }
})();
