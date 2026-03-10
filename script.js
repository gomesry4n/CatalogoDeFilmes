import BotaoStatus from "./componentes/statusFilme.js";
import BotaoExcluir from "./componentes/excluirFilme.js";

const criarFilme = (evento) => {
    evento.preventDefault();

    const lista = document.querySelector('[data-list]');
    const inputNome = document.querySelector('[data-nome]');
    const inputGenero = document.querySelector('[data-genero]');

    const nome = inputNome.value;
    const genero = inputGenero.value;

    const filme = document.createElement('li');
    filme.classList.add('task');

    const titulo = document.createElement('p');
    titulo.classList.add('content');
    titulo.innerHTML = `<strong>${nome}</strong> (${genero})`;

    const status = document.createElement('p');
    status.classList.add('status');
    status.innerText = "Não assistido";

    filme.appendChild(titulo);
    filme.appendChild(status);

    filme.appendChild(BotaoStatus());
    filme.appendChild(BotaoExcluir());

    lista.appendChild(filme);

    inputNome.value = "";
    inputGenero.value = "";
};

const botao = document.querySelector('[data-form-button]');
botao.addEventListener('click', criarFilme);
