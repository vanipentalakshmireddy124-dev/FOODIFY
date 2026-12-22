const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const rating = document.getElementById("rating").value;
    const message = document.getElementById("message").value;

    const feedback = {
        name: name,
        email: email,
        rating: rating,
        message: message,
        date: new Date().toLocaleString()
    };

    let feedbackList =
        JSON.parse(localStorage.getItem("foodifyFeedback")) || [];

    feedbackList.push(feedback);

    localStorage.setItem(
        "foodifyFeedback",
        JSON.stringify(feedbackList)
    );

    alert("Thank you for your feedback!");

    feedbackForm.reset();
});