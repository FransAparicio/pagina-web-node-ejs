const express = require('express');
const path = require('path');
const Route = require("./routes/index");

const app = express();

const PORT = 3000;

// habilitamos las vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Rutas iniciales
app.get("/", function(req, res){
    return res.render("index", {
        title: "Bienvenido a mi sitio web con NODE y EJS",
        message: "Hola, este es un mensaje de bienvenida."
    });
});

// habilitamos todas la rutas del archivo routes/index.js
app.use("/", Route);

// Levantamos servidor
app.listen(PORT, function(){
    console.log("Servidor corriendo en el puerto " + PORT);
});
