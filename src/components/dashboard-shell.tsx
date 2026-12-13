import type {ReactNode} from 'react';
import Link from 'next/link';
export function DashboardShell({title,children}:{title:string;children:ReactNode}){
 return <div className="min-h-screen bg-slate-50"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 p-4"><Link href="/" className="font-bold">Yanginibeda Academy</Link><span className="text-sm">{title}</span></div></header><main className="mx-auto max-w-6xl p-4 md:p-8">{children}</main></div>;
}
