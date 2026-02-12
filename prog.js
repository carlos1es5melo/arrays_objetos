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


function principal(){
    let pessoas = [
        { nome: "João", idade: 25, altura: 1.79, peso: 80 },
        { nome: "Maria", idade: 30, altura: 1.65, peso: 60 },
        { nome: "Pedro", idade: 40, altura: 1.70, peso: 90 }
    ]
    
    let calcularIMC = (altura, peso) => peso / (altura * altura);
    
    let listaComIMC = pessoas.map(pessoa => {
        let resultado = calcularIMC(pessoa.altura, pessoa.peso)
        let verificacao = verificar(resultado)
        return{
            ...pessoa,
            imc: resultado.toFixed(2),
            classificacao: verificacao
        }
    })
    
    console.log(listaComIMC);
}

principal()
