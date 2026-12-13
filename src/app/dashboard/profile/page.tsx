import {requireUser} from '../../../lib/access';
export default async function Page(){const user=await requireUser();return <section><h1 className="text-3xl font-bold">Profil</h1><dl className="mt-6"><dt>Email</dt><dd>{user.email}</dd><dt className="mt-4">Role</dt><dd>{user.role}</dd></dl></section>}
