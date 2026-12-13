import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import {DrizzleAdapter} from '@auth/drizzle-adapter';
import {getDb} from './db';
import {users,accounts,sessions} from './db/schema';
import {eq} from 'drizzle-orm';
export const {handlers,auth,signIn,signOut}=NextAuth(()=>{
 const db=getDb();
 return {adapter:DrizzleAdapter(db,{usersTable:users,accountsTable:accounts,sessionsTable:sessions}),providers:[Google],session:{strategy:'database',maxAge:30*24*60*60},pages:{signIn:'/login'},callbacks:{async signIn({account,profile}){return account?.provider==='google'&&profile?.email_verified===true&&typeof profile.email==='string';}}};
});
export async function currentUser(){
 const session=await auth();
 if(!session?.user?.email) return null;
 const [user]=await getDb().select().from(users).where(eq(users.email,session.user.email)).limit(1);
 return user??null;
}
