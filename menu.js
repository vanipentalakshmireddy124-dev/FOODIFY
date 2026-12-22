
const foods = [
    {
        name: "Cheese Pizza",
        category: "Pizza",
        price: 250,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        name: "Veg Burger",
        category: "Burger",
        price: 120,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        name: "White Sauce Pasta",
        category: "Pasta",
        price: 180,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
        name: "Chocolate Cake",
        category: "Dessert",
        price: 150,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        name: "Margherita Pizza",
        category: "Pizza",
        price: 220,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    },
    {
        name: "Chicken Burger",
        category: "Burger",
        price: 160,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
    }
];

const foodContainer = document.getElementById("foodContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-buttons button");
let selectedCategory = "all";

function displayFood(items) {
    foodContainer.innerHTML = "";

    if (items.length === 0) {
        foodContainer.innerHTML =
            '<p class="no-food">No food items found.</p>';
        return;
    }

    items.forEach((food) => {
        const originalIndex = allFoods.indexOf(food);

        foodContainer.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <h3>${food.name}</h3>
                <p>${food.category}</p>
                <p class="price">₹${food.price}</p>
                <button onclick="addToCart(${originalIndex})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function filterFood(category) {
    selectedCategory = category.toLowerCase();
    filterButtons.forEach((button) => {
        button.classList.toggle(
            "selected",
            button.textContent.trim().toLowerCase().replace(/s$/, "") ===
                selectedCategory.replace(/s$/, "")
        );
    });
    updateFoodDisplay();
}

function addToCart(index) {
    let cart = JSON.parse(localStorage.getItem("foodifyCart")) || [];

    const selectedFood = allFoods[index];
    const existingItem = cart.find(
        item => item.name === selectedFood.name
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...selectedFood,
            quantity: 1
        });
    }

    localStorage.setItem("foodifyCart", JSON.stringify(cart));

    alert(selectedFood.name + " added to cart!");
}

const extraFoods = JSON.parse(
    localStorage.getItem("foodifyExtraFoods")
) || [];

const allFoods = [...foods, ...extraFoods];

function updateFoodDisplay() {
    const searchText = searchInput.value.trim().toLowerCase();
    const filteredFoods = allFoods.filter((food) => {
        const matchesCategory =
            selectedCategory === "all" ||
            food.category.toLowerCase() === selectedCategory.replace(/s$/, "");
        const matchesSearch =
            food.name.toLowerCase().includes(searchText) ||
            food.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayFood(filteredFoods);
}

searchInput.addEventListener("input", updateFoodDisplay);
updateFoodDisplay();
if (localStorage.getItem("foodifyLoggedIn") !== "true") {
    alert("Please login first!");
    window.location.href = "login.html";
}
