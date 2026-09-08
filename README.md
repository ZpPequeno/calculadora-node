# Calculadora Node

Calculadora interativa no terminal, em JavaScript puro e Node.js. Não precisa instalar bibliotecas.

## Executar no VS Code

1. Abra esta pasta no VS Code.
2. Acesse **Terminal > Novo Terminal**.
3. Execute `npm start`.
4. Escolha uma operação e informe os dois números.

Requer Node.js 20 ou superior. Execute `npm test` para rodar os testes.

## Funcionalidades

- Soma, subtração, multiplicação, divisão e potência.
- Porcentagem: informe 10 e 200 para calcular 10% de 200, que resulta em 20.
- Números negativos e decimais com ponto ou vírgula, sem separadores de milhares.
- Histórico das contas durante a sessão.
- Validação de entradas e proteção contra divisão por zero.

## Aprendendo com o código

- `index.js`: menu, leitura pelo terminal, repetição e histórico.
- `calculadora.js`: funções, validação e seleção de operações com switch.
- `calculadora.test.js`: exemplos de testes automatizados.

Os cálculos usam o tipo Number do JavaScript. Algumas contas decimais podem exibir aproximações, como 0.1 + 0.2. O histórico é apagado ao encerrar.
