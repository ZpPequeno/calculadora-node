// Esta função cuida apenas das contas, sem ler ou imprimir no terminal.
export function calcular(a, operacao, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Digite números válidos e finitos.');
  }

  let resultado;
  switch (operacao) {
    case '+': resultado = a + b; break;
    case '-': resultado = a - b; break;
    case '*': resultado = a * b; break;
    case '/':
      if (b === 0) throw new Error('Não é possível dividir por zero.');
      resultado = a / b;
      break;
    case '**': resultado = a ** b; break;
    case '%': resultado = (a * b) / 100; break;
    default: throw new Error('Operação desconhecida.');
  }

  if (!Number.isFinite(resultado)) {
    throw new Error('O resultado não é um número real finito ou ultrapassa o limite numérico.');
  }
  return resultado;
}

export function converterNumero(texto) {
  const normalizado = texto.trim().replace(',', '.');
  // Aceita negativos e decimais; não aceita texto misturado com números.
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalizado)) {
    throw new Error('Digite um número, como 12, -5 ou 3,5. Não use separador de milhares.');
  }
  const numero = Number(normalizado);
  if (!Number.isFinite(numero)) throw new Error('Esse número é grande demais.');
  return numero;
}
