// Função para classificar o IMC (igual à sua)
function verificar(resultado){
    if (resultado < 18.5){
        return "Abaixo do peso";
    } else if(resultado < 24.9){
        return "Peso normal";
    } else if(resultado < 29.9){
        return "Sobre peso";
    } else {
        return "Acima do peso";
    }
}

// Função principal
function principal(){
    // Lista de pessoas como objetos
    let pessoas = [
        { nome: "João", idade: 25, altura: 1.79, peso: 80 },
        { nome: "Maria", idade: 30, altura: 1.65, peso: 60 },
        { nome: "Pedro", idade: 40, altura: 1.70, peso: 90 }
    ];

    // Arrow function para calcular IMC
    let calcularIMC = (altura, peso) => peso / (altura * altura);

    // Criar uma nova lista adicionando IMC e classificação
    let listaComIMC = pessoas.map(pessoa => {
        let resultado = calcularIMC(pessoa.altura, pessoa.peso);
        let verificacao = verificar(resultado);
        return {
            ...pessoa,                 // mantém nome, idade, altura e peso
            imc: resultado.toFixed(2), // adiciona IMC arredondado
            classificacao: verificacao  // adiciona classificação
        };
    });

    console.log(listaComIMC);
}

principal();
