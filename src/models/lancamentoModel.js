var database = require("../database/config");

function gravar(idUsuario, idCategoria, valor, descricao, data) {
    var instrucaoSql = `
        INSERT INTO lancamento (fkUsuario, fkCategoria, valor, descricao, dataLancamento)
        VALUES (?, ?, ?, ?, ?);
    `

    return database.executar(instrucaoSql, [idUsuario, idCategoria, valor, descricao, data])
}

module.exports = {
    gravar
};