
// OWNER ACCESS PROTECTION

if (
    localStorage.getItem("foodifyLoggedIn") !== "true" ||
    localStorage.getItem("foodifyRole") !== "owner"
) {
    alert("Access Denied! Owner Login Required!");
    window.location.href = "login.html";
}
function loadAdminDashboard() {

    let orders = JSON.parse(
        localStorage.getItem("foodifyOrders")
    ) || [];

    let feedbacks = JSON.parse(
        localStorage.getItem("foodifyFeedback")
    ) || [];

    let revenue = 0;

    orders.forEach(order => {
        revenue += Number(order.total) || 0;
    });

    document.getElementById("totalOrders").textContent = orders.length;
    document.getElementById("totalFeedback").textContent = feedbacks.length;
    document.getElementById("totalRevenue").textContent = "₹" + revenue;

    const adminOrders = document.getElementById("adminOrders");
    adminOrders.innerHTML = "";

    if (orders.length === 0) {
        adminOrders.innerHTML = "<p>No orders available.</p>";
    }

    orders.forEach(function(order, index) {

        let items = "";

        order.items.forEach(function(item) {
            items += `<p>${item.name} - Quantity: ${item.quantity}</p>`;
        });

        adminOrders.innerHTML += `
            <div class="admin-card">
                <h3>Order #${order.orderId}</h3>

                <p>Date: ${order.date}</p>

                ${items}

                <h3>Total: ₹${order.total}</h3>

                <label>Update Order Status:</label>

                <select onchange="updateOrderStatus(${index}, this.value)">
                    <option value="Order Placed" ${order.status === "Order Placed" ? "selected" : ""}>Order Placed</option>

                    <option value="Preparing" ${order.status === "Preparing" ? "selected" : ""}>Preparing</option>

                    <option value="Out for Delivery" ${order.status === "Out for Delivery" ? "selected" : ""}>Out for Delivery</option>

                    <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>

                    <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                </select>
            </div>
        `;
    });

    const adminFeedback = document.getElementById("adminFeedback");
    adminFeedback.innerHTML = "";

    if (feedbacks.length === 0) {
        adminFeedback.innerHTML = "<p>No feedback available.</p>";
    }

    feedbacks.forEach(function(feedback) {
        adminFeedback.innerHTML += `
            <div class="admin-card">
                <h3>${feedback.name}</h3>
                <p>Email: ${feedback.email}</p>
                <p>Rating: ${feedback.rating}/5</p>
                <p>Message: ${feedback.message}</p>
                <p>Date: ${feedback.date}</p>
            </div>
        `;
    });
}

function updateOrderStatus(index, newStatus) {

    let orders = JSON.parse(
        localStorage.getItem("foodifyOrders")
    ) || [];

    orders[index].status = newStatus;

    localStorage.setItem(
        "foodifyOrders",
        JSON.stringify(orders)
    );

    alert("Order Status Updated Successfully!");

    loadAdminDashboard();
}

loadAdminDashboard();
document.getElementById("ownerWelcome").textContent =
    "Welcome, " + localStorage.getItem("ownerName");
function ownerLogout() {

    localStorage.removeItem("foodifyLoggedIn");
    localStorage.removeItem("foodifyRole");
    localStorage.removeItem("ownerName");

    alert("Owner Logout Successful!");

    window.location.href = "login.html";
}



// MANAGE FOOD MENU

const foodForm = document.getElementById("foodForm");

function displayAdminFoods() {

    const foods = JSON.parse(
        localStorage.getItem("foodifyExtraFoods")
    ) || [];

    const foodList = document.getElementById("adminFoodList");

    foodList.innerHTML = "";

    if (foods.length === 0) {
        foodList.innerHTML = "<p>No extra food items added.</p>";
        return;
    }

    foods.forEach(function(food, index) {

        foodList.innerHTML += `
            <div class="food-admin-card">

                <img src="${food.image}" alt="${food.name}">

                <div>
                    <h3>${food.name}</h3>
                    <p>Price: ₹${food.price}</p>
                    <p>Category: ${food.category}</p>
                </div>

                <button onclick="deleteFood(${index})">
                    Delete
                </button>

            </div>
        `;
    });
}

if (foodForm) {

    foodForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const food = {
            id: Date.now(),
            name: document.getElementById("foodName").value.trim(),
            price: Number(document.getElementById("foodPrice").value),
            category: document.getElementById("foodCategory").value.trim().toLowerCase(),
            image: document.getElementById("foodImage").value.trim()
        };

        let foods = JSON.parse(
            localStorage.getItem("foodifyExtraFoods")
        ) || [];

        foods.push(food);

        localStorage.setItem(
            "foodifyExtraFoods",
            JSON.stringify(foods)
        );

        alert("Food Added Successfully!");

        foodForm.reset();

        displayAdminFoods();
    });
}

function deleteFood(index) {

    let foods = JSON.parse(
        localStorage.getItem("foodifyExtraFoods")
    ) || [];

    foods.splice(index, 1);

    localStorage.setItem(
        "foodifyExtraFoods",
        JSON.stringify(foods)
    );

    alert("Food Deleted Successfully!");

    displayAdminFoods();
}

displayAdminFoods();
