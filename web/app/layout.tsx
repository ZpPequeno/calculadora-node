import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Violeta — Calculadora e cálculo explicado',description:'Faça contas com potências, raízes e funções matemáticas; envie um exercício e veja a resolução passo a passo.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>;}
