var lancamentoModel = require("../models/lancamentoModel");

function gravar(req, res) {
    var idUsuario = req.body.idUsuarioServer;
    var idCategoria = req.body.idCategoriaServer;
    var valor = req.body.valorServer;
    var descricao = req.body.descricaoServer;
    var data = req.body.dataServer;

    if (idUsuario == undefined || idCategoria == undefined || valor == undefined || data == undefined) {
        res.status(400).send("Faltam dados do lançamento.");
        return;
    }

    lancamentoModel.gravar(idUsuario, idCategoria, valor, descricao, data)
        .then(function (resultado) {
            res.status(201).json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

function listar(req, res) {
    var idUsuario = req.params.idUsuario;

    lancamentoModel.listar(idUsuario)
        .then(function (resultado) {
            res.json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

function excluir(req, res) {
    var idLancamento = req.params.idLancamento;
    var idUsuario = req.params.idUsuario;

    lancamentoModel.excluir(idLancamento, idUsuario)
        .then(function (resultado) {
            res.json(resultado)
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

module.exports = {
    gravar,
    listar,
    excluir
};