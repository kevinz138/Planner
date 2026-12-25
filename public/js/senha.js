var botoes = document.querySelectorAll('.mostrar-senha');

botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
        var campo = document.getElementById(botao.dataset.alvo);

        if (campo.type === 'password') {
            campo.type = 'text';
            botao.classList.add('visivel');
            botao.setAttribute('aria-label', 'Ocultar senha');
        } else {
            campo.type = 'password';
            botao.classList.remove('visivel');
            botao.setAttribute('aria-label', 'Mostrar senha');
        }
    });
});