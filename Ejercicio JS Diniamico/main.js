const texto = document.getElementById("texto");

function cambiarTexto() {
    if (!texto.textContent.includes("JavaScript")) {
        texto.innerHTML  += " <br> Nuevo texto añadido en JavaScript";
        texto.style.backgroundColor = "gold";
    } else {
        texto.textContent = "Este texto fue escrito en HTML";
        texto.style.backgroundColor = "chartreuse";
    }  
}
