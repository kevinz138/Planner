var database = require("../database/config");

function gravar(idMeta, idUsuario, valor) {
    var instrucaoSql = `
        INSERT INTO aporte (fkMeta, valor, dataAporte)
        SELECT m.idMeta, ?, CURDATE()
        FROM meta m
        WHERE m.idMeta = ? AND m.fkUsuario = ?
        AND m.valorInicial + IFNULL((SELECT SUM(a.valor) FROM aporte a WHERE a.fkMeta = m.idMeta), 0) + ? >= 0;
    `;
    
    return database.executar(instrucaoSql, [valor, idMeta, idUsuario, valor]);
}

module.exports = {
    gravar
};