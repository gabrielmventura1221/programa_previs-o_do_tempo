function pesquisarClima (){
    let cidade = (document.getElementById('cidade').value.trim());
    console.log("cidade:", cidade);

    

    if (!cidade){

        exibirMensagem ('Digite o nome de alguma cidade para realizar a pesquisa!');
        return; 
    }

    verTemperatura(cidade);
}
    
async function verTemperatura (cidade) {
    let resposta = await fetch (`https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1&language=pt`);
    let dados = await resposta.json();
    console.log("dados:", dados);

    if(!dados.results){
    
        exibirMensagem ("Cidade não encontrada, verifique o nome digitado e tente novamente");
        limparCampo();
         return;
    }

    console.log(dados.results[0].latitude);
    console.log(dados.results[0].longitude);

    let latitudeCidade = (dados.results[0].latitude);
    let longitudeCidade = (dados.results[0].longitude);


    
    let buscarTemperaturaCidade = await fetch (`https://api.open-meteo.com/v1/forecast?latitude=${latitudeCidade}&longitude=${longitudeCidade}&current=temperature_2m`);
    let dadosTemperatura = await buscarTemperaturaCidade.json();
    console.log("Os dados da Temperatura são:", dadosTemperatura);

    exibirMensagem(`A temperatura atual de ${cidade} é de ${dadosTemperatura.current.temperature_2m}°.`);
    limparCampo();
}






function exibirMensagem(texto){
    let campo = document.querySelector('#resultado');
    campo.innerHTML = texto;
}

function limparCampo (){
    let cidade = (document.getElementById('cidade'));
    cidade.value = '';


}