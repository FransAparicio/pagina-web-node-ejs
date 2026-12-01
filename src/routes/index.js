const express = require('express');
const paginaController = require("./../controllers/pagina.controller");

const Route = express.Router();

// aqui van a ir las rutas de navegacion que tendra el proyecto
// Route.get("/");

Route.get("/productos", paginaController.vistaProductos);
Route.get("/contacto", paginaController.vistaContacto);
Route.get("/login", paginaController.vistaLogin);



module.exports = Route;