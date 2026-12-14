
/* =====================================
   ARNOLD'S DEALS — SHARED JAVASCRIPT
===================================== */

(function () {
    "use strict";

    const CART_KEY = "arnoldCart";

    /* READ SAVED CART */

    function getCart() {
        try {
            const savedCart = localStorage.getItem(CART_KEY);
            const cart = JSON.parse(savedCart || "[]");

            return Array.isArray(cart) ? cart : [];
        } catch (error) {
            console.error("Could not read shopping cart:", error);
            return [];
        }
    }

    /* SAVE CART */

    function saveCart(cart) {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
            updateCartCount();
            return true;
        } catch (error) {
            console.error("Could not save shopping cart:", error);
            showMessage("Unable to save your cart. Please try again.");
            return false;
        }
    }

    /* UPDATE CART COUNTER */

    function updateCartCount() {
        const cart = getCart();

        const totalItems = cart.reduce(function (total, item) {
            const quantity = Number(item.quantity);

            return total + (
                Number.isFinite(quantity) && quantity > 0
                    ? quantity
                    : 1
            );
        }, 0);

        const counters = document.querySelectorAll(
            ".cart-count, #cartCount, #cart-count, [data-cart-count]"
        );

        counters.forEach(function (counter) {
            counter.textContent = totalItems;
            counter.hidden = totalItems === 0;
        });

        return totalItems;
    }

    /* DISPLAY FEEDBACK */

    let messageTimer;

    function showMessage(message) {
        let notification = document.getElementById("site-message");

        if (!notification) {
            notification = document.createElement("div");
            notification.id = "site-message";
            notification.setAttribute("role", "status");
            notification.setAttribute("aria-live", "polite");

            notification.style.cssText = `
                position: fixed;
                top: 15px;
                left: 10px;
                right: 10px;
                z-index: 2000;
                padding: 14px;
                background: #146c43;
                color: white;
                text-align: center;
                border-radius: 10px;
                font-weight: bold;
                box-shadow: 0 3px 12px rgba(0,0,0,0.2);
            `;

            document.body.appendChild(notification);
        }

        notification.textContent = message;
        notification.hidden = false;

        clearTimeout(messageTimer);

        messageTimer = setTimeout(function () {
            notification.hidden = true;
        }, 2500);
    }

    /* ADD PRODUCT TO CART */

    function addToCart(name, price, image) {
        const productName = String(name || "").trim();
        const productPrice = Number(price);

        if (!productName || !Number.isFinite(productPrice) || productPrice < 0) {
            showMessage("Product information is invalid.");
            return;
        }

        let imageUrl = "";

        if (typeof image === "string") {
            imageUrl = image;
        } else if (image && typeof image.src === "string") {
            imageUrl = image.src;
        }

        const cart = getCart();

        const existingProduct = cart.find(function (item) {
            return String(item.name || "").toLowerCase() ===
                productName.toLowerCase();
        });

        if (existingProduct) {
            existingProduct.quantity =
                (Number(existingProduct.quantity) || 1) + 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                image: imageUrl,
                quantity: 1
            });
        }

        if (saveCart(cart)) {
            showMessage(productName + " added to your cart!");
        }
    }

    /* SEARCH PRODUCTS */

    function searchProducts() {
        const searchBox = document.getElementById("productSearch");

        if (!searchBox) {
            return;
        }

        const searchTerm = searchBox.value
            .trim()
            .toLowerCase();

        const products = document.querySelectorAll(
            ".product-card, .product-item, [data-product-card]"
        );

        let visibleProducts = 0;

        products.forEach(function (product) {
            const productName = product.dataset.name || "";
            const productCategory = product.dataset.category || "";

            const searchableText = (
                product.textContent + " " +
                productName + " " +
                productCategory
            ).toLowerCase();

            const matches = searchableText.includes(searchTerm);

            product.style.display = matches ? "" : "none";

            if (matches) {
                visibleProducts++;
            }
        });

        return visibleProducts;
    }

    /* INITIALIZE WEBSITE FEATURES */

    function initializeWebsite() {
        updateCartCount();

        const searchBox = document.getElementById("productSearch");

        if (searchBox) {
            searchBox.addEventListener("input", searchProducts);
        }
    }

    /* MAKE FUNCTIONS AVAILABLE TO HTML PAGES */

    window.getArnoldCart = getCart;
    window.saveArnoldCart = saveCart;
    window.updateCartCount = updateCartCount;
    window.addToCart = addToCart;
    window.searchProducts = searchProducts;
    
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeWebsite
        );
    } else {
        initializeWebsite();
    }

})();
 
