// Reexporta a implementação única da raiz do repositório.
// A lógica de cálculo vive em ../../calculadora.js e é usada tanto pelo
// terminal (index.js) quanto pela versão web.
export { calcular, converterNumero } from '../../calculadora.js';
