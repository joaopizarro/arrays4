let idades = [];
let posicoes = "";

for(let i = 0; i < 7; i++) {
    idades[i] = Number(prompt("Digite uma idade:"));
}

for(let i = 0; i < idades.length; i++) {

    if(idades[i] > 25) {
        posicoes = posicoes + i + "\n";
    }
}

alert("As pessoas acima de 25 anos estão nas posições:\n" +posicoes);