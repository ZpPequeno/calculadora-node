import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { calcular, converterNumero } from './calculadora.js';

const terminal = readline.createInterface({ input: stdin, output: stdout });
const historico = [];
const operacoes = { '1': '+', '2': '-', '3': '*', '4': '/', '5': '**', '6': '%' };
let encerrado = false;
terminal.on('close', () => { encerrado = true; });
terminal.on('SIGINT', () => terminal.close());

async function lerNumero(pergunta) {
  while (!encerrado) {
    const resposta = await terminal.question(pergunta);
    try {
      return converterNumero(resposta);
    } catch (erro) {
      console.log(`\n${erro.message}\n`);
    }
  }
  throw new Error('Entrada encerrada.');
}

async function iniciar() {
  console.log('\n╔══════════════════════════════╗');
  console.log('║       CALCULADORA NODE       ║');
  console.log('╚══════════════════════════════╝');
  console.log('Use vírgula ou ponto nos decimais. Ctrl+C encerra.');

  while (!encerrado) {
    console.log('\n1  Somar            2  Subtrair');
    console.log('3  Multiplicar      4  Dividir');
    console.log('5  Potência         6  Porcentagem');
    console.log('7  Ver histórico    0  Sair\n');
    const escolha = (await terminal.question('Escolha uma opção: ')).trim();

    if (escolha === '0') break;
    if (escolha === '7') {
      console.log('\nHistórico desta sessão:');
      console.log(historico.length ? historico.join('\n') : 'Você ainda não fez nenhuma conta.');
      continue;
    }
    const operacao = operacoes[escolha];
    if (!operacao) {
      console.log('\nOpção inválida. Escolha de 0 a 7.');
      continue;
    }

    try {
      const a = await lerNumero(escolha === '6' ? 'Porcentagem (ex.: 10): ' : 'Primeiro número: ');
      const b = await lerNumero(escolha === '6' ? 'Valor base (ex.: 200): ' : 'Segundo número: ');
      const resultado = calcular(a, operacao, b);
      const conta = escolha === '6' ? `${a}% de ${b}` : `${a} ${operacao === '**' ? '^' : operacao} ${b}`;
      const registro = `${conta} = ${resultado}`;
      console.log(`\nResultado: ${registro}`);
      historico.push(registro);
    } catch (erro) {
      if (!encerrado) console.log(`\n${erro.message}`);
    }
  }
}

try {
  await iniciar();
} catch (erro) {
  if (!encerrado) console.error(`Não foi possível continuar: ${erro.message}`);
} finally {
  terminal.close();
  console.log('\nAté a próxima!');
}
