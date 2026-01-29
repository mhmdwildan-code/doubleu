let cart = [];
let total = 0;

// OPEN CLOSE
function openCart() {
    document.getElementById("cart-modal").style.display = "flex";
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

// ADD
function addToCart(name, price) {
    let item = {
        name: name,
        price: price
    };

    cart.push(item);
    renderCart();
}

// RENDER
function renderCart() {
    let box = document.getElementById("cart-items");
    box.innerHTML = "";
    total = 0;

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price;

        box.innerHTML += `
            <div style="display:flex;justify-content:space-between;margin:10px 0;">
                <span>${cart[i].name}</span>
                <span>Rp ${cart[i].price}</span>
            </div>
        `;
    }

    if (cart.length == 0) {
        box.innerHTML = "<p>Cart masih kosong</p>";
    }

    document.getElementById("total-price").innerText = "Total: Rp " + total;
    document.getElementById("cart-count").innerText = cart.length;
}

// CHECKOUT
function checkout() {
    if (cart.length == 0) {
        alert("Cart masih kosong!");
    } else {
        alert("Terima kasih! Total belanja: Rp " + total);
        cart = [];
        renderCart();
        closeCart();
    }
}

// ============================
// HAMBURGER MENU
// ============================
function toggleMenu() {
    let menu = document.getElementById("navMenu");
    menu.classList.toggle("show");
}

// ============================
// STICKY SHADOW EFFECT
// ============================
window.addEventListener("scroll", function () {
    let header = document.getElementById("header");

    if (window.scrollY > 10) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// ============================
// SEARCH PRODUCT
// ============================
function searchProduct() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.getElementsByClassName("product-card");

    for (let i = 0; i < products.length; i++) {
        let title = products[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        if (title.includes(input)) {
            products[i].style.display = "block";
        } else {
            products[i].style.display = "none";
        }
    }
}
