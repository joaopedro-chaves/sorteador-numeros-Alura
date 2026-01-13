// Anotações
// getElementById("id_do_elemento") -> seleciona um elemento HTML pelo seu ID
// .value -> obtém o valor atual de um campo de entrada (input)
// parseInt() -> converte uma string em um número inteiro
// for (inicialização; condição; incremento) { ... } -> estrutura de repetição
// while (condição) { ... } -> estrutura de repetição que continua enquanto a condição for verdadeira

// a função "sortear" é chamada quando o botão "Sortear" é clicado no HTML [onclick="sortear()]
function sortear() {
    let quantidadeNumeros = parseInt(document.getElementById("quantidadeNumeros").value);
    let numeroInicial = parseInt(document.getElementById("numeroInicial").value);
    let numeroFinal = parseInt(document.getElementById("numeroFinal").value);

    // proteção contra valores inválidos
    if (numeroInicial >= numeroFinal) { // Se o número inicial é maior ou igual ao número final
        alert("Erro: O número inicial deve ser menor que o número final.");
        return; // Sai da função se os valores forem inválidos
    }

    // proteção contra valores inválidos
    if (quantidadeNumeros > (numeroFinal - numeroInicial + 1)) { // Se a quantidade de números solicitada é maior que o intervalo possível
        alert("Erro: A quantidade de números solicitada é maior que o intervalo disponível.");
        return; // Sai da função se os valores forem inválidos
    }

    /* Exibe um alerta com os valores obtidos dos campos de entrada, cada um em uma nova linha e chamando as variaveis
    alert ("Quantidade de números: " + quantidadeNumeros +
           "\nNúmero inicial: " + numeroInicial +
           "\nNúmero final: " + numeroFinal);
    */

    // Chama a função obterValores para gerar os números sorteados
    let valoresSorteados = []; // Array para armazenar os números sorteados
    let valorResultado;
    for (let i = 0; i < quantidadeNumeros; i++) { // Laço para sortear a quantidade de números desejada
        valorResultado = obterValores(numeroInicial, numeroFinal);
        while (valoresSorteados.includes(valorResultado)) { // Garante que o número sorteado não seja repetido
            valorResultado = obterValores(numeroInicial, numeroFinal);
        }
        valoresSorteados.push(valorResultado);
    }
    /* Exibe um alerta com os números sorteados, separados por vírgulas
    alert("Números sorteados: " + valoresSorteados.join(", "));
    */

    // Seleciona o elemento HTML onde o resultado será exibido
    let elementoResultado = document.getElementById("resultado");
    // Atualiza o conteúdo do elemento com os números sorteados
    elementoResultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${valoresSorteados.join(", ")}</label>`
    alterarStyleBotao();
}

// Função para obter valores aleatórios entre min e max
function obterValores(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min; // Gera um número aleatório entre min e max (inclusive)
}

// Função para alterar o estilo do botão Reiniciar
function alterarStyleBotao() {
    let botao = document.getElementById("btn-reiniciar");
    if (botao.classList.contains('container__botao-desabilitado')) { // Se o botão está desabilitado
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao-habilitado'); // Habilita o botão
    } else { // Se não está desabilitado
        botao.classList.add('container__botao-desabilitado'); // Desabilita o botão
        botao.classList.remove('container__botao-habilitado');
    }
}

// Função para reiniciar os campos de entrada e o resultado
function reiniciar() {
    document.getElementById("quantidadeNumeros").value = '';
    document.getElementById("numeroInicial").value = '';
    document.getElementById("numeroFinal").value = '';
    document.getElementById("resultado").innerHTML = `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>`
    alterarStyleBotao();
}