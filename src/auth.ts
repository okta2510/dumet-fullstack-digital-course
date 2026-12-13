import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import {getDb} from './db';
import {users} from './db/schema';
import {eq} from 'drizzle-orm';
export const {handlers,auth,signIn,signOut}=NextAuth({
 providers:[Google],
 session:{strategy:'jwt'},
 pages:{signIn:'/login'},
 callbacks:{
 async signIn({account,profile}){
 if(account?.provider!=='google'||profile?.email_verified!==true||typeof profile.email!=='string') return false;
 const email=profile.email.toLowerCase();
 const db=getDb();
 await db.insert(users).values({id:crypto.randomUUID(),email,role:'student'}).onConflictDoNothing({target:users.email});
 return true;
 }
 }
});
export async function currentUser(){
 const session=await auth();
 if(!session?.user?.email) return null;
 const [user]=await getDb().select().from(users).where(eq(users.email,session.user.email.toLowerCase())).limit(1);
 return user??null;
}
