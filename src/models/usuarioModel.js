var database = require("../database/config")

function autenticar(email, senha) {
    var instrucaoSql = `
        SELECT idUsuario, nome, email
        FROM usuario
        WHERE email = ? AND senha = BINARY ?;
    `;

    return database.executar(instrucaoSql, [email, senha]);
}

function cadastrar(nome, email, senha) {
    var instrucaoSql = `INSERT INTO usuario (nome, email, senha, fk_empresa) VALUES (?, ?, ?);`;
    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar
};