var idUsuario = sessionStorage.ID_USUARIO;
var listaCategorias = [];
var tipoAtual = "entrada";

function carregarCategorias() {
    fetch("/categorias")
        .then(function(resposta) {
            return resposta.json();
        })
        .then(function(dados) {
            listaCategorias = dados;
            mostrarCategorias();
        });
}

function mostrarCategorias() {
    var opcoes = '<option value="">Selecione</option>';

    for (var i = 0; i < listaCategorias.length; i++) {
        if (listaCategorias[i].tipo == tipoAtual) {
            opcoes += '<option value="' + listaCategorias[i].idCategoria + '">' + listaCategorias[i].nome + '</option>';
        }
    }

    selectCategoria.innerHTML = opcoes;
}

function escolherTipo(tipo) {
    tipoAtual = tipo;
    botaoEntrada.classList.toggle("ativo", tipo == "entrada");
    botaoSaida.classList.toggle("ativo", tipo == "saida");
    mostrarCategorias();
}

botaoEntrada.onclick = function () { escolherTipo("entrada"); }
botaoSaida.onclick = function () { escolherTipo("saida"); }

carregarCategorias();

formLancamento.addEventListener("submit", function(evento) {
    evento.preventDefault();
    gravarLancamento();
})

function gravarLancamento() {
    var valor = inputValor.value;
    var descricao = inputDescricao.value;
    var idCategoria = selectCategoria.value;
    var data = inputData.value;

    if (valor == "" || Number(valor) <= 0 || idCategoria == "" || data == "") {
        mensagemErro.innerHTML = "Preencha valor, categoria e data.";
        mensagemErro.hidden = false;
        return;
    }

    mensagemErro.hidden = true;

    fetch("/lancamentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            idUsuarioServer: idUsuario,
            idCategoriaServer: idCategoria,
            valorServer: valor,
            descricaoServer: descricao,
            dataServer: data
        })
    })
        .then(function(resposta) {
            if (resposta.ok) {
                formLancamento.reset();
                escolherTipo(tipoAtual);
            } else {
                mensagemErro.innerHTML = "Não foi possível salvar.";
                mensagemErro.hidden = false;
            }
        })
        .catch(function (erro) {
            console.log(erro);
        });
}