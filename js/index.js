

function calcularIMC() {
    // Entrada
    let altura = document.getElementById("altura").valueAsNumber;
    let peso = document.getElementById("peso").valueAsNumber;
    let resultado = document.getElementById("resultadoimc");
    let categoria = document.getElementById("resultadocategoria");

    // Processamento

    let imc = peso / (altura * altura);

    

    // Saida

    resultado.textContent = "Seu IMC é de: " + imc.toFixed(2)

    if (imc >= 18.5 && imc <= 24.9 ) {
        categoria.textContent = "Resultado: Normal" 
    } else if (imc >= 25 && imc <= 29.9) {
        categoria.textContent = "Resultado: Sobrepeso" 
    } else if (imc >= 30 && imc <= 39.9) {
        categoria.textContent = "Resultado: Obesidade" 
    } else if (imc >= 40) {
        categoria.textContent = "Resultado: Obesidade Grave" 
    }
}
