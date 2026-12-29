var idUsuario = sessionStorage.ID_USUARIO;

function carregarTotais() {
    fetch("/painel/totais/" + idUsuario)
        .then(function(resposta) {
            return resposta.json();
        })
        .then(function(dados) {
            var entrou = Number(dados.entrou);
            var saiu = Number(dados.saiu);

            valorEntrou.innerHTML = dinheiro(entrou);
            valorSaiu.innerHTML = dinheiro(saiu);
            valorSobrou.innerHTML = dinheiro(entrou - saiu);
        })
        .catch(function(erro) {
            console.log(erro);
        });
}

carregarTotais();