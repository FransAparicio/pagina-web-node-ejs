function vistaProductos(req, res){
    return res.render("productos");
}

function vistaContacto(req, res){
    return res.render("micontacto");

}

function vistaLogin(req, res){
    return res.render("login");
}

module.exports = {
    vistaProductos,
    vistaContacto,
    vistaLogin
}