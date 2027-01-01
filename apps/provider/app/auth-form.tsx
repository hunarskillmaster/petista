'use client';
import { useState, type FormEvent } from 'react';
import { createClient } from '@petista/database/client';
export default function AuthForm({register=false}:{register?:boolean}) {
 const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>) {
  e.preventDefault(); setError(''); setLoading(true);
  const form=new FormData(e.currentTarget); const email=String(form.get('email')); const password=String(form.get('password'));
  try {
   const supabase=createClient();
   if(register){
    const {error}=await supabase.auth.signUp({email,password,options:{data:{display_name:String(form.get('name')||'PETISTA provider'),petista_role:'provider'}}});
    if(error) throw error;
    const {data:{session}}=await supabase.auth.getSession();
    if(session) window.location.assign('/dashboard'); else setError('Check your email to verify your account, then log in.');
   }else{
    const {error}=await supabase.auth.signInWithPassword({email,password}); if(error) throw error; window.location.assign('/dashboard');
   }
  }catch(cause){setError(cause instanceof Error?cause.message:'Authentication failed. Please try again.');}finally{setLoading(false);}
 }
 return <form className="form" onSubmit={submit}>{register&&<input name="name" aria-label="Business or display name" placeholder="Business or display name" required />}<input name="email" type="email" aria-label="Email" placeholder="Email" autoComplete="email" required/><input name="password" type="password" aria-label="Password" placeholder="Password" autoComplete={register?'new-password':'current-password'} minLength={8} required/><button className="button" disabled={loading}>{loading?'Please wait…':register?'Create provider account':'Login'}</button>{error&&<p role="alert" className="error">{error}</p>}</form>
}
