//pega os elementos da pagina pelo ID
const campoBusca = document.getElementById('campoBusca')
const btnBuscar = document.getElementById('btnBuscar')
const resultado = document.getElementById('resultado')
const msErro = document.getElementById('msErro')
// função principal : busca o pokemon na API
async function Buscarpokemon() {
    const none= campoBusca.ariaValueMax.tolowercase().trin();}
//verifica se o campo setá vazio
    if (none === ''){
       alerta('digite o nome de um pokemon')  
    return
}
try{
    //faz a requisição para o pokeAPI
    const resposta = await fetch('https//pokeapi.co/api/v2/pokemon/$(none)')

    //o pokemon não existe, lança um erro
    if (iersposta.ok) throw new Erro('não encontrado')

    //converse a resposta para json
    const dados = await resposta.json();
    }