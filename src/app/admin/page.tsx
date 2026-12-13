import {requireAdmin} from '../../lib/access';
export default async function Page(){await requireAdmin();return <section><h1 className="text-3xl font-bold">Dashboard Admin</h1><p className="mt-4">Pengelolaan katalog tersedia pada milestone berikutnya.</p></section>}
