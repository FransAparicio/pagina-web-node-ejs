const {
  productos,
  getProductoById,
  getProductosRelacionados
} = require("./../data/productos");

// GET /productos
function vistaProductos(req, res) {
  return res.render("productos", {
    title: "Productos | BootService Store",
    description: "Catálogo de computadoras, componentes y periféricos de BootService Store.",
    productos
  });
}

// GET /productos/:id
function vistaProducto(req, res) {
  const producto = getProductoById(req.params.id);

  if (!producto) {
    return res.status(404).render("404", {
      title: "Producto no encontrado | BootService Store",
      description: "El producto que buscas no existe o ya no está disponible.",
      mensaje: "No encontramos ese producto en el catálogo.",
      url: req.originalUrl
    });
  }

  return res.render("producto-detalle", {
    title: `${producto.name} | BootService Store`,
    description: producto.description,
    producto,
    relacionados: getProductosRelacionados(producto)
  });
}

module.exports = {
  vistaProductos,
  vistaProducto
};
