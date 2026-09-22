const FUNCTIONS=new Set(['sqrt','sin','cos','tan','asin','acos','atan','ln','log','abs','exp']);
const CONSTANTS={pi:Math.PI,e:Math.E};

function tokenize(source){
 const input=source.replace(/\s+/g,'').replace(/×/g,'*').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt');
 const tokens=[];let i=0;
 while(i<input.length){const rest=input.slice(i),ch=input[i];
  const number=rest.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i);
  if(number){tokens.push({type:'number',value:Number(number[0]),raw:number[0]});i+=number[0].length;continue;}
  const word=rest.match(/^[a-z]+/i);
  if(word){const name=word[0].toLowerCase();if(!FUNCTIONS.has(name)&&!(name in CONSTANTS))throw Error(`Não reconheci “${word[0]}”.`);tokens.push({type:FUNCTIONS.has(name)?'function':'constant',value:name});i+=word[0].length;continue;}
  if('+-*/^!()'.includes(ch)){tokens.push({type:'operator',value:ch});i++;continue;}
  throw Error(`Caractere não reconhecido: “${ch}”.`);
 }
 if(!tokens.length)throw Error('Digite uma expressão matemática.');
 const expanded=[];
 for(let i=0;i<tokens.length;i++){const token=tokens[i],previous=expanded.at(-1);if(previous&&previous.type==='function'&&previous.implicit){expanded.push({type:'number',value:1,raw:'1'},{type:'operator',value:')'},{type:'operator',value:'*'});delete previous.implicit;}if(token.type==='function'&&token.value==='sqrt'&&tokens[i+1]?.value!=='('){if(expanded.at(-1)&&(expanded.at(-1).type==='number'||expanded.at(-1).type==='constant'||expanded.at(-1).value===')'||expanded.at(-1).value==='!'))expanded.push({type:'operator',value:'*'});expanded.push({type:'function',value:token.value,implicit:true},{type:'operator',value:'('});continue;}const before=expanded.at(-1);if(before&&(before.type==='number'||before.type==='constant'||before.value===')'||before.value==='!')&&(token.type==='number'||token.type==='constant'||token.type==='function'||token.value==='('))expanded.push({type:'operator',value:'*'});expanded.push(token);}
 return expanded;
}

function parse(tokens){let index=0;const peek=()=>tokens[index],take=()=>tokens[index++];
 const primary=()=>{const token=take();if(!token)throw Error('A expressão terminou antes de completar a conta.');
  if(token.type==='number')return{kind:'number',value:token.value,raw:token.raw};
  if(token.type==='constant')return{kind:'number',value:CONSTANTS[token.value],raw:token.value==='pi'?'π':'e'};
  if(token.value==='+'||token.value==='-')return{kind:'unary',op:token.value,child:expression(25)};
  if(token.value==='('){const node=expression(0);if(take()?.value!==')')throw Error('Falta fechar um parêntese.');return node;}
  if(token.type==='function'){if(take()?.value!=='(')throw Error(`Use parênteses depois de ${token.value}.`);const arg=expression(0);if(take()?.value!==')')throw Error('Falta fechar o parêntese da função.');return{kind:'function',name:token.value,arg};}
  throw Error(`Não esperava “${token.value}” aqui.`);
 };
 const postfix=()=>{let node=primary();while(peek()?.value==='!'){take();node={kind:'factorial',child:node};}return node;};
 const expression=min=>{let left=postfix();const precedence={'+':10,'-':10,'*':20,'/':20,'^':30};while(peek()&&precedence[peek().value]>=min){const op=take().value,p=precedence[op];const right=expression(op==='^'?p:p+1);left={kind:'binary',op,left,right};}return left;};
 const ast=expression(0);if(index<tokens.length)throw Error(`Não esperava “${tokens[index].value}”.`);return ast;
}

const format=value=>{if(!Number.isFinite(value))throw Error('Esta operação não tem um resultado real finito.');return Number(value.toPrecision(12)).toLocaleString('pt-BR',{maximumSignificantDigits:12});};
function render(node){if(node.kind==='number')return node.raw;if(node.kind==='unary')return `${node.op}${render(node.child)}`;if(node.kind==='factorial')return `(${render(node.child)})!`;if(node.kind==='function')return `${node.name}(${render(node.arg)})`;const symbol={'*':'×','/':'÷'}[node.op]||node.op;return `(${render(node.left)} ${symbol} ${render(node.right)})`;}

export function solveExpression(source){
 if(typeof source!=='string'||source.length>300)throw Error('Use uma expressão de até 300 caracteres.');
 const ast=parse(tokenize(source)),steps=[];
 const evaluate=node=>{
  if(node.kind==='number')return node.value;
  if(node.kind==='unary'){const value=evaluate(node.child),result=node.op==='-'?-value:value;steps.push(`${render(node)} = ${format(result)}`);return result;}
  if(node.kind==='binary'){const a=evaluate(node.left),b=evaluate(node.right);let result;if(node.op==='+')result=a+b;else if(node.op==='-')result=a-b;else if(node.op==='*')result=a*b;else if(node.op==='/'){if(b===0)throw Error('Não é possível dividir por zero.');result=a/b;}else result=a**b;steps.push(`${format(a)} ${({'*':'×','/':'÷'}[node.op]||node.op)} ${format(b)} = ${format(result)}`);return result;}
  if(node.kind==='factorial'){const value=evaluate(node.child);if(!Number.isInteger(value)||value<0||value>170)throw Error('Fatorial aceita inteiros de 0 a 170.');let result=1;for(let n=2;n<=value;n++)result*=n;steps.push(`${format(value)}! = ${Array.from({length:value},(_,i)=>i+1).join(' × ')||'1'} = ${format(result)}`);return result;}
  const value=evaluate(node.arg);let result;if(node.name==='sqrt'){if(value<0)throw Error('A raiz quadrada real de um número negativo não existe.');result=Math.sqrt(value);}else if(node.name==='sin')result=Math.sin(value);else if(node.name==='cos')result=Math.cos(value);else if(node.name==='tan')result=Math.tan(value);else if(node.name==='asin')result=Math.asin(value);else if(node.name==='acos')result=Math.acos(value);else if(node.name==='atan')result=Math.atan(value);else if(node.name==='ln'){if(value<=0)throw Error('ln só aceita números positivos.');result=Math.log(value);}else if(node.name==='log'){if(value<=0)throw Error('log só aceita números positivos.');result=Math.log10(value);}else if(node.name==='abs')result=Math.abs(value);else result=Math.exp(value);steps.push(`${node.name}(${format(value)}) = ${format(result)}`);return result;
 };
 const result=evaluate(ast);return{result,formattedResult:format(result),steps:steps.length?steps:[`${render(ast)} = ${format(result)}`],expression:source};
}
