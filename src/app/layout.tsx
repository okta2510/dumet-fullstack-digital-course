import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Yanginibeda Academy',description:'Belajar fullstack dari nol'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="id"><body>{children}</body></html>}
