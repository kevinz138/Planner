var database = require("../database/config");

function listar() {
    var instrucaoSql = `
        SELECT idCategoria, nome, tipo FROM categoria ORDER BY nome;
    `;

    return database.executar(instrucaoSql, []);
}

module.exports = {
    listar
};