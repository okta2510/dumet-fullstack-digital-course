import {currentUser} from '../auth';
import {redirect} from 'next/navigation';
export async function requireUser(){const user=await currentUser();if(!user) redirect('/login');return user;}
export async function requireAdmin(){const user=await requireUser();if(user.role!=='admin') redirect('/dashboard');return user;}
