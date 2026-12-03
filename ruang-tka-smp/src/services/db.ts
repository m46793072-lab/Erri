import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const configured=Boolean(url&&key&&url.startsWith('https://')&&key.startsWith('sb_publishable_'));
export const student=configured?createClient(url,key,{auth:{storageKey:'ruang-smp-student',detectSessionInUrl:false}}):null;
export const teacher=configured?createClient(url,key,{auth:{storageKey:'ruang-smp-teacher',detectSessionInUrl:new URLSearchParams(location.search).has('pemulihan')}}):null;
export async function rpc(client:typeof student,name:string,args:Record<string,unknown>={}):Promise<any>{if(!client)throw Error('Supabase belum dikonfigurasi.');const {data,error}=await client.rpc('smp_'+name,args);if(error)throw Error(error.message);return data;}
export function check<T extends {data:unknown,error:{message:string}|null}>(r:T):T['data']{if(r.error)throw Error(r.error.message);return r.data;}
