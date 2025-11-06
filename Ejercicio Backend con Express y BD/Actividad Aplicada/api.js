// Importa los módulos Express (para crear el servidor web)
// Path (para manejar rutas de archivos de forma segura).
const express = require("express");
const path = require("path");

// Define el puerto en el que correrá el servidor (http://localhost:3000).
const app = express();
const port = 3000;

// Permite servir archivos estáticos (HTML, CSS, etc.) desde el directorio actual (__dirname).
app.use(express.static(path.join(__dirname, "public")));

// Inicia el servidor y muestra en consola el mensaje de confirmación.
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

// Define una ruta API en /api/datos que responde con un JSON.
app.get("/api/datos", (req, res) => {
  const datos = ["Elemento 1", "Elemento 2", "Elemento 3"];
  res.json(datos);
});

// Cuando alguien visita la raíz /, el servidor responde enviando el archivo index.html.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});