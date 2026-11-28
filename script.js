
// MENÚ PARA CELULARES

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});


// CARRITO DE COMPRAS

let cart = [];

const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");


// ABRIR Y CERRAR CARRITO

openCart.addEventListener("click", () => {
    cartOverlay.classList.add("show");
});

closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("show");
});

cartOverlay.addEventListener("click", (event) => {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("show");
    }
});


// AGREGAR PRODUCTOS

document.querySelectorAll(".add-button").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        button.textContent = "¡Agregado!";
        setTimeout(() => {
            button.textContent = "Agregar +";
        }, 1000);

    });

});


// ACTUALIZAR CARRITO

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let quantityTotal = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Tu carrito está vacío.</p>';
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        quantityTotal += item.quantity;

        const product = document.createElement("div");
        product.className = "cart-item";

        const information = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            "$" + item.price + " MXN x " + item.quantity;

        information.appendChild(name);
        information.appendChild(price);

        const removeButton = document.createElement("button");
        removeButton.className = "remove-button";
        removeButton.textContent = "Eliminar";

        removeButton.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        product.appendChild(information);
        product.appendChild(removeButton);

        cartItems.appendChild(product);

    });

    cartCount.textContent = quantityTotal;

    cartTotal.textContent =
        "$" + total.toLocaleString("es-MX") + " MXN";

}


// FILTRAR PRODUCTOS

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        products.forEach(product => {

            const productCategory = product.dataset.category;

            if (category === "todos" ||
                category === productCategory) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

        checkResults();

    });

});


// BUSCADOR DE PRODUCTOS

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const noResults = document.getElementById("noResults");

function searchProducts() {

    const search = searchInput.value
        .trim()
        .toLowerCase();

    filterButtons.forEach(btn => {
        btn.classList.remove("active");
    });

    products.forEach(product => {

        const name = product.dataset.name.toLowerCase();

        if (name.includes(search)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

    checkResults();

}

searchButton.addEventListener("click", searchProducts);

searchInput.addEventListener("input", searchProducts);


// COMPROBAR SI HAY RESULTADOS

function checkResults() {

    const visibleProducts = [...products].filter(product => {
        return product.style.display !== "none";
    });

    noResults.hidden = visibleProducts.length !== 0;

}


// FINALIZAR COMPRA

document.getElementById("checkoutButton")
    .addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Tu carrito está vacío. Agrega algún producto.");

            return;

        }

        alert(
            "¡Gracias por visitar Luna Boutique! 💗\n\n" +
            "Tu compra tiene un total de " + cartTotal.textContent +
            ".\n\nEsta es una demostración de tienda. " +
            "El pedido no se ha enviado ni cobrado."
        );

    });


// FORMULARIO DE CONTACTO

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("contactName").value;

    alert(
        "¡Gracias, " + name +
        "! Tu mensaje fue recibido en esta demostración."
    );

    contactForm.reset();

});
