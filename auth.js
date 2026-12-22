
// REGISTER FUNCTION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const user = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("foodifyUser", JSON.stringify(user));

        alert("Registration Successful!");

        window.location.href = "login.html";
    });
}


// LOGIN FUNCTION

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const role = document.getElementById("loginRole").value;

        if (role === "") {
            alert("Please select login type!");
            return;
        }

        // OWNER LOGIN

        if (role === "owner") {

            if (
                email === "owner@foodify.com" &&
                password === "Owner@123"
            ) {

                localStorage.setItem("foodifyLoggedIn", "true");
                localStorage.setItem("foodifyRole", "owner");
                localStorage.setItem("ownerName", "Lucky");

                alert("Welcome Lucky! Owner Login Successful!");

                window.location.href = "admin.html";

            } else {
                alert("Invalid Owner Email or Password!");
            }

            return;
        }


        // CUSTOMER LOGIN

        if (role === "customer") {

            const savedUser = localStorage.getItem("foodifyUser");

            if (!savedUser) {
                alert("Please register first!");
                window.location.href = "register.html";
                return;
            }

            const user = JSON.parse(savedUser);

            if (user.email === email && user.password === password) {

                localStorage.setItem("foodifyLoggedIn", "true");
                localStorage.setItem("foodifyRole", "customer");

                alert("Welcome " + user.name + "! Login Successful!");

                window.location.href = "menu.html";

            } else {
                alert("Invalid Customer Email or Password!");
            }
        }

    });
}

// CUSTOMER LOGOUT

function customerLogout() {

    localStorage.removeItem("foodifyLoggedIn");
    localStorage.removeItem("foodifyRole");

    alert("Customer Logout Successful!");

    window.location.href = "login.html";
}
