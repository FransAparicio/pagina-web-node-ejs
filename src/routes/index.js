const express = require('express');
const paginaController = require("./../controllers/pagina.controller");
const productoController = require("./../controllers/producto.controller");
const siteController = require("./../controllers/site.controller");

const Route = express.Router();

// aqui van a ir las rutas de navegacion que tendra el proyecto
// Route.get("/");

// Catálogo y detalle de producto
Route.get("/productos", productoController.vistaProductos);
Route.get("/productos/:id", productoController.vistaProducto);

// Páginas informativas y de cuenta
Route.get("/contacto", paginaController.vistaContacto);
Route.get("/login", paginaController.vistaLogin);

// Mapa del sitio con enlaces, rutas y controladores
Route.get("/mapa-del-sitio", siteController.vistaMapaDelSitio);

module.exports = Route;
