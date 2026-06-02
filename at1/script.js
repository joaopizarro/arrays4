let idades = [];
let soma = 0;

for(let i = 0; i < 8; i++) {
    idades[i] = Number(prompt("Digite a idade:"));
}

for(let i = 0; i < idades.length; i++) {
    soma = soma + idades[i];
}

let media = soma / idades.length;
alert("Média das idades: " + media);