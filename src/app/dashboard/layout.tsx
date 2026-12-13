import {DashboardShell} from '../../components/dashboard-shell';
import {currentUser,signOut} from '../../auth';
import {redirect} from 'next/navigation';
export const dynamic='force-dynamic';
export default async function Layout({children}:{children:React.ReactNode}){const user=await currentUser();if(!user) redirect('/login');return <DashboardShell title="Student"><form action={async()=>{'use server';await signOut({redirectTo:'/'});}}><button className="underline">Keluar</button></form>{children}</DashboardShell>}
