document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let gender = document.getElementById("gender").value;
    let course = document.getElementById("course").value;
    let address = document.getElementById("address").value.trim();

    let message = document.getElementById("message");

    if (!name || !email || !phone || !gender ||
        !course || !address) {

        message.style.color = "red";
        message.innerHTML = "Please fill all fields!";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.style.color = "red";
        message.innerHTML = "Enter a valid email!";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        message.style.color = "red";
        message.innerHTML = "Enter a valid 10-digit phone number!";
        return;
    }

    message.style.color = "green";

    message.innerHTML =
        "Registration Successful! Welcome " + name;

    console.log({
        name,
        email,
        phone,
        gender,
        course,
        address
    });

    document.getElementById("registrationForm").reset();

});