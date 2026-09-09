# Violeta — Calculadora

Calculadora com versão web em preto e roxo e versão de terminal em Node.js.

[Abra a calculadora online](https://calculadora-violeta-zp.robertfc.chatgpt.site) (acesso privado do proprietário no Sites).

## Versão web

Interface responsiva com soma, subtração, multiplicação, divisão, potência, porcentagem e histórico da sessão. Use os botões ou o teclado; Enter calcula, Backspace apaga e Escape limpa. As operações encadeadas são resolvidas em sequência. Para calcular 10% de 200, use `10 → % → 200 → =`.

Requer Node.js 22.13 ou superior:

```sh
cd web
npm install
npm run dev
```

Abra o endereço informado no terminal. `npm run build` gera a versão de produção. O site usa React, TypeScript e Vinext. A interface está em `web/app/page.tsx`, o estilo em `web/app/globals.css` e os cálculos em `web/lib/calculadora.js`.

## Versão de terminal

Na raiz do projeto, com Node.js 20 ou superior:

```sh
npm start
```

Escolha uma operação e informe dois números. Aceita negativos e decimais com ponto ou vírgula, sem separadores de milhares. Não exige bibliotecas externas.

## Testes

Na raiz, execute `npm test`. Os quatro testes cobrem operações, conversão de entradas, divisão por zero e limites numéricos. A versão web também passou pela construção de produção e verificação de tipos.

## Limitações

O histórico dura apenas a sessão (no site, até recarregar ou fechar a página) e mostra até 50 cálculos recentes. Os cálculos usam Number do JavaScript, sujeito a aproximações decimais. A integração opcional de leitura WebMCP não foi verificada em navegador compatível.
