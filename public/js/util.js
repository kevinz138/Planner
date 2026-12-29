function dinheiro(numero) {
    return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

var nomesMeses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

function nomeDoMes(anoMes) {
    var partes = anoMes.split("-");
    return nomesMeses[Number(partes[1]) - 1];
}

function mesAtual() {
    var hoje = new Date();
    return hoje.getFullYear() + "-" + String(hoje.getMonth() + 1).padStart(2, "0");
}