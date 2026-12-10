# Violeta — Calculadora

Calculadora em JavaScript com duas versões no mesmo repositório
**`calculadora-node`**: o terminal em Node.js (raiz) e a versão web
**Violeta** (pasta `web/`, em preto e roxo). A lógica de cálculo
(`calcular` e `converterNumero`) vive em `calculadora.js` e é usada pelas
duas versões.

> Não há demo pública no momento. O link antigo
> (`calculadora-violeta-zp.robertfc.chatgpt.site`) era um endereço privado
> do OpenAI Sites e retorna erro para terceiros, por isso foi removido.
> Para ver a versão web, rode-a localmente (abaixo).

## Versão web (Violeta)

![Print da versão web Violeta](docs/print-web.png)

Interface responsiva com soma, subtração, multiplicação, divisão, potência,
porcentagem e histórico da sessão. Use os botões ou o teclado; Enter calcula,
Backspace apaga e Escape limpa. As operações encadeadas são resolvidas em
sequência. Para calcular 10% de 200, use `10 → % → 200 → =`.

Requer Node.js 22.13 ou superior. O site usa React, TypeScript e Vinext
(React Server Components) e roda sobre Cloudflare Workers:

```sh
cd web
npm install
npm run dev
```

Abra o endereço informado no terminal. `npm run build` gera a versão de
produção e `npm start` serve o build com o Wrangler. A interface está em
`web/app/page.tsx`, o estilo em `web/app/globals.css` e os cálculos em
`web/lib/calculadora.js` (que reutiliza `calculadora.js` da raiz).

### Cálculo explicado (Violeta)

Abaixo da calculadora há a seção "Cálculo explicado": digite uma expressão
(como `3(2 + 4)^2 ÷ 8 + sqrt(16)`) e veja a resolução passo a passo. Isso é
resolvido **localmente no navegador** (`web/lib/solver.js`) e não precisa de
nada além do site.

O envio de **arquivo/imagem do exercício** é o único recurso que usa IA:
ele envia o arquivo para `POST /api/solve`, que chama a API da OpenAI
(`web/app/api/solve/route.ts`). Esse recurso **só funciona com a variável
`OPENAI_API_KEY` configurada e com créditos na conta da OpenAI**. Sem chave,
o envio responde "A leitura com IA ainda não está configurada"; sem crédito,
responde que a conta está sem crédito disponível. A calculadora e as
expressões digitadas continuam funcionando normalmente sem a chave.

## Versão de terminal

Na raiz do projeto, com Node.js 20 ou superior:

```sh
npm start
```

Escolha uma operação e informe dois números. Aceita negativos e decimais com
ponto ou vírgula, sem separadores de milhares. Não exige bibliotecas externas.

Exemplo de sessão:

```
$ npm start

╔══════════════════════════════╗
║       CALCULADORA NODE       ║
╚══════════════════════════════╝
Use vírgula ou ponto nos decimais. Ctrl+C encerra.

1  Somar            2  Subtrair
3  Multiplicar      4  Dividir
5  Potência         6  Porcentagem
7  Ver histórico    0  Sair

Escolha uma opção: 1
Primeiro número: 2,5
Segundo número: 4

Resultado: 2.5 + 4 = 6.5
```

## Testes

Na raiz, execute `npm test`. Os quatro testes cobrem operações, conversão de
entradas, divisão por zero e limites numéricos. A versão web também passou
pela construção de produção e verificação de tipos.

## Estrutura

```
calculadora.js        lógica de cálculo usada pelo terminal e pela web
calculadora.test.js   testes (node:test)
index.js              interface de terminal
web/                  versão web Violeta (Vinext/React + Cloudflare Workers)
  app/page.tsx        interface web
  app/api/solve/      rota da leitura de exercícios por IA (precisa de chave)
  lib/solver.js       resolução local de expressões digitadas
  lib/calculadora.js  reutiliza a calculadora da raiz
```

## Limitações

O histórico dura apenas a sessão (no site, até recarregar ou fechar a página)
e mostra até 50 cálculos recentes. Os cálculos usam Number do JavaScript,
sujeito a aproximações decimais. A integração opcional de leitura WebMCP não
foi verificada em navegador compatível. A versão web não é um site estático:
ela precisa de um servidor (Vinext/Workers) por causa das rotas de servidor,
então não pode ser publicada no GitHub Pages sem reescrita — por isso não há
demo pública no momento.

## Licença

MIT — veja o arquivo `LICENSE`.
