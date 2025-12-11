// Seletores do formulário (entrada)
const formPost = document.querySelector('#form-post');
const titulo = document.querySelector('#titulo');
const conteudo = document.querySelector('#conteudo');
const statusMensagem = document.querySelector('#status-mensagem');

// Seletores de saída (renderização)
const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');
const idRenderizar = document.querySelector('#renderizador-id');

// URL da API
const URL = 'https://jsonplaceholder.typicode.com/posts';

// Evento de submit do formulário
formPost.addEventListener('submit', function (event) {
    // impede o reload da página
    event.preventDefault();

    // mensagem de carregando
    statusMensagem.textContent = 'Enviando post...';

    // Montagem do objeto data (estrutura pedida no enunciado)
    const data = {
        title: titulo.value,
        body: conteudo.value,
        userId: 1
    };

    // Requisição POST usando fetch
    fetch(URL, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
        .then(function (response) {
            // converte a resposta para JSON
            return response.json();
        })
        .then(function (dataRecebida) {
            // Aqui acontece a "mágica": renderizar na tela o que voltou

            // título e conteúdo
            tituloRenderizar.innerHTML = dataRecebida.title;
            conteudoRenderizar.innerHTML = dataRecebida.body;

            // só para mostrar que a API respondeu com um id
            idRenderizar.textContent = 'ID retornado pela API: ' + dataRecebida.id;

            // limpa os campos do formulário
            titulo.value = '';
            conteudo.value = '';

            statusMensagem.textContent = 'Post enviado com sucesso! 🎉';
        })
        .catch(function () {
            statusMensagem.textContent = 'Erro ao enviar o post. Tente novamente mais tarde.';
        });
});

