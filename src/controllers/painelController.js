var painelModel = require("../models/painelModel");

function totais (req, res) {
    var idUsuario = req.params.idUsuario;

    painelModel.totais(idUsuario)
        .then(function(resultado) {
            res.json(resultado[0]);
        })
        .catch(function(erro) {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}

module.exports = { 
    totais 
};