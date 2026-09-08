import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Violeta — Calculadora',description:'Calculadora simples com histórico. Soma, subtração, multiplicação, divisão, potência e porcentagem.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>;}
