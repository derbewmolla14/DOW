import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {randomUUID} from "node:crypto";
import {initStore,store} from "./store.js";
const app=express(),port=Number(process.env.PORT||5000),cookie="dow_session";
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw Error("Set JWT_SECRET to at least 32 characters in backend/.env");
app.use(cors({origin:process.env.CLIENT_ORIGIN||"http://localhost:3000",credentials:true}));
app.use(express.json({limit:"100kb"}));app.use(cookieParser());
const profile=u=>({id:u.id,name:u.name,email:u.email,role:u.role,status:u.status,mustChangePassword:u.mustChangePassword});
const auth=(req,res,next)=>{try{const t=req.cookies[cookie];if(!t)return res.status(401).json({message:"Authentication required."});const decoded=jwt.verify(t,process.env.JWT_SECRET);req.user=store.findId(decoded.sub);if(!req.user)return res.status(401).json({message:"Session expired."});next()}catch{return res.status(401).json({message:"Session expired."})}};
const admin=(req,res,next)=>req.user.role==="admin"?next():res.status(403).json({message:"Administrator access required."});
const trainings=[
{slug:"biosand-filtration",title:"Biosand Filtration",amharic:"ባዮሳንድ ማጣሪያ",summary:"Household slow-sand filtration, biological treatment and safe operation.",duration:"45 min",steps:["Understand filter layers and biological treatment.","Review construction, flow and pause-period principles.","Discuss maintenance and hygienic safe storage."]},
{slug:"ceramic-filters",title:"Ceramic Filters",amharic:"ሴራሚክ ማጣሪያ",summary:"Porous ceramic point-of-use filtration, cleaning and integrity.",duration:"35 min",steps:["Identify ceramic candle and pot filters.","Explain filtration and product limitations.","Clean carefully and prevent recontamination."]},
{slug:"sodis",title:"SODIS – Solar Disinfection",amharic:"የፀሐይ ብርሃን ማጽጃ",summary:"Solar water disinfection in suitable transparent containers and conditions.",duration:"30 min",steps:["Pre-filter visibly turbid water.","Use suitable clear PET bottles and approved exposure guidance.","Protect treated water from recontamination."]},
{slug:"chlorination",title:"Chlorination",amharic:"የክሎሪን አጠቃቀም",summary:"Controlled disinfection using verified product concentration, dose and contact time.",duration:"40 min",steps:["Check approved product concentration.","Calculate dose from verified instructions and volume.","Observe contact time and verify residual chlorine."]}
];
app.get("/api/health",(q,s)=>s.json({status:"ok",service:"DOW Water Training API"}));
app.post("/api/auth/register",async(q,s)=>{const name=String(q.body.name||"").trim(),email=String(q.body.email||"").trim().toLowerCase();if(name.length<2||!/^\S+@\S+\.\S+$/.test(email))return s.status(400).json({message:"Valid name and email required."});if(store.findEmail(email))return s.status(409).json({message:"Email already registered."});await store.save({id:randomUUID(),name,email,role:"trainee",status:"pending",mustChangePassword:true,passwordHash:null,createdAt:new Date().toISOString()});s.status(201).json({message:"Request received. Administrator approval is required."})});
app.post("/api/auth/login",async(q,s)=>{const u=store.findEmail(String(q.body.email||"").trim().toLowerCase());if(!u||!u.passwordHash||!await bcrypt.compare(String(q.body.password||""),u.passwordHash))return s.status(401).json({message:"Email or password is incorrect."});if(u.status!=="active")return s.status(403).json({message:"Account awaits administrator approval."});s.cookie(cookie,jwt.sign({sub:u.id},process.env.JWT_SECRET,{expiresIn:"8h"}),{httpOnly:true,secure:process.env.COOKIE_SECURE==="true",sameSite:"lax",path:"/",maxAge:28800000});s.json({user:profile(u),mustChangePassword:u.mustChangePassword})});
app.get("/api/auth/me",auth,(q,s)=>s.json({user:profile(q.user)}));
app.post("/api/auth/logout",(q,s)=>{s.clearCookie(cookie,{httpOnly:true,secure:process.env.COOKIE_SECURE==="true",sameSite:"lax",path:"/"});s.json({message:"Signed out."})});
app.post("/api/auth/change-password",auth,async(q,s)=>{const p=String(q.body.newPassword||"");if(p.length<10||!/[A-Za-z]/.test(p)||!/[0-9]/.test(p))return s.status(400).json({message:"Use 10+ characters including letters and numbers."});q.user.passwordHash=await bcrypt.hash(p,12);q.user.mustChangePassword=false;q.user.passwordChangedAt=new Date().toISOString();await store.save(q.user);s.json({message:"Password changed.",user:profile(q.user)})});
app.get("/api/trainings",auth,(q,s)=>q.user.mustChangePassword?s.status(403).json({code:"PASSWORD_CHANGE_REQUIRED",message:"Change your temporary password first."}):s.json({trainings}));
app.get("/api/admin/members",auth,admin,(q,s)=>s.json({members:store.list()}));
app.post("/api/admin/provision-password",auth,admin,async(q,s)=>{const u=store.findId(String(q.body.userId||"")),p=String(q.body.temporaryPassword||"");if(!u||u.role==="admin")return s.status(404).json({message:"Trainee not found."});if(p.length<10)return s.status(400).json({message:"Temporary password must be 10+ characters."});u.passwordHash=await bcrypt.hash(p,12);u.status="active";u.mustChangePassword=true;await store.save(u);s.json({message:"Approved; temporary password assigned.",member:profile(u)})});
app.use((e,q,s,n)=>{console.error(e);s.status(500).json({message:"Server error."})});
await initStore();
for(const [email,name,role,password,must] of [[process.env.ADMIN_EMAIL||"admin@wu.edu.et","Wollo University Demo Administrator","admin",process.env.ADMIN_PASSWORD||"WaterAdmin!2026",false],[process.env.DEMO_EMAIL||"trainee@wu.edu.et","Demo Water Quality Trainee","trainee",process.env.DEMO_PASSWORD||"WaterTrainee!2026",true]])if(!store.findEmail(email.toLowerCase()))await store.save({id:randomUUID(),name,email:email.toLowerCase(),role,status:"active",mustChangePassword:must,passwordHash:await bcrypt.hash(password,12),createdAt:new Date().toISOString()});
app.listen(port,()=>console.log("DOW API listening at http://localhost:"+port));
