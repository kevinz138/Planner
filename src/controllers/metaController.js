var metaModel = require("../models/metaModel");

function gravar(req, res) {
    var idUsuario = req.body.idUsuarioServer;
    var nome = req.body.nomeServer;
    var tipo = req.body.tipoServer;
    var valorTotal = req.body.valorTotalServer;
    var valorInicial = req.body.valorInicialServer;
    var prazoMeses = req.body.prazoMesesServer;

    if (idUsuario == undefined) {
        res.status(400).send("idUsuario está undefined!");
    } else if (nome == undefined || nome == "") {
        res.status(400).send("O nome da meta está vazio!");
    } else if (valorTotal == undefined || valorTotal <= 0) {
        res.status(400).send("O valor total precisa ser maior que zero!");
    } else if (prazoMeses == undefined || prazoMeses <= 0) {
        res.status(400).send("O prazo precisa ser maior que zero!");
    } else {
        if (valorInicial == undefined || valorInicial == "") {
            valorInicial = 0;
        }
        if (tipo == undefined || tipo == "") {
            tipo = "outro";
        }

        metaModel.gravar(idUsuario, nome, tipo, valorTotal, valorInicial, prazoMeses)
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {
                console.log(erro);
                res.status(500).json(erro.sqlMessage);
            });
    }    
}

function listar(req, res) {
    var idUsuario = req.params.idUsuario;

    metaModel.listar(idUsuario)
        .then(function (resultado) {
            res.json(resultado);
        })
        .catch(function (erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

function excluir(req, res) {
    var idMeta = req.params.idMeta;
    var idUsuario = req.params.idUsuario;

    metaModel.excluir(idMeta, idUsuario)
        .then(function (resultado) {
            res.json(resultado);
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