var aporteModel = require("../models/aporteModel");

function gravar(req, res) {
    var idMeta = req.body.idMetaServer;
    var idUsuario = req.body.idUsuarioServer;
    var valor = req.body.valorServer;

    if (idMeta == undefined || idUsuario == undefined) {
        res.status(400).send("idMeta ou idUsuario está undefined!");
    } else if (valor == undefined || isNaN(valor) || valor == 0) {
        res.status(400).send("O valor não pode ser zero!");
    } else {
        aporteModel.gravar(idMeta, idUsuario, valor)
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {
                console.log(erro);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

module.exports = {
    gravar
};