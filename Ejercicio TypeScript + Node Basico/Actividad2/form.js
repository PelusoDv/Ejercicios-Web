
let form = document.getElementById("contactForm");
let message = document.getElementById("message");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let contacto = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
    };

    if (contacto.name && contacto.email.includes("@")) {

        message.textContent = "Datos válidos ✅";

        // enviar al servidor Node
        fetch("http://localhost:3000/guardar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contacto),
        })
            .then(function (res) { return res.text(); })
            .then(function (data) { return (message.textContent = data); });
            
    } else {
        message.textContent = "Datos inválidos ❌";
    }
});
