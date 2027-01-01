import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
export async function middleware(request:NextRequest){
 let response=NextResponse.next({request:{headers:request.headers}});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key)return response;
 const supabase=createServerClient(url,key,{cookies:{getAll:()=>request.cookies.getAll(),setAll:(updates)=>{updates.forEach(({name,value,options})=>response.cookies.set(name,value,options));}}});
 await supabase.auth.getUser();
 return response;
}
export const config={matcher:['/dashboard/:path*','/login','/register']};
