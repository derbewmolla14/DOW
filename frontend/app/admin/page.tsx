"use client";
import { FormEvent,useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

type Member={id:string;fullName:string;email:string;role:string;status:string;mustChangePassword:boolean};
export default function Admin(){
 const {user,loading}=useAuth(),router=useRouter(),{t}=useLanguage();
 const [members,setMembers]=useState<Member[]>([]),[passwords,setPasswords]=useState<Record<string,string>>({});
 const [edits,setEdits]=useState<Record<string,Partial<Member>&{temporaryPassword?:string}>>({});
 const [message,setMessage]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState("");
 async function load(){const d=await api<{users:Member[]}>("/admin/users");setMembers(d.users);}
 useEffect(()=>{if(loading)return;if(!user)router.replace("/login");else if(user.role!=="admin")router.replace("/trainings");else load().catch((e:any)=>setError(e.message));},[user,loading,router]);
 async function approve(e:FormEvent,id:string){e.preventDefault();setBusy(id);setError("");setMessage("");try{const d=await api<any>(`/admin/users/${id}/approve`,{method:"POST",body:JSON.stringify({temporaryPassword:passwords[id]||undefined})});setMessage("Approved. Temporary password (share privately): "+d.temporaryPassword);setPasswords(x=>({...x,[id]:""}));await load();}catch(e:any){setError(e.message)}finally{setBusy("");}}
 async function save(id:string){setBusy(id);setError("");setMessage("");try{await api(`/admin/users/${id}`,{method:"PUT",body:JSON.stringify(edits[id]||{})});setMessage("User account updated.");setEdits(x=>({...x,[id]:{}}));await load();}catch(e:any){setError(e.message)}finally{setBusy("");}}
 async function remove(id:string){if(!confirm("Delete this account permanently?"))return;setBusy(id);try{await api(`/admin/users/${id}`,{method:"DELETE"});await load();setMessage("User deleted.");}catch(e:any){setError(e.message)}finally{setBusy("");}}
 if(loading||user?.role!=="admin")return <div className="wrap py-24">Checking administrator access…</div>;
 return <div className="wrap py-14"><p className="eyebrow">ADMINISTRATION • CONTROLLED ACCESS</p><h1 className="mt-3 text-4xl font-black">{t("adminTitle")}</h1><p className="mt-3 text-sm text-slate-500">Review requests, approve trainees, provision temporary passwords and manage accounts.</p>
 {message&&<p role="status" className="mt-5 break-words rounded-lg bg-teal-50 p-4 text-sm text-teal-800">{message}</p>}{error&&<p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}
 <div className="mt-8 space-y-5">{members.map(m=>{const edit=edits[m.id]||{};return <article key={m.id} className="card">
 <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-bold text-[#173b50]">{m.fullName}</h2><p className="text-sm text-slate-500">{m.email} · {m.role}</p></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${m.status==="approved"?"bg-teal-50 text-teal-800":m.status==="rejected"?"bg-red-50 text-red-700":"bg-amber-50 text-amber-800"}`}>{m.status}</span></div>
 {m.role!=="admin"&&m.status==="pending"&&<form onSubmit={e=>approve(e,m.id)} className="mt-5 flex flex-wrap items-end gap-3"><label className="min-w-56 flex-1 text-xs font-bold">Temporary password (optional; generated if blank)<input className="field !mt-2" minLength={10} value={passwords[m.id]||""} onChange={e=>setPasswords(x=>({...x,[m.id]:e.target.value}))} placeholder="At least 10 characters"/></label><button disabled={!!busy} className="btn">{busy===m.id?"Working…":"Approve & Set Temp Password"}</button></form>}
 {m.role!=="admin"&&<div className="mt-5 grid gap-3 border-t pt-5 md:grid-cols-2"><label className="text-xs font-bold">Full name<input className="field !mt-2" value={edit.fullName??m.fullName} onChange={e=>setEdits(x=>({...x,[m.id]:{...x[m.id],fullName:e.target.value}}))}/></label><label className="text-xs font-bold">Email<input type="email" className="field !mt-2" value={edit.email??m.email} onChange={e=>setEdits(x=>({...x,[m.id]:{...x[m.id],email:e.target.value}}))}/></label><label className="text-xs font-bold">Status<select className="field !mt-2" value={edit.status??m.status} onChange={e=>setEdits(x=>({...x,[m.id]:{...x[m.id],status:e.target.value}}))}><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></label><label className="text-xs font-bold">Reset temporary password<input className="field !mt-2" minLength={10} value={edit.temporaryPassword||""} onChange={e=>setEdits(x=>({...x,[m.id]:{...x[m.id],temporaryPassword:e.target.value}}))} placeholder="Leave blank to keep current"/></label><div className="flex items-center gap-3 md:col-span-2"><button disabled={!!busy} onClick={()=>save(m.id)} className="btn !py-2">{busy===m.id?"Saving…":"Save account changes"}</button><button disabled={!!busy} onClick={()=>remove(m.id)} className="outline !py-2 text-red-700">Delete user</button><span className="text-xs text-slate-400">{m.mustChangePassword?"Password change required":"Credentials active"}</span></div></div>}
 </article>})}</div></div>;
}
