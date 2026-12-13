import {DashboardShell} from '../../components/dashboard-shell';
import {currentUser} from '../../auth';
import {redirect} from 'next/navigation';
export const dynamic='force-dynamic';
export default async function Layout({children}:{children:React.ReactNode}){const user=await currentUser();if(!user) redirect('/login');if(user.role!=='admin') redirect('/dashboard');return <DashboardShell title="Admin">{children}</DashboardShell>}
