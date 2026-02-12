let temperaturas = [12, 28, 35, 8, 22, 31, 15]

let classificacao = temperaturas.map(t => {
    if (t < 15) return "frio";
    if (t < 30) return "morno";
    return "quente";
})

console.log(classificacao)


console.log(typeof temperaturas);
console.log(Array.isArray(classificacao));

    if (Array.isArray("oi")) {
      console.log("É um array!");
    } else {
      console.log("Não é um array!");
    }
