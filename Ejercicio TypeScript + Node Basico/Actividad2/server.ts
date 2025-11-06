import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/guardar", (req, res) => {
    const nuevoDato = req.body;
    const data = JSON.parse(fs.readFileSync("datos.json", "utf8"));
    data.push(nuevoDato);
    fs.writeFileSync("datos.json", JSON.stringify(data, null, 2));
    res.send("Dato guardado correctamente ✅");
});

app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));