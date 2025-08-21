// Campeonato e times
const championship = "Campeonato Gaúcho";
const teams = ["Grêmio", "Internacional", "Juventude", "Caxias", "Ypiranga"];

function mostrarTimes() {
  exibir(`Times que estão participando do ${championship}:\n- ${teams.join("\n- ")}`);
}

// Mostrar posição do time
function showTeamPosition(posicao) {
  if (posicao >= 1 && posicao <= 5) {
    const nomeTime = teams[posicao - 1];
    return `O time que está em ${posicao}º lugar é o ${nomeTime}.`;
  } else {
    return "Não temos a informação do time que está nessa posição.";
  }
}

function mostrarPosicaoEspecifica() {
  const pos = parseInt(document.getElementById("posicaoTime").value);
  exibir(showTeamPosition(pos));
}

// Exibir múltiplas posições (4 válidas + 1 inválida)
function mostrarVariasPosicoes() {
  const posicoes = [1, 2, 4, 5, 7];
  const resultado = posicoes.map(showTeamPosition).join("\n");
  exibir(resultado);
}

// Loop while de 20 a 30
function mostrar20a30() {
  let num = 20;
  let resultado = "";
  while (num <= 30) {
    resultado += num + " ";
    num++;
  }
  exibir(resultado.trim());
}

// Conversão de cor para hexadecimal
function convertToHex(cor) {
  let hexa;

  switch (cor.toLowerCase()) {
    case "vermelho":
      hexa = "#FF0000";
      break;
    case "verde":
      hexa = "#00FF00";
      break;
    case "azul":
      hexa = "#0000FF";
      break;
    case "amarelo":
      hexa = "#FFFF00";
      break;
    case "roxo":
      hexa = "#800080";
      break;
    default:
      return `Não temos o equivalente hexadecimal para ${cor}.`;
  }

  return `O hexadecimal para a cor ${cor} é ${hexa}.`;
}

function executarHex() {
  const cor = document.getElementById("corHex").value;
  const resultado = convertToHex(cor);
  exibir(resultado);
}

function testarVariasCores() {
  const cores = ["vermelho", "verde", "azul", "amarelo", "roxo", "preto", "branco", "laranja"];
  const resultado = cores.map(convertToHex).join("\n");
  exibir(resultado);
}

// Utilitário
function exibir(msg) {
  document.getElementById("saida").textContent = msg;
}
