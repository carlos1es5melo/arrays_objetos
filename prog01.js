let temperaturas = [12, 28, 35, 8, 22, 31, 15];

let classificar = temperaturas.map(t =>{
    if ( t < 15 ) return "frio";
    if ( t < 30 ) return "morno";
    return "Quente"; 
})

console.log(classificacao);