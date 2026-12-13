import {signIn} from '../../auth';
export default function Login(){return <main className="mx-auto max-w-md p-8"><h1 className="text-3xl font-bold">Masuk Academy</h1><form action={async()=>{'use server';await signIn('google',{redirectTo:'/dashboard'});}}><button className="mt-6 rounded-lg bg-blue-700 px-5 py-3 text-white">Masuk dengan Google</button></form></main>}
