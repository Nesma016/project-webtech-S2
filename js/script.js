// 1. Array voor de items 
let cart = [];
let wishlist = [];

const cartItemsList = document.querySelector(".cart-items");
const wishlistItemsList = document.querySelector(".wishlist-items");

// 2. Loop door alle productkaarten
document.querySelectorAll(".product-card").forEach(card => {
    const name = card.querySelector("h3").innerText;
    const priceRaw = card.querySelector(".price").innerText;
    const imgSrc = card.querySelector("img").src;

    // Converteer prijs naar getal (bijv. "€14,20" -> 14.20)
    const price = parseFloat(priceRaw.replace('€', '').replace(',', '.'));

    card.querySelector(".cart-btn").addEventListener("click", () => {
        addToCart(name, price, imgSrc);
    });

    card.querySelector(".wishlist-btn").addEventListener("click", () => {
        addToWishlist(name, price, imgSrc);
    });
});

// 3. Winkelmandje (met teller)
function addToCart(name, price, img) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, img, quantity: 1 });
    }
    renderCart();
}

// 4. Wishlist 
function addToWishlist(name, price, img) {
    if (!wishlist.find(item => item.name === name)) {
        wishlist.push({ name, price, img });
        renderWishlist();
    }
}

// 5. winkelmandje
function renderCart() {
    if (!cartItemsList) return;
    cartItemsList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const div = document.createElement("div");
        div.classList.add("shopping-item");
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}" style="width: 50px;">
            <div class="item-details">
                <span><strong>${item.name}</strong> (x${item.quantity})</span><br>
                <span>€${subtotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <button class="remove" onclick="removeFromCart(${index})">✕</button>
        `;
        cartItemsList.appendChild(div);
    });

    // Totaalprijs toevoegen
    const totalDiv = document.createElement("div");
    totalDiv.innerHTML = `<strong>Totaal: €${total.toFixed(2).replace('.', ',')}</strong>`;
    totalDiv.style.marginTop = "10px";
    cartItemsList.appendChild(totalDiv);
}

// 6. De UI Tekenen (Wishlist)
function renderWishlist() {
    if (!wishlistItemsList) return;
    wishlistItemsList.innerHTML = "";

    wishlist.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("wishlist-item");
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}" style="width: 50px;">
            <div class="item-details">
                <span><strong>${item.name}</strong></span>
            </div>
            <button class="remove" onclick="removeFromWishlist(${index})">✕</button>
        `;
        wishlistItemsList.appendChild(div);
    });
}

// 7. Verwijder functies
window.removeFromCart = (index) => {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart.splice(index, 1);
    }
    renderCart();
};

window.removeFromWishlist = (index) => {
    wishlist.splice(index, 1);
    renderWishlist();
};


