var idUsuario = sessionStorage.ID_USUARIO;
var listaCategorias = [];
var listaLancamentos = [];
var tipoAtual = "entrada";

function carregarCategorias() {
    fetch("/categorias")
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (dados) {
            listaCategorias = dados;
            mostrarCategorias();
            preencherFiltroCategoria();
        })
        .catch(function (erro) {
            console.log(erro);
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

function preencherFiltroCategoria() {
    var opcoes = '<option value="">Todas</option>';

    for (var i = 0; i < listaCategorias.length; i++) {
        opcoes += '<option value="' + listaCategorias[i].idCategoria + '">' + listaCategorias[i].nome + '</option>';
    }

    filtroCategoria.innerHTML = opcoes;
}

function escolherTipo(tipo) {
    tipoAtual = tipo;
    botaoEntrada.classList.toggle("ativo", tipo == "entrada");
    botaoSaida.classList.toggle("ativo", tipo == "saida");
    mostrarCategorias();
}

function dataDeHoje() {
    var agora = new Date();
    var mes = String(agora.getMonth() + 1).padStart(2, "0");
    var dia = String(agora.getDate()).padStart(2, "0");
    inputData.value = agora.getFullYear() + "-" + mes + "-" + dia;
}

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
        .then(function (resposta) {
            if (resposta.ok) {
                formLancamento.reset();
                dataDeHoje();
                escolherTipo(tipoAtual);
                carregarLancamentos();
            } else {
                mensagemErro.innerHTML = "Não foi possível salvar.";
                mensagemErro.hidden = false;
            }
        })
        .catch(function (erro) {
            console.log(erro);
        });
}

function carregarLancamentos() {
    fetch("/lancamentos/" + idUsuario)
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (dados) {
            listaLancamentos = dados;
            mostrarLancamentos();
        })
        .catch(function (erro) {
            console.log(erro);
        });
}

function mostrarLancamentos() {
    var mes = filtroMes.value;
    var tipo = filtroTipo.value;
    var categoria = filtroCategoria.value;

    if (mes != "") {
        subtituloGastos.innerHTML = "Referente a " + nomeDoMes(mes) + " de " + mes.substring(0, 4);
    } else {
        subtituloGastos.innerHTML = "Referente a todos os meses";
    }

    var linhas = "";
    var somaEntrou = 0;
    var somaSaiu = 0;
    var gastos = {};

    for (var i = 0; i < listaLancamentos.length; i++) {
        var item = listaLancamentos[i];
        var valor = Number(item.valor);

        if (mes != "" && item.data.substring(0, 7) != mes) { continue; }
        if (tipo != "" && item.tipo != tipo) { continue; }
        if (categoria != "" && item.idCategoria != categoria) { continue; }

        var classe = "positivo";
        var sinal = "+";

        if (item.tipo == "entrada") {
            somaEntrou += valor;
        } else {
            somaSaiu += valor;
            classe = "negativo";
            sinal = "-";
            gastos[item.categoria] = (gastos[item.categoria] || 0) + valor;
        }

        var partes = item.data.split("-");

        linhas += "<tr>"
            + "<td>" + partes[2] + "/" + partes[1] + "</td>"
            + "<td>" + (item.descricao || "") + "</td>"
            + "<td>" + item.categoria + "</td>"
            + '<td class="direita ' + classe + '">' + sinal + " " + dinheiro(valor) + "</td>"
            + '<td class="direita"><button type="button" class="acao acao-excluir" '
            + 'onclick="excluirLancamento(' + item.idLancamento + ')">Excluir</button></td>'
            + "</tr>";
    }

    tabelaLancamentos.innerHTML = linhas;
    vazioLancamentos.style.display = linhas == "" ? "block" : "none";

    totalEntrou.innerHTML = dinheiro(somaEntrou);
    totalSaiu.innerHTML = dinheiro(somaSaiu);
    totalSobrou.innerHTML = dinheiro(somaEntrou - somaSaiu);

    var barras = "";
    for (var nome in gastos) {
        var parte = gastos[nome] / somaSaiu * 100;

        barras += '<div class="item-barra">'
            + '<div class="linha-texto"><span>' + nome + '</span>'
            + '<span>' + dinheiro(gastos[nome]) + '</span></div>'
            + '<div class="barra-fundo"><div class="barra-gasto" style="width: ' + parte + '%"></div></div>'
            + '</div>';
    }

    gastosPorCategoria.innerHTML = barras;
    vazioGastos.style.display = barras == "" ? "block" : "none";
}

function excluirLancamento(idLancamento) {
    if (!confirm("Excluir este lançamento?")) {
        return;
    }

    fetch("/lancamentos/" + idLancamento + "/" + idUsuario, { method: "DELETE" })
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (resultado) {
            if (resultado.affectedRows > 0) {
                carregarLancamentos();
            } else {
                alert("Não foi possível excluir este lançamento.");
            }
        })
        .catch(function (erro) {
            console.log(erro);
        });
}

botaoEntrada.onclick = function () { escolherTipo("entrada"); };
botaoSaida.onclick = function () { escolherTipo("saida"); };

formLancamento.addEventListener("submit", function (evento) {
    evento.preventDefault();
    gravarLancamento();
});

filtroMes.onchange = mostrarLancamentos;
filtroTipo.onchange = mostrarLancamentos;
filtroCategoria.onchange = mostrarLancamentos;

inputData.min = (new Date().getFullYear() - 1) + "-01-01";
inputData.max = (new Date().getFullYear() + 1) + "-12-31";
dataDeHoje();

filtroMes.value = mesAtual();

carregarCategorias();
carregarLancamentos();