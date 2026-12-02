
const products = [
    {
        name: "Smart Watch",
        price: 1999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        name: "Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        name: "Shoes",
        price: 2499,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        name: "Backpack",
        price: 999,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
        name: "Camera",
        price: 4999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    },
    {
        name: "Sunglasses",
        price: 799,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400"
    }
];

let cart = [];

function displayProducts(items) {
    const container = document.getElementById("products");
    container.innerHTML = "";

    items.forEach(product => {
        const index = products.indexOf(product);

        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${index})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(index) {
    const item = cart.find(p => p.index === index);

    if (item) {
        item.quantity++;
    } else {
        cart.push({...products[index], index, quantity: 1});
    }

    updateCart();
    alert("Product added to cart!");
}

function updateCart() {
    document.getElementById("count").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    let total = 0;

    document.getElementById("cartItems").innerHTML =
        cart.map((item, i) => {
            total += item.price * item.quantity;

            return `
                <p>
                    ${item.name} - ₹${item.price}
                    <button onclick="changeQty(${i}, -1)">-</button>
                    ${item.quantity}
                    <button onclick="changeQty(${i}, 1)">+</button>
                    <button onclick="removeItem(${i})">Remove</button>
                </p>
            `;
        }).join("");

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

function changeQty(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cartBox").style.display = "block";
}

function closeCart() {
    document.getElementById("cartBox").style.display = "none";
}

function searchProducts() {
    const value = document.getElementById("search")
        .value.toLowerCase();

    displayProducts(products.filter(p =>
        p.name.toLowerCase().includes(value)
    ));
}

function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        displayProducts(products.filter(p =>
            p.category === category
        ));
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully! Thank you for shopping.");
    cart = [];
    updateCart();
    closeCart();
}

displayProducts(products);
