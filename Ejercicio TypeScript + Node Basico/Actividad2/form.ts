interface Contacto {
    name: string;
    email: string;
}

const form = document.getElementById("contactForm") as HTMLFormElement;
const message = document.getElementById("message") as HTMLElement;

form.addEventListener("submit", (e) => {
   
    e.preventDefault();

    const contacto: Contacto = {
        name: (document.getElementById("name") as HTMLInputElement).value,
        email: (document.getElementById("email") as HTMLInputElement).value,
    };

    if (contacto.name && contacto.email.includes("@")) {
        
        message.textContent = "Datos válidos ✅";
        
        // enviar al servidor Node
        fetch("http://localhost:3000/guardar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contacto),
        })        
            .then((res) => res.text())
            .then((data) => (message.textContent = data));

    } else {
        message.textContent = "Datos inválidos ❌";
    }
});