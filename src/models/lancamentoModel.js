var database = require("../database/config");

function gravar(idUsuario, idCategoria, valor, descricao, data) {
    var instrucaoSql = `
        INSERT INTO lancamento (fkUsuario, fkCategoria, valor, descricao, dataLancamento)
        VALUES (?, ?, ?, ?, ?);
    `

    return database.executar(instrucaoSql, [idUsuario, idCategoria, valor, descricao, data]);
}

function listar(idUsuario) {
    var instrucaoSql = `
        SELECT l.idLancamento,
            DATE_FORMAT(l.dataLancamento, '%Y-%m-%d') AS data,
            l.descricao, l.valor,
            c.idCategoria, c.nome AS categoria, c.tipo
        FROM lancamento l
        JOIN categoria c ON c.idCategoria = l.fkCategoria
        WHERE l.fkUsuario = ?
        ORDER BY l.dataLancamento DESC, l.idLancamento DESC;
    `;

    return database.executar(instrucaoSql, [idUsuario]);
}

function excluir(idLancamento, idUsuario) {
    var instrucaoSql = `
        DELETE FROM lancamento WHERE idLancamento = ? AND fkUsuario = ?;
    `;

    return database.executar(instrucaoSql, [idLancamento, idUsuario]);
}

module.exports = {
    gravar,
    listar,
    excluir
};