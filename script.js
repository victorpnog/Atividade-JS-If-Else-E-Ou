// Exercício 1: Aposentadoria
function verificarAposentadoria() {
  let idade = Number(document.getElementById("idade").value);
  let contribuicao = Number(document.getElementById("contribuicao").value);
  let resultado = document.getElementById("resultadoAposentadoria");

  if (isNaN(idade) || isNaN(contribuicao) || idade < 0 || contribuicao < 0) {
    resultado.textContent = "Preencha valores válidos!";
    resultado.style.color = "red";
    return;
  }

  // Verifica se pode se aposentar (idade >= 65 OU contribuição >= 30)
  if (idade >= 65 || contribuicao >= 30) {
    resultado.textContent = "Você pode se aposentar.";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "Você ainda não pode se aposentar.";
    resultado.style.color = "orange";
  }
}

// Exercício 2: Calculadora de IMC
function calcularIMC() {
  let altura = Number(document.getElementById("altura").value);
  let peso = Number(document.getElementById("peso").value);
  let resultado = document.getElementById("resultadoIMC");

  if (isNaN(altura) || isNaN(peso) || altura <= 0 || peso <= 0) {
    resultado.textContent = "Preencha valores válidos!";
    resultado.style.color = "red";
    return;
  }

  let imc = peso / (altura * altura);
  imc = imc.toFixed(1);

  let classificacao = "";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc >= 18.5 && imc <= 24.9) {
    classificacao = "Peso normal";
  } else if (imc >= 25 && imc <= 29.9) {
    classificacao = "Sobrepeso";
  } else if (imc >= 30 && imc <= 34.9) {
    classificacao = "Obesidade grau I";
  } else if (imc >= 35 && imc <= 39.9) {
    classificacao = "Obesidade grau II";
  } else if (imc >= 40) {
    classificacao = "Obesidade grau III (mórbida)";
  }

  resultado.textContent = "IMC: " + imc + " - " + classificacao;
  resultado.style.color = "#333";
}