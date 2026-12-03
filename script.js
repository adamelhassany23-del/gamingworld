
const form = document.getElementById("newsletterForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;

    message.textContent = "¡Gracias por tu interés en GAMEZONE!";
    message.style.color = "#c084fc";

    form.reset();
});
