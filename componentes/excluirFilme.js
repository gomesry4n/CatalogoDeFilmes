const BotaoExcluir = () => {
    const botao = document.createElement('button');

    botao.classList.add('delete-button');
    botao.innerHTML = 'Deletar';

    botao.addEventListener('click', (evento) => {
        const filme = evento.target.parentElement;
        filme.remove();
    });

    return botao;
};

export default BotaoExcluir;