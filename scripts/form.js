function validateForm() {
    event.preventDefault();

    // regex of a valid email address
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let messageRegex = /^.{25,}$/

    let email = document.getElementById("email");
    let message = document.getElementById("message");

    if (!emailRegex.test(email.value)) {
        alert("Enter valid email address");
    }

    if (!messageRegex.test(message.value)) {
        alert("Message must be at least 25 characters");
    }
}