"use client";
import { FormEvent,useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
export default function ChangePassword(){
 const {user,loading,refresh}=useAuth(),router=useRouter(),{lang,t}=useLanguage();
 const [currentPassword,setCurrent]=useState(""),[newPassword,setNew]=useState(""),[confirm,setConfirm]=useState(""),[error,setError]=useState(""),[success,setSuccess]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>{if(!loading&&!user)router.replace("/login");},[loading,user,router]);
 async function submit(e:FormEvent){e.preventDefault();setError("");setSuccess("");if(newPassword!==confirm){setError("Passwords do not match. / የይለፍ ቃሎች አይዛመዱም።");return;}setBusy(true);try{await api("/auth/change-password",{method:"POST",body:JSON.stringify({currentPassword,newPassword})});await refresh();setSuccess("Password updated successfully. / የይለፍ ቃልዎ ተዘምኗል።");router.replace(user?.role==="admin"?"/admin":"/trainings");}catch(e:any){setError(e.message)}finally{setBusy(false)}}
 if(loading||!user)return <div className="wrap py-24">Checking account…</div>;
 return <div className="wrap flex min-h-[620px] items-center justify-center py-14"><form onSubmit={submit} className="card w-full max-w-lg"><p className="eyebrow">ACCOUNT SECURITY • REQUIRED</p><h1 className="mt-3 text-3xl font-black">{t("changeTitle")}</h1><p className="mt-3 text-sm leading-6 text-slate-500">{user.mustChangePassword?"Your temporary password must be replaced before accessing training. / ስልጠናውን ከመጠቀምዎ በፊት ጊዜያዊ የይለፍ ቃሉን ይቀይሩ።":"Verify your current password to change it."}</p>
 <label className="mt-7 block text-sm font-bold">{lang==="am"?"የአሁኑ የይለፍ ቃል":"Current password"}<input required type="password" autoComplete="current-password" className="field" value={currentPassword} onChange={e=>setCurrent(e.target.value)}/></label>
 <label className="mt-5 block text-sm font-bold">{t("newPassword")}<input required minLength={10} type="password" autoComplete="new-password" className="field" value={newPassword} onChange={e=>setNew(e.target.value)}/></label>
 <label className="mt-5 block text-sm font-bold">{t("confirm")}<input required minLength={10} type="password" autoComplete="new-password" className="field" value={confirm} onChange={e=>setConfirm(e.target.value)}/></label>
 <p className="mt-2 text-xs text-slate-400">At least 10 characters, including letters and numbers.</p>{error&&<p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}{success&&<p role="status" className="mt-4 text-sm text-teal-800">{success}</p>}
 <button disabled={busy} className="btn mt-7 w-full">{busy?"Saving…":t("save")}</button></form></div>;
}
