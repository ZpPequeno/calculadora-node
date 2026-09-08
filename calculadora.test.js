import test from 'node:test';
import assert from 'node:assert/strict';
import { calcular, converterNumero } from './calculadora.js';

test('operações básicas, potência e porcentagem', () => {
  assert.equal(calcular(2, '+', 3), 5);
  assert.equal(calcular(-2, '-', 3), -5);
  assert.equal(calcular(2.5, '*', 4), 10);
  assert.equal(calcular(7, '/', 2), 3.5);
  assert.equal(calcular(2, '**', 3), 8);
  assert.equal(calcular(10, '%', 200), 20);
});
test('rejeita divisão por zero, operação inválida e resultados não finitos', () => {
  assert.throws(() => calcular(1, '/', 0));
  assert.throws(() => calcular(2, '?', 3));
  assert.throws(() => calcular(Infinity, '+', 1));
  assert.throws(() => calcular(1e308, '*', 1e308));
  assert.throws(() => calcular(-1, '**', 0.5));
});
test('converte decimais com vírgula ou ponto e números negativos', () => {
  assert.equal(converterNumero(' -3,5 '), -3.5);
  assert.equal(converterNumero('2.25'), 2.25);
  assert.equal(converterNumero('0'), 0);
});
test('não transforma campos vazios ou texto em números', () => {
  for (const entrada of ['', ' ', 'abc', '12abc', '1,2,3', 'Infinity', '0x10']) {
    assert.throws(() => converterNumero(entrada));
  }
});
