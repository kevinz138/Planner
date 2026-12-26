var database = require("../database/config");

function totais(idUsuario) {
    var instrucaoSql = `
    SELECT
        IFNULL(SUM(CASE WHEN c.tipo = 'entrada' THEN l.valor END), 0) AS entrou,
        IFNULL(SUM(CASE WHEN c.tipo = 'saida' THEN l.valor END), 0) AS saiu
    FROM lancamento l
    JOIN categoria c ON c.idCategoria = l.fkCategoria
    WHERE l.fkUsuario = ?
        AND MONTH(l.dataLancamento) = MONTH(CURDATE())
        AND YEAR(l.dataLancamento) = YEAR(CURDATE());
    `;

    return database.executar(instrucaoSql, [idUsuario])
}

module.exports = {
    totais
};