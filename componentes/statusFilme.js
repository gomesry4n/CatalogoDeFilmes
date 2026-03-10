const BotaoStatus = () => {
    const botao = document.createElement('button');

    botao.classList.add('check-button');
    botao.innerHTML = 'Assistido';

    botao.addEventListener('click', (evento) => {
        const filme = evento.target.parentElement;
        const status = filme.querySelector('.status');

        if (status.innerText === "Não assistido") {
            status.innerText = "Assistido";
            filme.classList.add('concluida');
        } else {
            status.innerText = "Não assistido";
            filme.classList.remove('concluida');
        }
    });

    return botao;
};

export default BotaoStatus;