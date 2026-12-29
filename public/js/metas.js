var idUsuario = sessionStorage.ID_USUARIO;
var mesDaPagina = mesAtual();

function abrirFormulario() {
    cartaoNovaMeta.style.display = "block";
}

function fecharFormulario() {
    cartaoNovaMeta.style.display = "none";
    formMeta.reset();
    mensagemErro.innerHTML = ``;
    mensagemErro.hidden = true;
}

function limparTexto(texto) {
    return String(texto).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function nomeDoTipo(tipo) {
    var nomes = {
        viagem: "Viagem",
        casaPropria: "Casa própria",
        estudos: "Estudos",
        reserva: "Reserva",
        outro: "Outro"
    };

    return nomes[tipo] || "Outro";
}

function carregarResumo() {
    fetch("/painel/resumo/" + idUsuario + "?mes=" + mesDaPagina)
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (resumo) {
            var guardadoMes = Number(resumo.guardado);
            var sobrou = Number(resumo.entrou) - Number(resumo.saiu) - guardadoMes;

            valorSobrouMes.innerHTML = dinheiro(sobrou);
            valorSobrouMes.style.color = sobrou < 0 ? "#F85149" : "";
            valorGuardadoMes.innerHTML = dinheiro(guardadoMes);
        })
        .catch(function (erro) {
            console.log(erro);
        });
}

function carregarMetas() {
    carregarResumo();
    fetch("/metas/" + idUsuario)
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (metas) {
            mostrarMetas(metas);
        })
        .catch(function (erro) {
            console.log(erro);
        });
}

function mostrarMetas(metas) {
    var cartoes = ``;

    for (var i = 0; i < metas.length; i++) {
        var meta = metas[i];

        var valorTotal = Number(meta.valorTotal);
        var guardado = Number(meta.valorInicial) + Number(meta.aportado);
        var falta = valorTotal - guardado;
        var percentual = guardado / valorTotal * 100;

        if (falta < 0) {
            falta = 0;
        }
        if (percentual > 100) {
            percentual = 100;
        }

        var rodape = "Meta concluída";
        var sugestao = "";

        if (falta > 0) {
            rodape = "Falta " + dinheiro(falta) + " · Prazo: " + meta.prazoMeses + " meses";
            sugestao = "Guarde " + dinheiro(falta / meta.prazoMeses) + " por mês";
        }

        cartoes += `
            <article class="cartao cartao-meta">
                <span class="meta-tipo">${nomeDoTipo(meta.tipo)}</span>
                <h3>${limparTexto(meta.nome)}</h3>
                <p class="meta-valores"><strong>${dinheiro(guardado)}</strong> de ${dinheiro(valorTotal)}</p>
                <div class="meta-barra">
                    <div class="meta-barra-cheia" style="width: ${percentual}%"></div>
                </div>
                <p class="meta-detalhe">${Math.round(percentual)}% · ${rodape}</p>
                <p class="meta-sugestao">${sugestao}</p>
                <div class="meta-acoes">
                    <button class="botao" type="button" onclick="guardarNaMeta(${meta.idMeta})">Guardar dinheiro</button>
                    <button class="botao-retirar" type="button" onclick="retirarDaMeta(${meta.idMeta})">Retirar</button>
                    <button class="botao-excluir" type="button" onclick="excluirMeta(${meta.idMeta})">Excluir</button>
                </div>
            </article>
        `;
    }

    listaMetas.innerHTML = cartoes;
    vazioMetas.style.display = metas.length == 0 ? "block" : "none";
}

function pedirValor(pergunta) {
    var texto = prompt(pergunta);

    if (texto == null) {
        return null;
    }

    var valor = Number(texto.replace(",", "."));

    if (isNaN(valor) || valor <= 0) {
        alert("Digite um valor maior que zero.");
        return null;
    }

    return valor;
}

function enviarAporte(idMeta, valor) {
    fetch("/aportes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            idMetaServer: idMeta,
            idUsuarioServer: idUsuario,
            valorServer: valor
        })
    }).then(function (resposta) {
        return resposta.json();
    }).then(function (resultado) {
        if (resultado.affectedRows > 0) {
            carregarMetas();
        } else {
            alert("Não foi possível concluir. Se for uma retirada, o valor não pode passar do que está guardado.");
        }
    }).catch(function (erro) {
        console.log(erro);
        alert("Não foi possível concluir a operação.");
    });
}

function guardarNaMeta(idMeta) {
    var valor = pedirValor("Quanto você quer guardar nesta meta? (R$)");

    if (valor == null) {
        return;
    }

    enviarAporte(idMeta, valor);
}

function retirarDaMeta(idMeta) {
    var valor = pedirValor("Quanto você quer retirar desta meta? (R$)");

    if (valor == null) {
        return;
    }

    enviarAporte(idMeta, -valor);
}

function gravarMeta() {
    var nome = inputNomeMeta.value;
    var tipo = selectTipoMeta.value;
    var valorTotal = Number(inputValorTotal.value);
    var jaTenho = Number(inputJaTenho.value);
    var prazo = Number(inputPrazo.value);

    if (nome == "" || valorTotal <= 0 || prazo <= 0) {
        mensagemErro.innerHTML = "Preencha o nome, o valor total e o prazo.";
        mensagemErro.hidden = false;
        return;
    }

    fetch("/metas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            idUsuarioServer: idUsuario,
            nomeServer: nome,
            tipoServer: tipo,
            valorTotalServer: valorTotal,
            valorInicialServer: jaTenho,
            prazoMesesServer: prazo
        })
    }).then(function (resposta) {
        if (resposta.ok) {
            fecharFormulario();
            carregarMetas();
        } else {
            mensagemErro.innerHTML = "Não foi possível salvar a meta.";
            mensagemErro.hidden = false;
        }
    }).catch(function (erro) {
        console.log(erro);
        mensagemErro.innerHTML = "Erro de conexão com o servidor.";
        mensagemErro.hidden = false;
    });
}

function excluirMeta(idMeta) {
    if (!confirm("Excluir esta meta? O que foi guardado nela também será apagado.")) {
        return;
    }

    fetch("/metas/" + idMeta + "/" + idUsuario, { method: "DELETE" })
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (resultado) {
            if (resultado.affectedRows > 0) {
                carregarMetas();
            } else {
                alert("Não foi possível excluir a meta.");
            }
        })
        .catch(function (erro) {
            console.log(erro);
        });
}

botaoNovaMeta.onclick = abrirFormulario;

linkFecharMeta.onclick = function (evento) {
    evento.preventDefault();
    fecharFormulario();
}

formMeta.onsubmit = function (evento) {
    evento.preventDefault();
    gravarMeta();
}

tituloSobrouMes.innerHTML = "Sobrou em " + nomeDoMes(mesDaPagina);
tituloGuardadoMes.innerHTML = "Guardado em " + nomeDoMes(mesDaPagina);

fecharFormulario();
carregarMetas();