var painelModel = require("../models/painelModel");

function totais(req, res) {
    var idUsuario = req.params.idUsuario;

    painelModel.totais(idUsuario)
        .then(function (resultado) {
            res.json(resultado[0]);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

function resumoMes(req, res) {
    var idUsuario = req.params.idUsuario;
    var mes = req.query.mes || "";

    painelModel.resumoMes(idUsuario, mes)
        .then(function (resultado) {
            res.json(resultado[0]);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

module.exports = {
    totais,
    resumoMes
};