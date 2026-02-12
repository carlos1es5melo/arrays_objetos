
function verificar(resultado){
    if (resultado < 18.5){
        return "Abaixo do peso"
    }else if(resultado < 24.9){
        return "Peso normal"
    }else if(resultado < 29.9){
        return "Sobre peso"
    }else{
        return "Acima do peso"
    }
}

function principal(){
    let altura = 1.79
    let peso = 80

    let calcularIMC = (altura, peso) => (peso / (altura * altura));

    let resultado = calcularIMC(altura, peso)

    let verificacao = verificar(resultado)
    
    console.log(`O IMC é de ${resultado} e você está ${verificacao}`)

}

principal()