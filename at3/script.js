let numeros = [];
let posicoes = "";
let vetorTexto = "";

for (let i = 0; i < 15; i++) {
    numeros[i] = Number(prompt("Digite um número:"));
}

for (let i = 0; i < 15; i++) {
    vetorTexto = vetorTexto + numeros[i] + " ";
}

for (let i = 0; i < 15; i++) {
    if (numeros[i] % 10 == 0) {
        posicoes = posicoes + i + "\n";
    }
}

alert("Vetor completo:\n" + vetorTexto);

if (posicoes != "") {
    alert("Posições dos múltiplos de 10:\n" + posicoes);
} else {
    alert("Não existem números múltiplos de 10 no vetor.");
}
