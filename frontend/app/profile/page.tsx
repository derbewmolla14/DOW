"use client";
import { FormEvent,useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
export default function Profile(){
 const {user,loading,refresh}=useAuth(),router=useRouter(),{lang}=useLanguage();
 const [fullName,setName]=useState(user?.fullName||user?.name||""),[email,setEmail]=useState(user?.email||""),[currentPassword,setCurrent]=useState(""),[message,setMessage]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>{if(!loading&&!user)router.replace("/login");},[loading,user,router]);
 useEffect(()=>{if(user){setName(user.fullName||user.name||"");setEmail(user.email||"");}},[user]);
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError("");setMessage("");try{await api("/auth/profile",{method:"PUT",body:JSON.stringify({fullName,email,currentPassword})});await refresh();setMessage("Profile updated successfully. / የመለያ መረጃዎ ተዘምኗል።");setCurrent("");}catch(e:any){setError(e.message)}finally{setBusy(false)}}
 if(loading||!user)return <div className="wrap py-24">Loading profile…</div>;
 return <div className="wrap flex min-h-[620px] items-center justify-center py-14"><form onSubmit={submit} className="card w-full max-w-xl"><p className="eyebrow">ACCOUNT SETTINGS • WOLLO UNIVERSITY</p><h1 className="mt-3 text-3xl font-black">{lang==="am"?"የመለያ ቅንብሮች":"Account settings"}</h1><p className="mt-3 text-sm leading-6 text-slate-500">{lang==="am"?"ኢሜይልዎን ለመቀየር የአሁኑን የይለፍ ቃል ያረጋግጡ።":"Verify your current password before changing your account email."}</p>
 <label className="mt-7 block text-sm font-bold">{lang==="am"?"ሙሉ ስም":"Full name"}<input required minLength={2} className="field" value={fullName} onChange={e=>setName(e.target.value)}/></label>
 <label className="mt-5 block text-sm font-bold">Email<input required type="email" className="field" value={email} onChange={e=>setEmail(e.target.value)}/></label>
 <label className="mt-5 block text-sm font-bold">{lang==="am"?"የአሁኑ የይለፍ ቃል":"Current password"}<input required type="password" autoComplete="current-password" className="field" value={currentPassword} onChange={e=>setCurrent(e.target.value)}/></label>
 {message&&<p role="status" className="mt-4 rounded-lg bg-teal-50 p-3 text-sm text-teal-800">{message}</p>}{error&&<p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
 <button disabled={busy} className="btn mt-7 w-full">{busy?"Saving…":lang==="am"?"መረጃውን አዘምን":"Update profile"}</button>
 <button type="button" onClick={()=>router.push("/change-password")} className="outline mt-3 w-full">{lang==="am"?"የይለፍ ቃል ቀይር":"Change password"}</button></form></div>;
}
