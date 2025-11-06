const express = require('express');

const app = express();
const port = 3000;

// Primer ruta, en este caso para cuando apenas iniciamos la página
app.get('/', (req, res) => {
  res.send("¡Hola, mundo!");
});

// Asignar el puerto
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});