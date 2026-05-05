// pega os elementos da pagina pelo ID
const campoBusca = document.getElementById('campoBusca');
const btnBuscar = document.getElementById('btn');
const resultado = document.getElementById('resultado');
const msgErro = document.getElementById('msgErro');

// função principal: busca o pokemon na API
async function Buscarpokemon() {

    const nome = campoBusca.value.toLowerCase().trim();

    // verifica se o campo está vazio
    if (nome === '') {
        alert('Digite o nome de um Pokémon');
        return;
    }

    try {
        // faz a requisição
        const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);

        if (!resposta.ok) throw new Error('Não encontrado');

        const dados = await resposta.json();

        // preenche os dados
        document.getElementById('pokeNome').textContent = dados.name;
        document.getElementById('pokeID').textContent = dados.id;
        document.getElementById('pokeAltura').textContent = dados.height;
        document.getElementById('pokePeso').textContent = dados.weight;
        document.getElementById('pokeTipo').textContent = dados.types[0].type.name;
        document.getElementById('pokeimg').src = dados.sprites.front_default;

        // mostra resultado
        resultado.classList.remove('escondido');
        msgErro.classList.add('escondido');

    } catch (erro) {
        // mostra erro
        resultado.classList.add('escondido');
        msgErro.classList.remove('escondido');
    }
}

// clique no botão
btnBuscar.addEventListener('click', Buscarpokemon);

// tecla Enter
campoBusca.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') Buscarpokemon();
});