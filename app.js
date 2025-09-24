let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'jogo do numero secreto');
    exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');
}
exibirMensagemInicial();
function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `voce descobriu o numero secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'o numero secreto é menor');
        }else{
            exibirTextoNaTela('p', 'o numero secreto é maior');
        }
    
        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random( ) * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDenumerosSorteados = [];
    }  
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    }else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = ' ';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}






//                                                            DESAFIO DA AULA 

// function calcularIMC (peso, altura) {
    // let imc = peso / (altura * altura);
    // onsole.log(´ Seu IMC é: ${imc.toFixed(2)}´)
// }
// calcularIMC(56, 1.75);

// function calcularFatorial(numero) {
    // if (numero === 0 || numero === 1 ) {
        // return 1 ;
    //}

    // let fatorial = 1;
    // for (let i = 2; i <= numero; i++) {
        // fatorial *= i;
    // }
    
    // console.log(´ o fatorial de ${numero} é: ${fatorial}´);

// }
// calcularFatorial(5);

// function converterDolarEmReal(valorEmDolar){
    // const cotacaoDolar = 5.52;
    // let valorEmReal = valorEmDolar * cotacaoDolar;
    // Console.log(´Valor em Real: R$${valorEmReal.toFixed(2)}´);
// }
// converterDolarEmReal(100);


// function exibirAreaEPerimetroRetangular(largura, altura) {
    // let area = largura * altura;
    // let perimetro = 2 * (largura + altura);
    // console.log (´ Área do retangulo: ${area}, perimetro do retangulo: ${perimetro}´);
// }
// exibirAreaEPerimetroRetangular(5, 10);

// function exibirAreaEPerimetroCircular(raio){
    // const pi = 3.14;
    // let area = pi * raio * raio;
    // let perimetro = 2 * pi * raio;
    // console.log(´Área do circulo: ${area}, perimetro do circulo: ${perimetro}´);
// }
// exibirAreaEPerimetroCircular(7);

// function ExibirTabuadaNaTela (numero) {
    // for (let i = 1; i <= 10; i++) {
        // let resultado = numero * i;
        // console.log(´ ${numero} x ${i} = ${resultado}´ );
    // }
// }
// ExibirTabuadaNaTela(8);