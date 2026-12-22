
const ordersContainer = document.getElementById("ordersContainer");

function displayOrders() {

    const orders = JSON.parse(
        localStorage.getItem("foodifyOrders")
    ) || [];

    ordersContainer.innerHTML = "";

    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="no-orders">
                <h2>No Orders Found!</h2>
                <p>Please order some delicious food.</p>
                <a href="menu.html">Explore Menu</a>
            </div>
        `;
        return;
    }

    orders.reverse().forEach(function(order) {

        let itemsHTML = "";

        order.items.forEach(function(item) {

            itemsHTML += `
                <div class="ordered-food">

                    <img src="${item.image}" alt="${item.name}">

                    <div>
                        <h3>${item.name}</h3>
                        <p>Price: ₹${item.price}</p>
                        <p>Quantity: ${item.quantity}</p>
                        <p>Subtotal: ₹${item.price * item.quantity}</p>
                    </div>

                </div>
            `;
        });

        ordersContainer.innerHTML += `
            <div class="order-card">

                <h2>Order #${order.orderId}</h2>

                <p>Date: ${order.date}</p>

                <h3>Ordered Items</h3>

                ${itemsHTML}

                <h2>Total Amount: ₹${order.total}</h2>

                <p class="order-status">
                    Status: ${order.status}
                </p>

            </div>
        `;
    });
}

displayOrders();
