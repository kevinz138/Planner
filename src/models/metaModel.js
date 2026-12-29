var database = require("../database/config");

function gravar(idUsuario, nome, tipo, valorTotal, valorInicial, prazoMeses) {
    var instrucaoSql = `
        INSERT INTO meta (fkUsuario, nome, tipo, valorTotal, valorInicial, prazoMeses)
        VALUES (?, ?, ?, ?, ?, ?);
    `
    return database.executar(instrucaoSql, [idUsuario, nome, tipo, valorTotal, valorInicial, prazoMeses]);
}

function listar(idUsuario) {
    var instrucaoSql = `
        SELECT m.idMeta, m.nome, m.tipo, m.valorTotal, m.valorInicial, m.prazoMeses,
                IFNULL(SUM(a.valor), 0) AS aportado
        FROM meta m
        LEFT JOIN aporte a ON a.fkMeta = m.idMeta
        WHERE m.fkUsuario = ?
        GROUP BY m.idMeta
        ORDER BY m.idMeta DESC;
    `;

    return database.executar(instrucaoSql, [idUsuario]);
}

function excluir(idMeta, idUsuario) {
    var apagarAportes = `
        DELETE a FROM aporte a
        INNER JOIN meta m ON m.idMeta = a.fkMeta
        WHERE a.fkMeta = ? AND m.fkUsuario = ?;
    `;
    var apagarMeta = `
        DELETE FROM meta WHERE idMeta = ? AND fkUsuario = ?;
    `;

    return database.executar(apagarAportes, [idMeta, idUsuario])
        .then(function () {
            return database.executar(apagarMeta, [idMeta, idUsuario]);
        });
}

module.exports = {
    gravar,
    listar,
    excluir
};