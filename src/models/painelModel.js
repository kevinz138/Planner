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

function resumoMes(idUsuario, mes) {
    var instrucaoSql = `
        SELECT
            IFNULL((SELECT SUM(l.valor)
                    FROM lancamento l
                    INNER JOIN categoria c ON c.idCategoria = l.fkCategoria
                    WHERE l.fkUsuario = ? AND c.tipo = 'entrada'
                    AND (? = '' OR DATE_FORMAT(l.dataLancamento, '%Y-%m') = ?)), 0) AS entrou,
            IFNULL((SELECT SUM(l.valor)
                    FROM lancamento l
                    INNER JOIN categoria c ON c.idCategoria = l.fkCategoria
                    WHERE l.fkUsuario = ? AND c.tipo = 'saida'
                    AND (? = '' OR DATE_FORMAT(l.dataLancamento, '%Y-%m') = ?)), 0) AS saiu,
            IFNULL((SELECT SUM(a.valor)
                    FROM aporte a
                    INNER JOIN meta m ON m.idMeta = a.fkMeta
                    WHERE m.fkUsuario = ?
                    AND (? = '' OR DATE_FORMAT(a.dataAporte, '%Y-%m') = ?)), 0) AS guardado;
    `;
    
    return database.executar(instrucaoSql, [idUsuario, mes, mes, idUsuario, mes, mes, idUsuario, mes, mes]);
}

module.exports = {
    totais,
    resumoMes
};