// CUSTOMER PROFILE

const user = JSON.parse(
    localStorage.getItem("foodifyUser")
);

const role = localStorage.getItem("foodifyRole");

if (
    localStorage.getItem("foodifyLoggedIn") !== "true" ||
    role !== "customer" ||
    !user
) {
    alert("Please login as a customer!");
    window.location.href = "login.html";
} else {

    document.getElementById("profileName").textContent = user.name;

    document.getElementById("profileEmail").textContent = user.email;

    document.getElementById("name").textContent = user.name;

    document.getElementById("email").textContent = user.email;
}


// CUSTOMER LOGOUT

function customerLogout() {

    localStorage.removeItem("foodifyLoggedIn");
    localStorage.removeItem("foodifyRole");

    alert("Logout Successful!");

    window.location.href = "login.html";
}