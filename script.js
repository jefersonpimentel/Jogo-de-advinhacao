let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let tentativas = 0;
const maxTentativas = 5;

function verificar() {
  const input = document.getElementById("inputNumero");
  const resultado = document.getElementById("resultado");
  tentativas++;

  const valor = Number(input.value);

  if (valor === numeroSecreto) {
    resultado.textContent = `🎯 Acertou em ${tentativas} tentativas!`;
  } else if (valor < numeroSecreto) {
    resultado.textContent = `🔼 Tente um número maior (Tentativa ${tentativas}/${maxTentativas})`;
  } else {
    resultado.textContent = `🔽 Tente um número menor (Tentativa ${tentativas}/${maxTentativas})`;
  }

  if (tentativas >= maxTentativas) {
    resultado.textContent = "❌ Você perdeu! Tente novamente.";
    return;
  }

  if (tentativas === maxTentativas && valor !== numeroSecreto) {
    resultado.textContent = `❌ Você perdeu! O número era ${numeroSecreto}`;
    return;
  }
}

const btnReiniciar = document.getElementById("reiniciar");
btnReiniciar.addEventListener("click", reiniciarJogo);

function reiniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 10) + 1;
  tentativas = 0;

  document.getElementById("inputNumero").value = "";
  document.getElementById("resultado").textContent = "";
}

document.getElementById("inputNumero").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    verificar();
  }
});
