
let cart = JSON.parse(localStorage.getItem("foodifyCart")) || [];

function displayCart() {

    const cartItems = document.getElementById("cartItems");
    const totalAmount = document.getElementById("totalAmount");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty!</h2>
                <p>Please add some delicious food.</p>
                <a href="menu.html">Explore Menu</a>
            </div>
        `;

        totalAmount.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div>
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                </div>

                <div class="quantity">
                    <button onclick="changeQuantity(${index}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <h3>₹${itemTotal}</h3>

                <button class="remove-btn"
                    onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    totalAmount.textContent = total;
}

function changeQuantity(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
}

function saveCart() {

    localStorage.setItem("foodifyCart", JSON.stringify(cart));

    displayCart();


}

displayCart();


function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let orders = JSON.parse(
        localStorage.getItem("foodifyOrders")
    ) || [];

    const newOrder = {
        orderId: Date.now(),
        items: JSON.parse(JSON.stringify(cart)),
        total: cart.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0),
        date: new Date().toLocaleString(),
        status: "Order Placed"
    };

    orders.push(newOrder);

    localStorage.setItem(
        "foodifyOrders",
        JSON.stringify(orders)
    );

    localStorage.removeItem("foodifyCart");

    alert("Your Order Placed Successfully!");

    window.location.href = "orders.html";
}


