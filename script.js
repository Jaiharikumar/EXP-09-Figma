function chooseEvent(eventName) {
    registerAgain();

    document.getElementById("event").value = eventName;

    document.getElementById("register").scrollIntoView();
}

document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let selectedEvent = document.getElementById("event").value;

    document.getElementById("message").textContent =
        "Thank you, " + name +
        "! You have successfully registered for " +
        selectedEvent + ".";

    document.getElementById("registrationForm").hidden = true;
    document.getElementById("success").hidden = false;
});

function registerAgain() {
    document.getElementById("registrationForm").reset();
    document.getElementById("registrationForm").hidden = false;
    document.getElementById("success").hidden = true;
}