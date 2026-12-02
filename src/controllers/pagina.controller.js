function vistaContacto(req, res){
    return res.render("micontacto");

}

function vistaLogin(req, res){
    return res.render("login");
}

module.exports = {
    vistaContacto,
    vistaLogin
}
