function mostrarMensagem() {
  alert("A agricultura é essencial para a vida e para o futuro sustentável!");
}

function respostaCorreta() {
  document.getElementById("resultado").innerHTML =
    "✅ Correto! A reciclagem ajuda a preservar o meio ambiente.";
}

function respostaErrada() {
  document.getElementById("resultado").innerHTML =
    "❌ Errado! O desmatamento prejudica a natureza.";
}
