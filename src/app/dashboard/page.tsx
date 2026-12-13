import {requireUser} from '../../lib/access';
import Link from 'next/link';
export default async function Page(){const user=await requireUser();return <section><h1 className="text-3xl font-bold">Dashboard Student</h1><p className="mt-4">Selamat datang, {user.email}</p><Link className="underline" href="/dashboard/profile">Profil</Link>{user.role==='admin'&&<Link className="ml-4 underline" href="/admin">Admin</Link>}<p className="mt-4">Kelas Anda akan tersedia setelah pembelian.</p></section>}
