const { productos } = require("./../data/productos");

// Metadatos de las rutas del proyecto para la página de mapa del sitio.
const rutas = [
  {
    method: "GET",
    path: "/",
    controller: "src/index.js (función inline)",
    view: "views/index.ejs",
    description: "Página de inicio con hero, categorías y productos destacados."
  },
  {
    method: "GET",
    path: "/productos",
    controller: "producto.controller.js → vistaProductos",
    view: "views/productos.ejs",
    description: "Catálogo completo con búsqueda y filtros por categoría."
  },
  {
    method: "GET",
    path: "/productos/:id",
    controller: "producto.controller.js → vistaProducto",
    view: "views/producto-detalle.ejs",
    description: "Detalle del producto: especificaciones, características y relacionados."
  },
  {
    method: "GET",
    path: "/contacto",
    controller: "pagina.controller.js → vistaContacto",
    view: "views/micontacto.ejs",
    description: "Formulario de contacto, datos de la tienda y mapa."
  },
  {
    method: "GET",
    path: "/login",
    controller: "pagina.controller.js → vistaLogin",
    view: "views/login.ejs",
    description: "Acceso de demostración a la cuenta de usuario."
  },
  {
    method: "GET",
    path: "/mapa-del-sitio",
    controller: "site.controller.js → vistaMapaDelSitio",
    view: "views/mapa-sitio.ejs",
    description: "Esta página: todos los enlaces, controladores y rutas del proyecto."
  }
];

const controladores = [
  {
    file: "src/controllers/producto.controller.js",
    functions: [
      { name: "vistaProductos", ruta: "GET /productos", description: "Renderiza el catálogo completo." },
      { name: "vistaProducto", ruta: "GET /productos/:id", description: "Busca el producto por id y renderiza su detalle; responde 404 si no existe." }
    ]
  },
  {
    file: "src/controllers/pagina.controller.js",
    functions: [
      { name: "vistaContacto", ruta: "GET /contacto", description: "Renderiza la página de contacto." },
      { name: "vistaLogin", ruta: "GET /login", description: "Renderiza el formulario de ingreso." }
    ]
  },
  {
    file: "src/controllers/site.controller.js",
    functions: [
      { name: "vistaMapaDelSitio", ruta: "GET /mapa-del-sitio", description: "Renderiza el mapa de enlaces, rutas y controladores." }
    ]
  }
];

const datos = [
  { file: "src/data/productos.js", description: "Catálogo de 10 productos con especificaciones, stock y relacionados." }
];

const gruposDeEnlaces = [
  {
    title: "Navegación principal",
    links: [
      { label: "Inicio", href: "/", description: "Header y footer" },
      { label: "Productos", href: "/productos", description: "Header y footer" },
      { label: "Contacto", href: "/contacto", description: "Header y footer" },
      { label: "Ingresar", href: "/login", description: "Botón del header y menú móvil" }
    ]
  },
  {
    title: "Acciones y secciones",
    links: [
      { label: "Explorar productos", href: "/productos", description: "Hero de la página de inicio" },
      { label: "Ver catálogo completo", href: "/productos", description: "Sección de categorías" },
      { label: "Solicitar asesoría", href: "/contacto", description: "CTA final del inicio y del catálogo" },
      { label: "Cotizaciones", href: "/contacto?producto=Cotizaci%C3%B3n", description: "Footer" },
      { label: "Garantías y soporte", href: "/contacto", description: "Footer" },
      { label: "Mapa del sitio", href: "/mapa-del-sitio", description: "Footer" }
    ]
  },
  {
    title: "Enlaces externos y de contacto",
    links: [
      { label: "ventas@bootservice.com", href: "mailto:ventas@bootservice.com", description: "Correo de la tienda" },
      { label: "+591 700 00000", href: "https://wa.me/59170000000", description: "WhatsApp" },
      { label: "Ver mapa de Tarija", href: "https://www.openstreetmap.org/?mlat=-21.5355&mlon=-64.7296#map=13/-21.5355/-64.7296", description: "OpenStreetMap" }
    ]
  }
];

// GET /mapa-del-sitio
function vistaMapaDelSitio(req, res) {
  return res.render("mapa-sitio", {
    title: "Mapa del sitio | BootService Store",
    description: "Todos los enlaces, rutas y controladores de BootService Store.",
    rutas,
    controladores,
    datos,
    gruposDeEnlaces,
    productos
  });
}

module.exports = {
  vistaMapaDelSitio
};
