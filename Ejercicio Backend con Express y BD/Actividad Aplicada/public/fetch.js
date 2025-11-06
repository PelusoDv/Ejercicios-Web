// Definimos la funcion para recibir los datos de la api
async function cargarDatos(url) { 

  // Hace una petición a la API (por ejemplo "/api/datos")
  fetch(url)
    .then((res) => res.json()) // Convierte la respuesta a JSON
    .then((data) => {
      
      // Obtenemos la etiqueta ul con el ID "lista-datos" del DOM 
      const ul = document.getElementById("lista-datos");
      
      data.forEach((item) => {
        // Creamos elementos con la etiqueta li para insertar en el ul
        const li = document.createElement("li");
        // Insertamos la informacion de cada item del JSON como texto dentro del li 
        li.textContent = item;
        // Inserta cada elementos con la etiqueta li en la lista ul
        ul.appendChild(li);
      });
    })
    .catch((err) => {
      // Si ocurre algun erro lanzamos un mensaje
      console.error("Error al cargar los datos:", err);
    });
}

// Ejecutamos la funcion automaticamente al cargar el archivo
cargarDatos("/api/datos");