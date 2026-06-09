"use client";
import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
// DESIGN TOKENS — ARCHISOLUCIONES
// ═══════════════════════════════════════════════════════════════
const T = {
  dark: "#0E2341",
  blue: "#1B4D8C",
  orange: "#F47A20",
  gray: "#6B7280",
  white: "#FFFFFF",
  bgLight: "#F8FAFC",
  bgDark: "#0A1628",
  cardLight: "#FFFFFF",
  cardDark: "#111D30",
  borderLight: "#E5E9F0",
  borderDark: "#1E3050",
  textLight: "#0E2341",
  textDark: "#E8EDF5",
  subLight: "#6B7280",
  subDark: "#8FA0B8",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
};

// ═══════════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════════
const PROFESSIONALS = [
  { id:1, name:"Carlos Martínez", specialty:"Electricidad", rating:4.9, reviews:138, experience:"3 años", city:"Monterrey, NL", price:"$450", avatar:"CM", badge:"Verificado", services:127, img:"⚡" },
  { id:2, name:"Ana López",       specialty:"Plomería",    rating:4.8, reviews:92,  experience:"5 años", city:"CDMX",          price:"$380", avatar:"AL", badge:"Top",       services:203, img:"🔧" },
  { id:3, name:"Roberto Sánchez", specialty:"Carpintería", rating:4.7, reviews:61,  experience:"8 años", city:"Guadalajara",   price:"$400", avatar:"RS", badge:"Verificado", services:89,  img:"🪚" },
  { id:4, name:"María González",  specialty:"Pintura",     rating:4.9, reviews:115, experience:"4 años", city:"Querétaro",     price:"$350", avatar:"MG", badge:"Top",       services:156, img:"🎨" },
  { id:5, name:"José Hernández",  specialty:"Limpieza",    rating:4.6, reviews:74,  experience:"2 años", city:"Mérida",        price:"$300", avatar:"JH", badge:"Nuevo",     services:45,  img:"🧹" },
  { id:6, name:"Laura Torres",    specialty:"Jardinería",  rating:4.8, reviews:83,  experience:"6 años", city:"Monterrey, NL", price:"$320", avatar:"LT", badge:"Verificado", services:98,  img:"🌿" },
];

const CATEGORIES = [
  { id:1, name:"Electricidad",    icon:"⚡", count:245, color:"#F59E0B" },
  { id:2, name:"Plomería",        icon:"🔧", count:189, color:"#3B82F6" },
  { id:3, name:"Carpintería",     icon:"🪚", count:134, color:"#92400E" },
  { id:4, name:"Pintura",         icon:"🎨", count:167, color:"#EC4899" },
  { id:5, name:"Limpieza",        icon:"🧹", count:312, color:"#10B981" },
  { id:6, name:"Jardinería",      icon:"🌿", count:98,  color:"#22C55E" },
  { id:7, name:"Aire Acond.",     icon:"❄️", count:76,  color:"#06B6D4" },
  { id:8, name:"Mantenimiento",   icon:"🔨", count:223, color:"#6366F1" },
  { id:9, name:"Remodelación",    icon:"🏗️", count:55,  color:"#F97316" },
  { id:10,name:"Más servicios",   icon:"•••",count:400, color:"#8B5CF6" },
];

const SERVICES_CLIENT = [
  { id:"#ARS-5487", type:"Instalación eléctrica", pro:"Carlos Martínez", status:"En progreso", date:"15/05/2024", price:"$850", color:"#3B82F6" },
  { id:"#ARS-5486", type:"Reparación de fuga",    pro:"Ana López",       status:"Asignado",    date:"15/05/2024", price:"$600", color:"#F59E0B" },
  { id:"#ARS-5485", type:"Pintura interior",       pro:"María González",  status:"Completado",  date:"14/05/2024", price:"$1,200", color:"#22C55E" },
  { id:"#ARS-5484", type:"Mantenimiento AC",       pro:"José Hernández",  status:"Completado",  date:"13/05/2024", price:"$750", color:"#22C55E" },
  { id:"#ARS-5483", type:"Carpintería",            pro:"Roberto Sánchez", status:"Pendiente",   date:"13/05/2024", price:"$900", color:"#6B7280" },
];

const NOTIFICATIONS_DATA = [
  { id:1, title:"Profesional en camino", msg:"Carlos Martínez llegará en 15 min.", time:"Hace 2 min", type:"info", read:false },
  { id:2, title:"Servicio completado",   msg:"Tu instalación eléctrica fue finalizada.", time:"Hace 1 hora", type:"success", read:false },
  { id:3, title:"Promoción especial",    msg:"20% OFF en servicios de limpieza.", time:"Hace 3 horas", type:"promo", read:true },
  { id:4, title:"Nuevo mensaje",         msg:"Carlos Martínez: 'Llego en 10 min.'", time:"Hace 5 horas", type:"msg", read:true },
  { id:5, title:"Califica tu servicio",  msg:"¿Cómo te fue con Roberto Sánchez?", time:"Ayer", type:"rating", read:true },
];

const MESSAGES_DATA = [
  { id:1, name:"Carlos Martínez", last:"Llego en 10 minutos.", time:"10:32", unread:2, avatar:"CM", specialty:"Electricista" },
  { id:2, name:"Ana López",       last:"¿Está disponible mañana?", time:"09:15", unread:0, avatar:"AL", specialty:"Plomera" },
  { id:3, name:"Soporte",         last:"¿En qué podemos ayudarte?", time:"Ayer",  unread:1, avatar:"AS", specialty:"Soporte" },
];

const CHAT_MESSAGES = [
  { id:1, from:"pro", text:"Buenos días, soy Carlos. ¿Ya llegó al domicilio?", time:"10:20" },
  { id:2, from:"me",  text:"Sí, acá estoy esperando.", time:"10:21" },
  { id:3, from:"pro", text:"Perfecto, llego en 10 minutos. Voy saliendo ya.", time:"10:22" },
  { id:4, from:"me",  text:"Excelente, te espero.", time:"10:23" },
  { id:5, from:"pro", text:"Llego en 10 minutos.", time:"10:32" },
];

const ADMIN_SERVICES = [
  { id:"#ARS-5487", type:"Instalación eléctrica", client:"Juan Pérez",    pro:"Carlos Martínez", status:"En progreso", date:"15/05/2024", price:"$850" },
  { id:"#ARS-5486", type:"Reparación de fuga",    client:"María González",pro:"Ana López",       status:"Asignado",    date:"15/05/2024", price:"$600" },
  { id:"#ARS-5485", type:"Pintura interior",       client:"Roberto Santos",pro:"María González",  status:"Completado",  date:"14/05/2024", price:"$1,200" },
  { id:"#ARS-5484", type:"Mantenimiento AC",       client:"Laura García",  pro:"Miguel Torres",   status:"En progreso", date:"14/05/2024", price:"$750" },
  { id:"#ARS-5483", type:"Carpintería",            client:"Pedro Ramírez", pro:"Carlos Martínez", status:"Pendiente",   date:"13/05/2024", price:"$900" },
  { id:"#ARS-5482", type:"Limpieza profunda",      client:"Ana López",     pro:"José López",      status:"Completado",  date:"13/05/2024", price:"$480" },
];

// ═══════════════════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════════════════
const statusColor = (s) => ({
  "En progreso":"#3B82F6","Asignado":"#F59E0B","Completado":"#22C55E",
  "Pendiente":"#6B7280","En camino":"#8B5CF6","Cancelado":"#EF4444"
}[s]||"#6B7280");

const Stars = ({ n }) => "★".repeat(Math.floor(n)) + (n%1>=0.5?"½":"") + "☆".repeat(5-Math.ceil(n));

// ═══════════════════════════════════════════════════════════════
// LOGO SVG
// ═══════════════════════════════════════════════════════════════
const Logo = ({ size=32, dark=false }) => (
  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon points="50,8 90,85 10,85" fill={dark?"#E8EDF5":T.dark} />
      <polygon points="50,8 80,60 90,85 70,85 50,45" fill={T.orange} opacity="0.95"/>
      <rect x="42" y="48" width="16" height="16" rx="2" fill={dark?"#E8EDF5":T.dark}/>
      <path d="M25,80 Q50,55 75,80" stroke={T.orange} strokeWidth="5" fill="none" strokeLinecap="round"/>
    </svg>
    <span style={{ fontFamily:"Inter,sans-serif", fontWeight:800, fontSize:size*0.55, letterSpacing:-0.5 }}>
      <span style={{ color: dark ? "#E8EDF5" : T.dark }}>ARCHI</span>
      <span style={{ color:T.orange }}>SOLUCIONES</span>
    </span>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function ArchiSoluciones() {
  const [mode, setMode] = useState("landing"); // landing | client | pro | admin
  const [dark, setDark] = useState(false);
  const [view, setView] = useState("home"); // sub-views
  const [tab, setTab] = useState("home");
  const [adminTab, setAdminTab] = useState("dashboard");
  const [proTab, setProTab] = useState("dashboard");
  const [flowStep, setFlowStep] = useState(0); // service request flow
  const [selectedCat, setSelectedCat] = useState(null);
  const [selectedPro, setSelectedPro] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const [chatMsg, setChatMsg] = useState("");
  const [msgs, setMsgs] = useState(CHAT_MESSAGES);
  const [activeChat, setActiveChat] = useState(null);
  const [showNotifBadge, setShowNotifBadge] = useState(true);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [toggleOpen, setToggleOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [skeleton, setSkeleton] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  const bg = dark ? T.bgDark : T.bgLight;
  const card = dark ? T.cardDark : T.cardLight;
  const border = dark ? T.borderDark : T.borderLight;
  const text = dark ? T.textDark : T.textLight;
  const sub = dark ? T.subDark : T.subLight;

  const toast = (msg, type="success") => {
    setToastMsg({ msg, type });
    setTimeout(() => setToastMsg(null), 3000);
  };

  const switchMode = (m) => {
    setMode(m);
    setTab("home");
    setAdminTab("dashboard");
    setProTab("dashboard");
    setFlowStep(0);
    setSelectedCat(null);
    setSelectedPro(null);
    setActiveChat(null);
    setToggleOpen(false);
  };

  // Simulate skeleton on tab change
  const changeTab = (t) => {
    setSkeleton(true);
    setTimeout(() => { setTab(t); setSkeleton(false); }, 300);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    * { box-sizing:border-box; margin:0; padding:0; }
    body { font-family:Inter,sans-serif; }
    ::-webkit-scrollbar { width:4px; }
    ::-webkit-scrollbar-track { background:transparent; }
    ::-webkit-scrollbar-thumb { background:${T.orange}44; border-radius:2px; }
    @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
    @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
    @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
    .fade-in { animation:fadeIn 0.3s ease both; }
    .slide-up { animation:slideUp 0.4s ease both; }
    .pulse { animation:pulse 1.5s ease infinite; }
    .btn-primary { background:${T.orange}; color:#fff; border:none; border-radius:12px; padding:12px 20px; font-size:15px; font-weight:600; cursor:pointer; font-family:Inter,sans-serif; transition:all 0.2s; }
    .btn-primary:hover { background:#e06810; transform:translateY(-1px); box-shadow:0 4px 16px ${T.orange}55; }
    .btn-secondary { background:${dark?T.borderDark:T.bgLight}; color:${text}; border:1.5px solid ${border}; border-radius:12px; padding:12px 20px; font-size:15px; font-weight:600; cursor:pointer; font-family:Inter,sans-serif; transition:all 0.2s; }
    .btn-secondary:hover { border-color:${T.orange}; color:${T.orange}; }
    .btn-dark { background:${T.dark}; color:#fff; border:none; border-radius:12px; padding:12px 20px; font-size:15px; font-weight:600; cursor:pointer; font-family:Inter,sans-serif; transition:all 0.2s; }
    .btn-dark:hover { background:#0a1a2e; transform:translateY(-1px); }
    .card { background:${card}; border:1px solid ${border}; border-radius:16px; padding:16px; transition:all 0.2s; }
    .card:hover { box-shadow:0 4px 20px ${dark?"#0008":"#0002"}; }
    input, textarea { font-family:Inter,sans-serif; }
    .bottom-nav { position:fixed; bottom:0; left:0; right:0; background:${card}; border-top:1px solid ${border}; display:flex; z-index:100; max-width:480px; margin:auto; }
    .nav-item { flex:1; display:flex; flex-direction:column; align-items:center; padding:10px 4px 12px; cursor:pointer; transition:all 0.2s; }
    .nav-item:hover { opacity:0.8; }
    .skeleton { background:linear-gradient(90deg,${dark?"#1a2840":"#e8ecf0"} 25%,${dark?"#243050":"#f0f4f8"} 50%,${dark?"#1a2840":"#e8ecf0"} 75%); background-size:200% 100%; animation:pulse 1s ease infinite; border-radius:8px; }
    .tag { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; }
    .scroll-x { display:flex; gap:12px; overflow-x:auto; padding-bottom:8px; scrollbar-width:none; }
    .scroll-x::-webkit-scrollbar { display:none; }
  `;

  // ─── COMPONENTS ───────────────────────────────────────────────

  const Badge = ({ label, color="#22C55E" }) => (
    <span className="tag" style={{ background:color+"22", color }}>{label}</span>
  );

  const Avatar = ({ initials, size=40, color=T.orange }) => (
    <div style={{ width:size, height:size, borderRadius:"50%", background:`linear-gradient(135deg,${T.dark},${color})`, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:700, fontSize:size*0.36, flexShrink:0 }}>
      {initials}
    </div>
  );

  const SkeletonCard = () => (
    <div className="card" style={{ display:"flex", flexDirection:"column", gap:12 }}>
      <div className="skeleton" style={{ height:16, width:"60%" }} />
      <div className="skeleton" style={{ height:12, width:"40%" }} />
      <div className="skeleton" style={{ height:40 }} />
    </div>
  );

  const EmptyState = ({ icon="📭", title, desc, action, onAction }) => (
    <div style={{ textAlign:"center", padding:"48px 24px", display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}>
      <div style={{ fontSize:48 }}>{icon}</div>
      <div style={{ fontSize:18, fontWeight:700, color:text }}>{title}</div>
      <div style={{ fontSize:14, color:sub, maxWidth:260 }}>{desc}</div>
      {action && <button className="btn-primary" onClick={onAction} style={{ marginTop:8 }}>{action}</button>}
    </div>
  );

  // Toast
  const Toast = () => toastMsg && (
    <div style={{ position:"fixed", top:20, left:"50%", transform:"translateX(-50%)", background:toastMsg.type==="success"?T.success:toastMsg.type==="error"?T.danger:T.orange, color:"#fff", padding:"12px 24px", borderRadius:12, fontWeight:600, fontSize:14, zIndex:9999, boxShadow:"0 8px 24px #0004", animation:"slideUp 0.3s ease" }}>
      {toastMsg.msg}
    </div>
  );

  // Demo mode switcher
  const Switcher = () => (
    <div style={{ position:"fixed", bottom: mode==="client"||mode==="pro" ? 80 : 20, right:16, zIndex:500 }}>
      {toggleOpen && (
        <div className="card slide-up" style={{ position:"absolute", bottom:56, right:0, width:200, padding:8, boxShadow:"0 8px 32px #0003" }}>
          {[["🌐 Landing","landing"],["👤 Cliente","client"],["🔧 Profesional","pro"],["⚙️ Admin","admin"]].map(([l,m])=>(
            <div key={m} onClick={()=>switchMode(m)} style={{ padding:"10px 14px", borderRadius:10, cursor:"pointer", background:mode===m?T.orange+"22":"transparent", color:mode===m?T.orange:text, fontWeight:600, fontSize:13, transition:"all 0.15s" }}>
              {l} {mode===m && "✓"}
            </div>
          ))}
          <div style={{ borderTop:`1px solid ${border}`, marginTop:8, paddingTop:8, padding:"8px 14px 4px" }}>
            <div onClick={()=>setDark(!dark)} style={{ cursor:"pointer", fontSize:13, fontWeight:600, color:sub, display:"flex", alignItems:"center", gap:8 }}>
              {dark?"☀️ Modo claro":"🌙 Modo oscuro"}
            </div>
          </div>
        </div>
      )}
      <button onClick={()=>setToggleOpen(!toggleOpen)} style={{ width:48, height:48, borderRadius:"50%", background:`linear-gradient(135deg,${T.dark},${T.blue})`, border:"2px solid "+T.orange, color:"#fff", fontSize:20, cursor:"pointer", boxShadow:"0 4px 16px #0004", display:"flex", alignItems:"center", justifyContent:"center" }}>
        🎬
      </button>
    </div>
  );

  // ─── LANDING ──────────────────────────────────────────────────
  const Landing = () => {
    const [section, setSection] = useState("main");
    return (
      <div style={{ background:bg, minHeight:"100vh", color:text, fontFamily:"Inter,sans-serif" }}>
        {/* Header */}
        <div style={{ position:"sticky", top:0, background:dark?T.bgDark+"ee":T.white+"ee", backdropFilter:"blur(12px)", borderBottom:`1px solid ${border}`, padding:"12px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", zIndex:100 }}>
          <Logo size={28} dark={dark} />
          <div style={{ display:"flex", gap:8 }}>
            <button className="btn-secondary" style={{ padding:"8px 16px", fontSize:13 }} onClick={()=>switchMode("client")}>Iniciar sesión</button>
            <button className="btn-primary" style={{ padding:"8px 16px", fontSize:13 }} onClick={()=>switchMode("client")}>Solicitar servicio</button>
          </div>
        </div>

        {/* Hero */}
        <div style={{ background:`linear-gradient(135deg, ${T.dark} 0%, ${T.blue} 100%)`, padding:"64px 24px 80px", textAlign:"center", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, borderRadius:"50%", background:T.orange+"22" }} />
          <div style={{ position:"absolute", bottom:-60, left:-60, width:250, height:250, borderRadius:"50%", background:T.orange+"11" }} />
          <div className="fade-in">
            <Logo size={48} dark />
            <div style={{ height:20 }} />
            <h1 style={{ fontSize:36, fontWeight:900, color:"#fff", lineHeight:1.2, marginBottom:12 }}>
              Soluciones profesionales<br /><span style={{ color:T.orange }}>cuando las necesitas</span>
            </h1>
            <p style={{ fontSize:16, color:"#8FA0B8", marginBottom:32, maxWidth:480, margin:"0 auto 32px" }}>
              Conectamos clientes con profesionales verificados para el hogar, comercio y empresa.
            </p>
            <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
              <button className="btn-primary" style={{ fontSize:16, padding:"14px 28px", borderRadius:14 }} onClick={()=>switchMode("client")}>
                🔧 Solicitar Servicio
              </button>
              <button style={{ background:"rgba(255,255,255,0.12)", color:"#fff", border:"1.5px solid rgba(255,255,255,0.25)", borderRadius:14, padding:"14px 28px", fontSize:16, fontWeight:600, cursor:"pointer" }} onClick={()=>switchMode("pro")}>
                💼 Quiero Trabajar
              </button>
            </div>
          </div>
          {/* Stats bar */}
          <div style={{ display:"flex", gap:0, marginTop:48, background:"rgba(255,255,255,0.08)", borderRadius:16, overflow:"hidden", maxWidth:520, margin:"48px auto 0" }}>
            {[["1,248","Servicios"],["842","Profesionales"],["527","Clientes"],["4.8★","Calificación"]].map(([n,l],i)=>(
              <div key={i} style={{ flex:1, padding:"16px 8px", textAlign:"center", borderRight:i<3?"1px solid rgba(255,255,255,0.1)":"none" }}>
                <div style={{ fontSize:22, fontWeight:800, color:T.orange }}>{n}</div>
                <div style={{ fontSize:11, color:"#8FA0B8", fontWeight:500 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Categorías */}
        <div style={{ padding:"48px 24px" }}>
          <h2 style={{ fontSize:24, fontWeight:800, marginBottom:4, color:text }}>Categorías principales</h2>
          <p style={{ color:sub, marginBottom:24, fontSize:14 }}>Encuentra el especialista que necesitas</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:12 }}>
            {CATEGORIES.map(c=>(
              <div key={c.id} className="card" style={{ textAlign:"center", cursor:"pointer", padding:"20px 12px" }} onClick={()=>switchMode("client")}>
                <div style={{ fontSize:32, marginBottom:8 }}>{c.icon}</div>
                <div style={{ fontSize:13, fontWeight:600, color:text }}>{c.name}</div>
                <div style={{ fontSize:11, color:sub, marginTop:4 }}>{c.count} profesionales</div>
              </div>
            ))}
          </div>
        </div>

        {/* Cómo funciona */}
        <div style={{ padding:"48px 24px", background:dark?"#0d1b2e":T.white }}>
          <h2 style={{ fontSize:24, fontWeight:800, textAlign:"center", marginBottom:8, color:text }}>¿Cómo funciona?</h2>
          <p style={{ textAlign:"center", color:sub, marginBottom:40, fontSize:14 }}>Rápido, confiable y seguro</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:24 }}>
            {[
              { n:"1", icon:"📱", title:"Solicita", desc:"Describe tu problema y elige la categoría." },
              { n:"2", icon:"🔍", title:"Encuentra", desc:"Te conectamos con profesionales verificados cerca." },
              { n:"3", icon:"✅", title:"Contrata", desc:"Revisa perfiles, calificaciones y contrata con confianza." },
              { n:"4", icon:"⭐", title:"Califica", desc:"Comparte tu experiencia y ayuda a la comunidad." },
            ].map(s=>(
              <div key={s.n} style={{ textAlign:"center", padding:"24px 16px" }}>
                <div style={{ width:56, height:56, borderRadius:"50%", background:`linear-gradient(135deg,${T.dark},${T.blue})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, margin:"0 auto 16px", position:"relative" }}>
                  {s.icon}
                  <div style={{ position:"absolute", top:-6, right:-6, width:22, height:22, borderRadius:"50%", background:T.orange, color:"#fff", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>{s.n}</div>
                </div>
                <div style={{ fontWeight:700, fontSize:16, color:text, marginBottom:8 }}>{s.title}</div>
                <div style={{ fontSize:13, color:sub, lineHeight:1.5 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Profesionales */}
        <div style={{ padding:"48px 24px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <div>
              <h2 style={{ fontSize:22, fontWeight:800, color:text }}>Profesionales destacados</h2>
              <p style={{ color:sub, fontSize:13 }}>Los mejores calificados</p>
            </div>
            <button style={{ color:T.orange, background:"none", border:"none", fontWeight:600, fontSize:13, cursor:"pointer" }}>Ver todos →</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:16 }}>
            {PROFESSIONALS.slice(0,4).map(p=>(
              <div key={p.id} className="card" style={{ cursor:"pointer" }} onClick={()=>switchMode("client")}>
                <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:12 }}>
                  <Avatar initials={p.avatar} size={48} />
                  <div>
                    <div style={{ fontWeight:700, color:text }}>{p.name}</div>
                    <div style={{ fontSize:12, color:sub }}>{p.specialty}</div>
                    <Badge label={p.badge} color={p.badge==="Top"?T.orange:p.badge==="Verificado"?T.success:"#3B82F6"} />
                  </div>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                  <span style={{ color:T.orange, fontWeight:600 }}>★ {p.rating} ({p.reviews})</span>
                  <span style={{ color:sub }}>{p.city}</span>
                </div>
                <div style={{ marginTop:8, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:18, fontWeight:800, color:T.orange }}>Desde {p.price}</span>
                  <button className="btn-primary" style={{ padding:"6px 14px", fontSize:12 }}>Contratar</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonios */}
        <div style={{ padding:"48px 24px", background:dark?"#0d1b2e":T.white }}>
          <h2 style={{ fontSize:22, fontWeight:800, textAlign:"center", marginBottom:8, color:text }}>Lo que dicen nuestros clientes</h2>
          <p style={{ textAlign:"center", color:sub, marginBottom:32, fontSize:14 }}>Miles de familias confían en nosotros</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
            {[
              { name:"Sofía Ramírez", city:"Monterrey", text:"Excelente servicio, el electricista llegó puntual y resolvió todo en una hora. 100% recomendado.", stars:5 },
              { name:"Mateo Hernández", city:"CDMX", text:"Ya usé la plataforma 3 veces. Los profesionales son muy buenos y los precios justos.", stars:5 },
              { name:"Camila Torres", city:"Guadalajara", text:"Me gustó poder ver las calificaciones antes de contratar. Me dio mucha confianza.", stars:4 },
            ].map((t,i)=>(
              <div key={i} className="card">
                <div style={{ color:T.orange, fontSize:16, marginBottom:8 }}>{"★".repeat(t.stars)}</div>
                <p style={{ fontSize:13, color:sub, lineHeight:1.6, marginBottom:12 }}>"{t.text}"</p>
                <div style={{ fontWeight:600, color:text, fontSize:13 }}>{t.name} — {t.city}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ padding:"64px 24px", background:`linear-gradient(135deg,${T.dark},${T.blue})`, textAlign:"center" }}>
          <h2 style={{ fontSize:28, fontWeight:900, color:"#fff", marginBottom:12 }}>¿Listo para empezar?</h2>
          <p style={{ color:"#8FA0B8", marginBottom:32, fontSize:15 }}>Únete a miles de clientes y profesionales en ArchiSoluciones</p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="btn-primary" style={{ fontSize:15, padding:"14px 28px" }} onClick={()=>switchMode("client")}>Solicitar Servicio</button>
            <button style={{ background:"rgba(255,255,255,0.12)", color:"#fff", border:"1.5px solid rgba(255,255,255,0.3)", borderRadius:12, padding:"14px 28px", fontSize:15, fontWeight:600, cursor:"pointer" }} onClick={()=>switchMode("pro")}>Registrarme como Profesional</button>
          </div>
          <div style={{ marginTop:32, display:"flex", justifyContent:"center", gap:24, color:"#8FA0B8", fontSize:13 }}>
            <span>📱 iOS</span><span>🤖 Android</span><span>💻 Web</span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ background:dark?"#060e1a":T.dark, padding:"32px 24px", color:"#8FA0B8", textAlign:"center" }}>
          <Logo size={24} dark />
          <p style={{ marginTop:12, fontSize:12 }}>© 2024 ArchiSoluciones · Soluciones Profesionales cuando las Necesitas</p>
          <div style={{ display:"flex", justifyContent:"center", gap:24, marginTop:12, fontSize:12 }}>
            {["Términos","Privacidad","Contacto","Soporte"].map(l=>(
              <span key={l} style={{ cursor:"pointer",  }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ─── CLIENT APP ───────────────────────────────────────────────
  const ClientApp = () => {
    // Service request flow
    if (flowStep > 0) return <ServiceFlow />;
    if (selectedPro) return <ProDetail />;
    if (activeService) return <ActiveService />;
    if (tab === "services") return <ServicesTab />;
    if (tab === "messages") return <MessagesTab />;
    if (tab === "notifications") return <NotificationsTab />;
    if (tab === "profile") return <ProfileTab />;
    return <HomeTab />;
  };

  const Header = ({ title, back, action }) => (
    <div style={{ position:"sticky", top:0, background:card+"ee", backdropFilter:"blur(12px)", borderBottom:`1px solid ${border}`, padding:"12px 16px", display:"flex", alignItems:"center", gap:12, zIndex:50 }}>
      {back && (
        <button onClick={back} style={{ background:"none", border:"none", cursor:"pointer", fontSize:20, color:text, padding:4, minWidth:36 }}>←</button>
      )}
      {!back && <Logo size={22} dark={dark} />}
      <div style={{ flex:1, fontWeight:700, fontSize:17, color:text }}>{title||""}</div>
      {action}
    </div>
  );

  const HomeTab = () => (
    <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
      <Header action={
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <button onClick={()=>changeTab("notifications")} style={{ background:"none", border:"none", cursor:"pointer", fontSize:20, position:"relative" }}>
            🔔
            {showNotifBadge && <div style={{ position:"absolute", top:0, right:0, width:8, height:8, borderRadius:"50%", background:T.orange }} />}
          </button>
          <Avatar initials="JP" size={32} />
        </div>
      }/>
      <div style={{ padding:"16px 16px 100px" }}>
        {/* Location + greeting */}
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:13, color:sub }}>📍 Monterrey, NL</div>
          <div style={{ fontSize:20, fontWeight:800, color:text }}>Hola, Juan 👋</div>
          <div style={{ fontSize:13, color:sub }}>¿Qué necesitas hoy?</div>
        </div>
        {/* Search */}
        <div style={{ background:card, border:`1.5px solid ${border}`, borderRadius:14, padding:"12px 16px", display:"flex", gap:10, alignItems:"center", marginBottom:20, boxShadow:`0 2px 8px ${dark?"#0003":"#0001"}` }}>
          <span style={{ fontSize:18 }}>🔍</span>
          <span style={{ color:sub, fontSize:14 }}>¿Qué servicio necesitas?</span>
        </div>
        {/* Banner */}
        {showBanner && (
          <div style={{ background:`linear-gradient(135deg,${T.dark},${T.blue})`, borderRadius:16, padding:"20px 16px", marginBottom:20, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-20, right:-20, width:100, height:100, borderRadius:"50%", background:T.orange+"33" }} />
            <div style={{ fontSize:11, color:T.orange, fontWeight:700, marginBottom:4 }}>✨ OFERTA ESPECIAL</div>
            <div style={{ fontSize:17, fontWeight:800, color:"#fff", marginBottom:4 }}>20% OFF en limpieza</div>
            <div style={{ fontSize:12, color:"#8FA0B8", marginBottom:12 }}>Solo por esta semana</div>
            <button className="btn-primary" style={{ fontSize:12, padding:"8px 16px" }} onClick={()=>{ setSelectedCat(CATEGORIES[4]); setFlowStep(1); }}>Aprovecha ahora</button>
            <button onClick={()=>setShowBanner(false)} style={{ position:"absolute", top:12, right:12, background:"rgba(255,255,255,0.15)", border:"none", color:"#fff", width:24, height:24, borderRadius:"50%", cursor:"pointer", fontSize:12 }}>✕</button>
          </div>
        )}
        {/* Categorías */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <div style={{ fontWeight:700, fontSize:16, color:text }}>Categorías</div>
          <span style={{ fontSize:13, color:T.orange, cursor:"pointer", fontWeight:600 }}>Ver todas</span>
        </div>
        <div className="scroll-x" style={{ marginBottom:24 }}>
          {CATEGORIES.map(c=>(
            <div key={c.id} onClick={()=>{ setSelectedCat(c); setFlowStep(1); }} style={{ minWidth:80, textAlign:"center", cursor:"pointer", background:card, border:`1px solid ${border}`, borderRadius:14, padding:"14px 8px", flexShrink:0, transition:"all 0.2s" }}>
              <div style={{ fontSize:28, marginBottom:6 }}>{c.icon}</div>
              <div style={{ fontSize:11, fontWeight:600, color:text, lineHeight:1.3 }}>{c.name}</div>
            </div>
          ))}
        </div>
        {/* Profesionales destacados */}
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
          <div style={{ fontWeight:700, fontSize:16, color:text }}>Profesionales destacados</div>
          <span style={{ fontSize:13, color:T.orange, cursor:"pointer", fontWeight:600 }}>Ver todos</span>
        </div>
        {skeleton ? [1,2].map(i=><SkeletonCard key={i}/>) : PROFESSIONALS.slice(0,3).map(p=>(
          <div key={p.id} className="card fade-in" style={{ marginBottom:12, cursor:"pointer" }} onClick={()=>{ setSelectedPro(p); }}>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <Avatar initials={p.avatar} size={52} />
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div>
                    <div style={{ fontWeight:700, color:text, fontSize:15 }}>{p.name}</div>
                    <div style={{ fontSize:12, color:sub }}>{p.specialty} · {p.city}</div>
                  </div>
                  <Badge label={p.badge} color={p.badge==="Top"?T.orange:T.success} />
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:8, alignItems:"center" }}>
                  <span style={{ color:T.orange, fontWeight:600, fontSize:13 }}>★ {p.rating} ({p.reviews})</span>
                  <span style={{ fontWeight:700, color:T.orange }}>Desde {p.price}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Servicios recientes */}
        <div style={{ fontWeight:700, fontSize:16, color:text, marginTop:8, marginBottom:12 }}>Servicios recientes</div>
        {SERVICES_CLIENT.slice(0,3).map(s=>(
          <div key={s.id} className="card" style={{ marginBottom:10, cursor:"pointer" }} onClick={()=>setActiveService(s)}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontWeight:600, color:text, fontSize:14 }}>{s.type}</div>
                <div style={{ fontSize:12, color:sub }}>{s.pro} · {s.date}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <Badge label={s.status} color={statusColor(s.status)} />
                <div style={{ fontWeight:700, color:T.orange, fontSize:14, marginTop:4 }}>{s.price}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* FAB */}
      <button className="btn-primary" onClick={()=>setFlowStep(1)} style={{ position:"fixed", bottom:80, right:20, width:56, height:56, borderRadius:"50%", fontSize:24, padding:0, boxShadow:`0 4px 20px ${T.orange}66`, zIndex:40 }}>+</button>
    </div>
  );

  const ServicesTab = () => (
    <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
      <Header title="Servicios" />
      <div style={{ padding:"16px 16px 100px" }}>
        {/* Filter chips */}
        <div className="scroll-x" style={{ marginBottom:20 }}>
          {["Todos","Popular","Cercanos","Mejor precio"].map((f,i)=>(
            <button key={f} style={{ padding:"8px 16px", borderRadius:20, border:`1.5px solid ${i===0?T.orange:border}`, background:i===0?T.orange:"transparent", color:i===0?"#fff":text, fontWeight:600, fontSize:13, cursor:"pointer", whiteSpace:"nowrap" }}>{f}</button>
          ))}
        </div>
        {CATEGORIES.map(c=>(
          <div key={c.id} className="card" style={{ marginBottom:10, cursor:"pointer", display:"flex", alignItems:"center", gap:14 }} onClick={()=>{ setSelectedCat(c); setFlowStep(1); }}>
            <div style={{ width:52, height:52, borderRadius:14, background:c.color+"22", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{c.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, color:text }}>{c.name}</div>
              <div style={{ fontSize:12, color:sub }}>{c.count} profesionales disponibles</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontWeight:700, color:T.orange }}>Desde $300</div>
              <span style={{ fontSize:11, color:T.success }}>✓ Disponible</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const MessagesTab = () => (
    <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
      <Header title="Mensajes" />
      <div style={{ padding:"16px 16px 100px" }}>
        {activeChat ? (
          <ChatView onBack={()=>setActiveChat(null)} contact={activeChat} />
        ) : (
          <>
            {MESSAGES_DATA.length === 0 ? (
              <EmptyState icon="💬" title="Sin mensajes" desc="Cuando contrates un profesional, aquí aparecerán tus conversaciones." action="Solicitar servicio" onAction={()=>setFlowStep(1)} />
            ) : MESSAGES_DATA.map(m=>(
              <div key={m.id} className="card" style={{ marginBottom:10, cursor:"pointer", display:"flex", gap:12, alignItems:"center" }} onClick={()=>setActiveChat(m)}>
                <div style={{ position:"relative" }}>
                  <Avatar initials={m.avatar} size={48} />
                  {m.unread>0 && <div style={{ position:"absolute", top:-2, right:-2, width:18, height:18, borderRadius:"50%", background:T.orange, color:"#fff", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>{m.unread}</div>}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between" }}>
                    <div style={{ fontWeight:700, color:text }}>{m.name}</div>
                    <div style={{ fontSize:11, color:sub }}>{m.time}</div>
                  </div>
                  <div style={{ fontSize:12, color:sub }}>{m.specialty}</div>
                  <div style={{ fontSize:13, color:m.unread>0?text:sub, fontWeight:m.unread>0?600:400, marginTop:2 }}>{m.last}</div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );

  const ChatView = ({ onBack, contact }) => {
    const [input, setInput] = useState("");
    const [chatMsgs, setChatMsgs] = useState(msgs);
    const bottomRef = useRef(null);
    useEffect(()=>{ bottomRef.current?.scrollIntoView({behavior:"smooth"}); },[chatMsgs]);
    const send = () => {
      if (!input.trim()) return;
      setChatMsgs(prev=>[...prev, { id:Date.now(), from:"me", text:input, time:new Date().toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"}) }]);
      setInput("");
      setTimeout(()=>{ setChatMsgs(prev=>[...prev, { id:Date.now()+1, from:"pro", text:"Entendido, en breve llego.", time:new Date().toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"}) }]); }, 1200);
    };
    return (
      <div style={{ display:"flex", flexDirection:"column", height:"calc(100vh - 60px)" }}>
        <div style={{ display:"flex", gap:12, alignItems:"center", padding:"12px 0", borderBottom:`1px solid ${border}`, marginBottom:16 }}>
          <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", fontSize:20, color:text }}>←</button>
          <Avatar initials={contact.avatar} size={40} />
          <div>
            <div style={{ fontWeight:700, color:text }}>{contact.name}</div>
            <div style={{ fontSize:12, color:T.success }}>● En línea</div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:12 }}>
            <span style={{ fontSize:20, cursor:"pointer" }}>📞</span>
            <span style={{ fontSize:20, cursor:"pointer" }}>📹</span>
          </div>
        </div>
        <div style={{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column", gap:8, paddingBottom:8 }}>
          {chatMsgs.map(m=>(
            <div key={m.id} style={{ display:"flex", justifyContent:m.from==="me"?"flex-end":"flex-start" }}>
              <div style={{ maxWidth:"75%", background:m.from==="me"?T.orange:card, color:m.from==="me"?"#fff":text, padding:"10px 14px", borderRadius:m.from==="me"?"16px 16px 4px 16px":"16px 16px 16px 4px", fontSize:14, boxShadow:`0 1px 4px ${dark?"#0002":"#0001"}` }}>
                {m.text}
                <div style={{ fontSize:10, opacity:0.7, marginTop:4, textAlign:"right" }}>{m.time}</div>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        <div style={{ display:"flex", gap:8, padding:"12px 0", borderTop:`1px solid ${border}` }}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Escribe un mensaje..." style={{ flex:1, padding:"12px 16px", borderRadius:12, border:`1.5px solid ${border}`, background:card, color:text, fontSize:14, outline:"none" }} />
          <button onClick={send} className="btn-primary" style={{ padding:"12px 16px", borderRadius:12 }}>➤</button>
        </div>
      </div>
    );
  };

  const NotificationsTab = () => (
    <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
      <Header title="Notificaciones" action={<button onClick={()=>setShowNotifBadge(false)} style={{ background:"none", border:"none", color:T.orange, fontSize:13, fontWeight:600, cursor:"pointer" }}>Leer todas</button>} />
      <div style={{ padding:"16px 16px 100px" }}>
        {NOTIFICATIONS_DATA.map(n=>(
          <div key={n.id} className="card" style={{ marginBottom:10, opacity:n.read?0.7:1, borderLeft:`3px solid ${n.read?border:T.orange}` }}>
            <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
              <div style={{ fontSize:24 }}>{{ info:"🔵",success:"✅",promo:"🎁",msg:"💬",rating:"⭐" }[n.type]}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, color:text, fontSize:14 }}>{n.title}</div>
                <div style={{ fontSize:13, color:sub, marginTop:2 }}>{n.msg}</div>
                <div style={{ fontSize:11, color:sub, marginTop:6 }}>{n.time}</div>
              </div>
              {!n.read && <div style={{ width:8, height:8, borderRadius:"50%", background:T.orange, marginTop:4 }} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ProfileTab = () => (
    <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
      <Header title="Mi Perfil" />
      <div style={{ padding:"16px 16px 100px" }}>
        {/* Avatar + info */}
        <div className="card" style={{ textAlign:"center", padding:"28px 16px", marginBottom:16 }}>
          <div style={{ width:80, height:80, borderRadius:"50%", background:`linear-gradient(135deg,${T.dark},${T.blue})`, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:32, fontWeight:700, margin:"0 auto 12px" }}>JP</div>
          <div style={{ fontSize:20, fontWeight:800, color:text }}>Juan Pérez</div>
          <div style={{ fontSize:13, color:sub, marginBottom:12 }}>juan.perez@email.com · +52 81 1234 5678</div>
          <button className="btn-secondary" style={{ fontSize:13, padding:"8px 20px" }}>Editar perfil</button>
        </div>
        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:16 }}>
          {[["12","Servicios"],["4.9★","Calificación"],["$8,450","Gastado"]].map(([v,l])=>(
            <div key={l} className="card" style={{ textAlign:"center", padding:"16px 8px" }}>
              <div style={{ fontSize:20, fontWeight:800, color:T.orange }}>{v}</div>
              <div style={{ fontSize:11, color:sub }}>{l}</div>
            </div>
          ))}
        </div>
        {/* Menu items */}
        {[
          { icon:"📍", label:"Mis direcciones" },
          { icon:"💳", label:"Métodos de pago" },
          { icon:"🔔", label:"Notificaciones" },
          { icon:"🔒", label:"Privacidad y seguridad" },
          { icon:"❓", label:"Ayuda y soporte" },
          { icon:"📄", label:"Términos y condiciones" },
        ].map(item=>(
          <div key={item.label} className="card" style={{ marginBottom:8, cursor:"pointer", display:"flex", alignItems:"center", gap:14 }}>
            <span style={{ fontSize:20 }}>{item.icon}</span>
            <span style={{ flex:1, fontWeight:500, color:text }}>{item.label}</span>
            <span style={{ color:sub }}>›</span>
          </div>
        ))}
        {/* Dark mode toggle */}
        <div className="card" style={{ marginBottom:8, cursor:"pointer", display:"flex", alignItems:"center", gap:14 }} onClick={()=>setDark(!dark)}>
          <span style={{ fontSize:20 }}>{dark?"☀️":"🌙"}</span>
          <span style={{ flex:1, fontWeight:500, color:text }}>Tema {dark?"Claro":"Oscuro"}</span>
          <div style={{ width:44, height:24, borderRadius:12, background:dark?T.orange:border, position:"relative", transition:"all 0.3s" }}>
            <div style={{ position:"absolute", top:2, left:dark?22:2, width:20, height:20, borderRadius:"50%", background:"#fff", transition:"all 0.3s", boxShadow:"0 1px 4px #0003" }} />
          </div>
        </div>
        <button className="btn-secondary" onClick={()=>switchMode("landing")} style={{ width:"100%", marginTop:8, color:T.danger, borderColor:T.danger+"44" }}>Cerrar sesión</button>
      </div>
    </div>
  );

  // ─── SERVICE FLOW ─────────────────────────────────────────────
  const ServiceFlow = () => {
    const steps = ["Categoría","Detalles","Ubicación","Confirmar","Buscando","Encontrado"];
    const [desc, setDesc] = useState("");
    const [searching, setSearching] = useState(false);
    const [found, setFound] = useState(false);

    const next = () => {
      if (flowStep === 4) {
        setSearching(true);
        setTimeout(()=>{ setSearching(false); setFound(true); setFlowStep(5); }, 2500);
        return;
      }
      if (flowStep === 5) { setSelectedPro(PROFESSIONALS[0]); setFlowStep(0); return; }
      setFlowStep(s=>s+1);
    };

    return (
      <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
        <Header title="Solicitar Servicio" back={()=>flowStep===1?setFlowStep(0):setFlowStep(s=>s-1)} />
        <div style={{ padding:"16px 16px 100px" }}>
          {/* Progress */}
          <div style={{ display:"flex", gap:4, marginBottom:28 }}>
            {steps.map((s,i)=>(
              <div key={i} style={{ flex:1, height:4, borderRadius:2, background:i<flowStep?T.orange:i===flowStep?T.blue:border, transition:"all 0.3s" }} />
            ))}
          </div>
          <div style={{ fontSize:13, color:sub, marginBottom:4 }}>Paso {flowStep} de {steps.length}</div>
          <h2 style={{ fontSize:20, fontWeight:800, color:text, marginBottom:20 }}>{steps[flowStep-1]}</h2>

          {flowStep===1 && (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
              {CATEGORIES.slice(0,8).map(c=>(
                <div key={c.id} onClick={()=>{ setSelectedCat(c); setFlowStep(2); }} className="card" style={{ textAlign:"center", cursor:"pointer", padding:"20px 12px", border:`2px solid ${selectedCat?.id===c.id?T.orange:border}`, background:selectedCat?.id===c.id?T.orange+"11":card }}>
                  <div style={{ fontSize:32, marginBottom:8 }}>{c.icon}</div>
                  <div style={{ fontSize:13, fontWeight:600, color:text }}>{c.name}</div>
                </div>
              ))}
            </div>
          )}

          {flowStep===2 && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:sub, display:"block", marginBottom:8 }}>¿Qué necesitas?</label>
                <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Describe el problema o trabajo que necesitas..." style={{ width:"100%", padding:"14px", border:`1.5px solid ${border}`, borderRadius:12, background:card, color:text, fontSize:14, minHeight:120, resize:"none", outline:"none", lineHeight:1.6 }} />
              </div>
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:sub, display:"block", marginBottom:8 }}>Fotografías (opcional)</label>
                <div style={{ border:`2px dashed ${border}`, borderRadius:12, padding:"28px", textAlign:"center", cursor:"pointer" }} onClick={()=>toast("Función disponible en la app móvil","info")}>
                  <div style={{ fontSize:32, marginBottom:8 }}>📷</div>
                  <div style={{ fontSize:14, color:sub }}>Toca para agregar fotos</div>
                </div>
              </div>
              <button className="btn-primary" onClick={next} style={{ width:"100%" }}>Siguiente →</button>
            </div>
          )}

          {flowStep===3 && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div className="card" style={{ borderColor:T.orange, border:`2px solid ${T.orange+"44"}` }}>
                <div style={{ fontWeight:600, color:text, marginBottom:4 }}>📍 Mi ubicación actual</div>
                <div style={{ fontSize:13, color:sub }}>Av. Constitución 1234, Monterrey, NL</div>
              </div>
              <div className="card" style={{ cursor:"pointer" }}>
                <div style={{ fontWeight:600, color:text, marginBottom:4 }}>🏠 Casa</div>
                <div style={{ fontSize:13, color:sub }}>Calle Hidalgo 567, Col. Centro</div>
              </div>
              <div className="card" style={{ cursor:"pointer" }}>
                <div style={{ fontWeight:600, color:text, marginBottom:4 }}>💼 Oficina</div>
                <div style={{ fontSize:13, color:sub }}>Torre Médica Piso 8, San Pedro</div>
              </div>
              <button className="btn-secondary" style={{ width:"100%" }}>+ Agregar nueva dirección</button>
              <button className="btn-primary" onClick={next} style={{ width:"100%" }}>Continuar →</button>
            </div>
          )}

          {flowStep===4 && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div className="card">
                <div style={{ fontSize:13, color:sub, marginBottom:8, fontWeight:600 }}>RESUMEN DEL SERVICIO</div>
                {[
                  ["Categoría", selectedCat?.name || "Electricidad"],
                  ["Descripción", desc || "Instalación eléctrica residencial"],
                  ["Ubicación", "Av. Constitución 1234, Monterrey"],
                  ["Fecha estimada", "Hoy, en ~30 min"],
                ].map(([k,v])=>(
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:`1px solid ${border}` }}>
                    <span style={{ color:sub, fontSize:13 }}>{k}</span>
                    <span style={{ color:text, fontWeight:600, fontSize:13, maxWidth:"55%", textAlign:"right" }}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="card" style={{ background:`linear-gradient(135deg,${T.dark}11,${T.orange}11)`, border:`1px solid ${T.orange}33` }}>
                <div style={{ fontWeight:700, color:text, marginBottom:8 }}>💰 Precio estimado</div>
                <div style={{ fontSize:28, fontWeight:900, color:T.orange }}>$400 – $650</div>
                <div style={{ fontSize:12, color:sub, marginTop:4 }}>El precio final lo define el profesional</div>
              </div>
              <button className="btn-primary" onClick={next} style={{ width:"100%", padding:"16px" }}>Buscar Profesional 🔍</button>
            </div>
          )}

          {flowStep===4 && searching && (
            <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", zIndex:200 }}>
              <div style={{ background:card, borderRadius:24, padding:40, textAlign:"center", maxWidth:300 }}>
                <div style={{ fontSize:48, marginBottom:16, animation:"spin 1s linear infinite", display:"inline-block" }}>🔍</div>
                <div style={{ fontSize:18, fontWeight:800, color:text, marginBottom:8 }}>Buscando profesional...</div>
                <div style={{ fontSize:13, color:sub, marginBottom:20 }}>Conectando con los mejores especialistas cerca de ti</div>
                <div style={{ display:"flex", gap:4, justifyContent:"center" }}>
                  {[0,1,2].map(i=><div key={i} className="pulse" style={{ width:10, height:10, borderRadius:"50%", background:T.orange, animationDelay:`${i*0.2}s` }} />)}
                </div>
              </div>
            </div>
          )}

          {flowStep===5 && (
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:56, marginBottom:16, animation:"bounce 1s ease infinite" }}>✅</div>
              <div style={{ fontSize:22, fontWeight:800, color:T.success, marginBottom:8 }}>¡Profesional encontrado!</div>
              <div style={{ fontSize:14, color:sub, marginBottom:24 }}>Carlos Martínez está de camino</div>
              <div className="card" style={{ textAlign:"left", marginBottom:20 }}>
                <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:12 }}>
                  <Avatar initials="CM" size={56} />
                  <div>
                    <div style={{ fontWeight:800, color:text, fontSize:16 }}>Carlos Martínez</div>
                    <div style={{ fontSize:13, color:sub }}>Electricista · ⭐ 4.9 (138 reseñas)</div>
                    <Badge label="Verificado" color={T.success} />
                  </div>
                </div>
                <div style={{ display:"flex", gap:8, padding:"10px", background:T.orange+"11", borderRadius:12 }}>
                  <span style={{ fontSize:20 }}>⏱</span>
                  <div>
                    <div style={{ fontWeight:700, color:T.orange }}>~ 15 min</div>
                    <div style={{ fontSize:12, color:sub }}>Tiempo estimado de llegada</div>
                  </div>
                </div>
              </div>
              <div style={{ display:"flex", gap:12 }}>
                <button className="btn-secondary" style={{ flex:1 }} onClick={()=>{ setActiveChat(MESSAGES_DATA[0]); setFlowStep(0); setTab("messages"); }}>💬 Chat</button>
                <button className="btn-primary" style={{ flex:1 }} onClick={()=>{ setSelectedPro(PROFESSIONALS[0]); setFlowStep(0); }}>Ver perfil</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ─── PRO DETAIL ───────────────────────────────────────────────
  const ProDetail = () => (
    <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
      <div style={{ background:`linear-gradient(180deg,${T.dark},${T.blue})`, padding:"60px 20px 80px", position:"relative" }}>
        <button onClick={()=>setSelectedPro(null)} style={{ position:"absolute", top:16, left:16, background:"rgba(255,255,255,0.15)", border:"none", color:"#fff", width:36, height:36, borderRadius:"50%", cursor:"pointer", fontSize:18 }}>←</button>
        <button style={{ position:"absolute", top:16, right:16, background:"rgba(255,255,255,0.15)", border:"none", color:"#fff", width:36, height:36, borderRadius:"50%", cursor:"pointer", fontSize:18 }}>⋯</button>
        <div style={{ textAlign:"center" }}>
          <Avatar initials={selectedPro.avatar} size={80} />
          <div style={{ marginTop:12, fontSize:22, fontWeight:800, color:"#fff" }}>{selectedPro.name}</div>
          <div style={{ fontSize:14, color:"#8FA0B8", marginBottom:8 }}>{selectedPro.specialty}</div>
          <Badge label={selectedPro.badge} color={selectedPro.badge==="Top"?T.orange:T.success} />
        </div>
      </div>
      <div style={{ padding:"0 16px 100px", marginTop:-32 }}>
        {/* Stats card */}
        <div className="card" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:0, textAlign:"center", marginBottom:16, boxShadow:`0 4px 20px ${dark?"#0004":"#0002"}` }}>
          {[["⭐ "+selectedPro.rating,"Calificación"],[selectedPro.reviews,"Reseñas"],[selectedPro.services,"Servicios"]].map(([v,l],i)=>(
            <div key={l} style={{ padding:"16px 8px", borderRight:i<2?`1px solid ${border}`:"none" }}>
              <div style={{ fontSize:18, fontWeight:800, color:T.orange }}>{v}</div>
              <div style={{ fontSize:11, color:sub }}>{l}</div>
            </div>
          ))}
        </div>
        {/* Sobre mí */}
        <div className="card" style={{ marginBottom:12 }}>
          <div style={{ fontWeight:700, color:text, marginBottom:8 }}>Sobre mí</div>
          <p style={{ fontSize:13, color:sub, lineHeight:1.7 }}>
            Especialista en instalaciones eléctricas residenciales y comerciales con {selectedPro.experience} de experiencia. Trabajo con garantía y materiales de calidad.
          </p>
        </div>
        {/* Info */}
        <div className="card" style={{ marginBottom:12 }}>
          {[["📍","Cobertura",selectedPro.city],["⏱","Experiencia",selectedPro.experience],["💰","Tarifa",`Desde ${selectedPro.price}`]].map(([ico,k,v])=>(
            <div key={k} style={{ display:"flex", gap:12, padding:"8px 0", borderBottom:`1px solid ${border}`, alignItems:"center" }}>
              <span style={{ fontSize:18 }}>{ico}</span>
              <span style={{ color:sub, fontSize:13, flex:1 }}>{k}</span>
              <span style={{ fontWeight:600, color:text, fontSize:13 }}>{v}</span>
            </div>
          ))}
        </div>
        {/* Servicios */}
        <div className="card" style={{ marginBottom:12 }}>
          <div style={{ fontWeight:700, color:text, marginBottom:12 }}>Servicios que ofrece</div>
          {["Instalaciones","Reparaciones","Mantenimiento","Emergencias","Revisiones"].map(s=>(
            <div key={s} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:T.orange }} />
              <span style={{ fontSize:13, color:text }}>{s}</span>
            </div>
          ))}
        </div>
        {/* Reseñas */}
        <div className="card" style={{ marginBottom:80 }}>
          <div style={{ fontWeight:700, color:text, marginBottom:12 }}>Reseñas recientes</div>
          {[
            { name:"Sofía R.", rating:5, text:"Excelente trabajo, muy profesional y rápido.", date:"Hace 2 días" },
            { name:"Mateo H.", rating:5, text:"Lo recomiendo 100%, llegó puntual y solucionó todo.", date:"Hace 1 semana" },
          ].map((r,i)=>(
            <div key={i} style={{ paddingBottom:12, marginBottom:12, borderBottom:i===0?`1px solid ${border}`:"none" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontWeight:600, color:text, fontSize:14 }}>{r.name}</span>
                <span style={{ fontSize:11, color:sub }}>{r.date}</span>
              </div>
              <div style={{ color:T.orange, fontSize:13, marginBottom:4 }}>{"★".repeat(r.rating)}</div>
              <p style={{ fontSize:13, color:sub }}>{r.text}</p>
            </div>
          ))}
        </div>
        {/* Action buttons */}
        <div style={{ position:"fixed", bottom:0, left:0, right:0, background:card, borderTop:`1px solid ${border}`, padding:"16px", display:"flex", gap:10, maxWidth:480, margin:"auto" }}>
          <button className="btn-secondary" style={{ flex:1, padding:"14px" }} onClick={()=>{ setActiveChat(MESSAGES_DATA[0]); setSelectedPro(null); setTab("messages"); }}>💬 Mensaje</button>
          <button className="btn-primary" style={{ flex:2, padding:"14px" }} onClick={()=>{ setSelectedPro(null); setActiveService(SERVICES_CLIENT[0]); toast("¡Servicio contratado con éxito!"); }}>Contratar — {selectedPro.price}</button>
        </div>
      </div>
    </div>
  );

  // ─── ACTIVE SERVICE ───────────────────────────────────────────
  const ActiveService = () => {
    const [currentStep, setCurrentStep] = useState(2);
    const steps = ["Solicitado","Asignado","En camino","Llegó","Trabajando","Finalizado"];
    const [showRating, setShowRating] = useState(false);

    if (showRating) return (
      <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24 }} className="fade-in">
        <div style={{ fontSize:64, marginBottom:16 }}>🎉</div>
        <div style={{ fontSize:24, fontWeight:900, color:T.success, marginBottom:8 }}>¡Servicio completado!</div>
        <div style={{ fontSize:14, color:sub, marginBottom:32, textAlign:"center" }}>Gracias por confiar en ArchiSoluciones</div>
        <div className="card" style={{ width:"100%", maxWidth:360, textAlign:"center", padding:28 }}>
          <div style={{ fontWeight:700, color:text, marginBottom:4 }}>¿Cómo calificas el servicio?</div>
          <div style={{ fontSize:13, color:sub, marginBottom:20 }}>Tu opinión ayuda a mejorar la plataforma</div>
          <div style={{ display:"flex", gap:8, justifyContent:"center", marginBottom:20 }}>
            {[1,2,3,4,5].map(s=>(
              <div key={s} onClick={()=>setRating(s)} onMouseEnter={()=>setHoverRating(s)} onMouseLeave={()=>setHoverRating(0)} style={{ fontSize:40, cursor:"pointer", color:(hoverRating||rating)>=s?T.orange:"#e5e7eb", transition:"transform 0.1s", transform:(hoverRating||rating)>=s?"scale(1.1)":"scale(1)" }}>★</div>
            ))}
          </div>
          <textarea placeholder="Cuéntanos tu experiencia..." style={{ width:"100%", padding:12, border:`1px solid ${border}`, borderRadius:10, background:card, color:text, fontSize:13, resize:"none", height:80, marginBottom:16 }} />
          <button className="btn-primary" style={{ width:"100%" }} onClick={()=>{ setActiveService(null); setTab("home"); toast("¡Gracias por tu calificación!"); }}>Enviar calificación</button>
          <button style={{ background:"none", border:"none", color:sub, fontSize:13, cursor:"pointer", marginTop:12 }} onClick={()=>{ setActiveService(null); setTab("home"); }}>Omitir</button>
        </div>
      </div>
    );

    return (
      <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
        <Header title="Servicio activo" back={()=>setActiveService(null)} action={
          <Badge label={steps[currentStep]} color={T.orange} />
        }/>
        <div style={{ padding:"16px 16px 100px" }}>
          {/* Pro card */}
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <Avatar initials="CM" size={48} />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, color:text }}>Carlos Martínez</div>
                <div style={{ fontSize:13, color:sub }}>Electricista</div>
                <Badge label="En camino" color="#8B5CF6" />
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button style={{ width:40, height:40, borderRadius:"50%", background:T.orange+"22", border:"none", fontSize:18, cursor:"pointer" }}>💬</button>
                <button style={{ width:40, height:40, borderRadius:"50%", background:T.success+"22", border:"none", fontSize:18, cursor:"pointer" }}>📞</button>
              </div>
            </div>
          </div>
          {/* Map mock */}
          <div style={{ height:180, borderRadius:16, overflow:"hidden", marginBottom:16, position:"relative", background:`linear-gradient(135deg,${T.dark}22,${T.blue}22)`, border:`1px solid ${border}` }}>
            <div style={{ width:"100%", height:"100%", background:`repeating-linear-gradient(0deg,${dark?"#1a2840":"#e8f4f8"} 0,${dark?"#1a2840":"#e8f4f8"} 1px,transparent 1px,transparent 30px),repeating-linear-gradient(90deg,${dark?"#1a2840":"#e8f4f8"} 0,${dark?"#1a2840":"#e8f4f8"} 1px,transparent 1px,transparent 30px)` }} />
            {/* Route line mock */}
            <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%" }} viewBox="0 0 300 180">
              <path d="M 60 130 Q 120 60 200 80 Q 250 90 260 50" stroke={T.orange} strokeWidth="3" fill="none" strokeDasharray="6,4" opacity="0.7"/>
              <circle cx="60" cy="130" r="8" fill={T.success}/>
              <circle cx="260" cy="50" r="8" fill={T.orange}/>
              <text x="68" y="126" fontSize="10" fill={T.success} fontWeight="700">TÚ</text>
              <text x="238" y="46" fontSize="10" fill={T.orange} fontWeight="700">CARLOS</text>
            </svg>
          </div>
          {/* Timeline */}
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, color:text, marginBottom:16 }}>Estado del servicio</div>
            {steps.map((s,i)=>(
              <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", marginBottom:i<steps.length-1?16:0 }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", background:i<=currentStep?T.orange:border, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, color:i<=currentStep?"#fff":sub, fontWeight:700, flexShrink:0 }}>
                    {i<currentStep?"✓":i+1}
                  </div>
                  {i<steps.length-1 && <div style={{ width:2, height:24, background:i<currentStep?T.orange:border, marginTop:4 }} />}
                </div>
                <div style={{ paddingTop:4 }}>
                  <div style={{ fontWeight:i===currentStep?700:500, color:i<=currentStep?text:sub, fontSize:14 }}>{s}</div>
                  {i===currentStep && <div style={{ fontSize:12, color:T.orange, marginTop:2 }}>● En progreso</div>}
                  {i<currentStep && <div style={{ fontSize:11, color:sub, marginTop:2 }}>Completado</div>}
                </div>
              </div>
            ))}
          </div>
          {/* Actions */}
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn-secondary" style={{ flex:1 }} onClick={()=>{ setActiveChat(MESSAGES_DATA[0]); setTab("messages"); setActiveService(null); }}>💬 Chat</button>
            <button className="btn-primary" style={{ flex:1 }} onClick={()=>setShowRating(true)}>Finalizar servicio</button>
          </div>
        </div>
      </div>
    );
  };

  // ─── PRO APP ──────────────────────────────────────────────────
  const ProApp = () => (
    <div style={{ background:bg, minHeight:"100vh", fontFamily:"Inter,sans-serif" }} className="fade-in">
      {proTab==="dashboard" && <ProDashboard />}
      {proTab==="services" && <ProServices />}
      {proTab==="profile" && <ProProfile />}
      {/* Bottom Nav */}
      <div className="bottom-nav">
        {[["🏠","Dashboard","dashboard"],["📋","Servicios","services"],["📅","Agenda","agenda"],["💬","Mensajes","msgs"],["👤","Perfil","profile"]].map(([ico,lbl,id])=>(
          <div key={id} className="nav-item" onClick={()=>setProTab(id)}>
            <span style={{ fontSize:20 }}>{ico}</span>
            <span style={{ fontSize:10, fontWeight:proTab===id?700:500, color:proTab===id?T.orange:sub }}>{lbl}</span>
            {proTab===id && <div style={{ position:"absolute", bottom:0, width:24, height:3, borderRadius:"2px 2px 0 0", background:T.orange }} />}
          </div>
        ))}
      </div>
    </div>
  );

  const ProDashboard = () => (
    <div>
      <div style={{ background:`linear-gradient(135deg,${T.dark},${T.blue})`, padding:"20px 16px 80px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontSize:12, color:"#8FA0B8" }}>Bienvenido de vuelta</div>
            <div style={{ fontSize:20, fontWeight:800, color:"#fff" }}>Carlos Martínez ⚡</div>
          </div>
          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(34,197,94,0.2)", padding:"6px 12px", borderRadius:20 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:T.success }} />
              <span style={{ fontSize:12, color:T.success, fontWeight:600 }}>Disponible</span>
            </div>
            <Avatar initials="CM" size={36} />
          </div>
        </div>
      </div>
      <div style={{ padding:"0 16px 100px", marginTop:-48 }}>
        {/* KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:16 }}>
          {[["3","Activos","#3B82F6"],["1","Asignados","#F59E0B"],["2","Pendientes","#8B5CF6"]].map(([v,l,c])=>(
            <div key={l} className="card" style={{ textAlign:"center", padding:"14px 8px", boxShadow:`0 4px 16px ${dark?"#0003":"#0002"}` }}>
              <div style={{ fontSize:24, fontWeight:800, color:c }}>{v}</div>
              <div style={{ fontSize:11, color:sub }}>{l}</div>
            </div>
          ))}
        </div>
        {/* Ingresos */}
        <div className="card" style={{ marginBottom:16, background:`linear-gradient(135deg,${T.orange}11,${T.orange}22)`, border:`1px solid ${T.orange}33` }}>
          <div style={{ fontSize:12, color:sub, marginBottom:4 }}>Ingresos del día</div>
          <div style={{ fontSize:32, fontWeight:900, color:T.orange }}>$1,250</div>
          <div style={{ fontSize:13, color:T.success, marginTop:4 }}>↑ +12% vs ayer</div>
        </div>
        {/* Calificación */}
        <div className="card" style={{ marginBottom:16 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ fontSize:12, color:sub, marginBottom:4 }}>Mi calificación</div>
              <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
                <span style={{ fontSize:36, fontWeight:900, color:T.orange }}>4.9</span>
                <span style={{ fontSize:20, color:T.orange }}>★</span>
              </div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:13, color:sub }}>138 reseñas</div>
              <div style={{ fontSize:13, color:sub }}>127 servicios</div>
            </div>
          </div>
        </div>
        {/* Próximos servicios */}
        <div style={{ fontWeight:700, fontSize:16, color:text, marginBottom:12 }}>Próximos servicios</div>
        {SERVICES_CLIENT.slice(0,3).map(s=>(
          <div key={s.id} className="card" style={{ marginBottom:10, cursor:"pointer" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
              <div style={{ fontWeight:600, color:text, fontSize:14 }}>{s.type}</div>
              <Badge label={s.status} color={statusColor(s.status)} />
            </div>
            <div style={{ fontSize:12, color:sub, marginBottom:8 }}>{s.date} · 📍 Monterrey, NL</div>
            <div style={{ display:"flex", gap:8 }}>
              <button className="btn-primary" style={{ flex:1, fontSize:12, padding:"8px" }} onClick={()=>toast("Servicio aceptado")}>✓ Aceptar</button>
              <button className="btn-secondary" style={{ flex:1, fontSize:12, padding:"8px" }} onClick={()=>toast("Servicio rechazado","error")}>✕ Rechazar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ProServices = () => (
    <div>
      <Header title="Servicios disponibles" />
      <div style={{ padding:"16px 16px 100px" }}>
        {/* Filter chips */}
        <div className="scroll-x" style={{ marginBottom:16 }}>
          {["Disponibles","Aceptados","Historial"].map((f,i)=>(
            <button key={f} style={{ padding:"8px 16px", borderRadius:20, border:`1.5px solid ${i===0?T.orange:border}`, background:i===0?T.orange:"transparent", color:i===0?"#fff":text, fontWeight:600, fontSize:13, cursor:"pointer", whiteSpace:"nowrap" }}>{f}</button>
          ))}
        </div>
        {SERVICES_CLIENT.map(s=>(
          <div key={s.id} className="card" style={{ marginBottom:12 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
              <div style={{ fontWeight:700, color:text }}>{s.type}</div>
              <Badge label={s.status} color={statusColor(s.status)} />
            </div>
            <div style={{ fontSize:12, color:sub, marginBottom:4 }}>Cliente: {s.pro} · {s.date}</div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:8 }}>
              <span style={{ fontWeight:700, color:T.orange, fontSize:16 }}>{s.price}</span>
              <div style={{ display:"flex", gap:8 }}>
                <button className="btn-secondary" style={{ padding:"6px 12px", fontSize:12 }}>Ver mapa</button>
                <button className="btn-primary" style={{ padding:"6px 12px", fontSize:12 }} onClick={()=>toast("Acción registrada")}>Actualizar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ProProfile = () => (
    <div>
      <Header title="Mi Perfil Profesional" />
      <div style={{ padding:"16px 16px 100px" }}>
        <div className="card" style={{ textAlign:"center", padding:"28px 16px", marginBottom:16 }}>
          <Avatar initials="CM" size={80} />
          <div style={{ fontSize:20, fontWeight:800, color:text, marginTop:12 }}>Carlos Martínez</div>
          <div style={{ fontSize:13, color:sub }}>Electricista · ⭐ 4.9</div>
          <Badge label="Verificado" color={T.success} />
          <div style={{ marginTop:16 }}>
            <button className="btn-primary" style={{ fontSize:13, padding:"8px 20px" }} onClick={()=>toast("Perfil actualizado")}>Editar perfil</button>
          </div>
        </div>
        <div className="card" style={{ marginBottom:12 }}>
          <div style={{ fontWeight:700, color:text, marginBottom:12 }}>Disponibilidad</div>
          {["Lunes","Martes","Miércoles","Jueves","Viernes"].map((d,i)=>(
            <div key={d} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${border}` }}>
              <span style={{ fontWeight:500, color:text }}>{d}</span>
              <div style={{ width:44, height:24, borderRadius:12, background:i<4?T.orange:border, cursor:"pointer", position:"relative", transition:"all 0.3s" }}>
                <div style={{ position:"absolute", top:2, left:i<4?22:2, width:20, height:20, borderRadius:"50%", background:"#fff", transition:"all 0.3s" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ─── ADMIN PANEL ──────────────────────────────────────────────
  const AdminPanel = () => (
    <div style={{ display:"flex", minHeight:"100vh", fontFamily:"Inter,sans-serif", background:bg }}>
      {/* Sidebar */}
      <div style={{ width:220, background:dark?T.cardDark:T.dark, flexShrink:0, display:"flex", flexDirection:"column", padding:"20px 0" }}>
        <div style={{ padding:"0 16px 20px", borderBottom:"1px solid rgba(255,255,255,0.1)" }}>
          <Logo size={22} dark />
        </div>
        <div style={{ flex:1, padding:"12px 8px", overflowY:"auto" }}>
          {[
            ["📊","Dashboard","dashboard"],
            ["📋","Servicios","services"],
            ["👥","Clientes","clients"],
            ["🔧","Profesionales","pros"],
            ["🏷️","Categorías","cats"],
            ["📍","Cobertura","coverage"],
            ["📣","Marketing","marketing"],
            ["💰","Finanzas","finance"],
            ["📈","Reportes","reports"],
            ["🎧","Soporte","support"],
            ["⚙️","Configuración","settings"],
          ].map(([ico,lbl,id])=>(
            <div key={id} onClick={()=>setAdminTab(id)} style={{ display:"flex", gap:10, alignItems:"center", padding:"10px 12px", borderRadius:10, cursor:"pointer", background:adminTab===id?T.orange+"22":"transparent", color:adminTab===id?T.orange:"rgba(255,255,255,0.75)", marginBottom:2, fontSize:14, fontWeight:adminTab===id?700:500, transition:"all 0.15s" }}>
              <span style={{ fontSize:16 }}>{ico}</span>{lbl}
            </div>
          ))}
        </div>
        <div style={{ padding:"16px", borderTop:"1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ color:"rgba(255,255,255,0.5)", fontSize:12, marginBottom:8 }}>Admin Panel</div>
          <button style={{ background:"none", border:"none", color:"rgba(255,255,255,0.6)", fontSize:13, cursor:"pointer", padding:0 }} onClick={()=>switchMode("landing")}>← Salir</button>
        </div>
      </div>
      {/* Main */}
      <div style={{ flex:1, overflowY:"auto" }}>
        {adminTab==="dashboard" && <AdminDashboard />}
        {adminTab==="services" && <AdminServices />}
        {(adminTab==="clients"||adminTab==="pros") && <AdminUsers type={adminTab} />}
        {adminTab==="reports" && <AdminReports />}
        {adminTab==="marketing" && <AdminMarketing />}
        {!["dashboard","services","clients","pros","reports","marketing"].includes(adminTab) && (
          <div style={{ padding:32 }}>
            <h1 style={{ fontSize:24, fontWeight:800, color:text, marginBottom:8 }}>
              {{"cats":"Categorías","coverage":"Cobertura","finance":"Finanzas","support":"Soporte","settings":"Configuración"}[adminTab]||adminTab}
            </h1>
            <EmptyState icon="🏗️" title="En construcción" desc="Este módulo estará disponible próximamente." />
          </div>
        )}
      </div>
    </div>
  );

  const AdminDashboard = () => (
    <div style={{ padding:28 }} className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:26, fontWeight:900, color:text }}>Dashboard</h1>
          <div style={{ fontSize:13, color:sub }}>09/05/2024 – 31/05/2024</div>
        </div>
        <button className="btn-primary" style={{ fontSize:13, padding:"10px 20px" }}>↓ Exportar</button>
      </div>
      {/* KPIs */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:16, marginBottom:24 }}>
        {[
          ["1,248","Servicios","↑ +12%","#3B82F6","📋"],
          ["842","Profesionales","↑ +8%","#8B5CF6","🔧"],
          ["527","Clientes","↑ +15%","#22C55E","👥"],
          ["$28,450","Ingresos","↑ +19%","#F47A20","💰"],
        ].map(([v,l,chg,c,ico])=>(
          <div key={l} className="card" style={{ borderTop:`3px solid ${c}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <div style={{ fontSize:11, color:sub, fontWeight:600, marginBottom:6 }}>{l.toUpperCase()}</div>
                <div style={{ fontSize:28, fontWeight:900, color:text }}>{v}</div>
              </div>
              <div style={{ fontSize:24 }}>{ico}</div>
            </div>
            <div style={{ fontSize:13, color:T.success, fontWeight:600, marginTop:8 }}>{chg} <span style={{ color:sub, fontWeight:400 }}>vs mes anterior</span></div>
          </div>
        ))}
      </div>
      {/* Charts area */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
        {/* Servicios por día - bar chart */}
        <div className="card">
          <div style={{ fontWeight:700, color:text, marginBottom:16 }}>Servicios por día</div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:4, height:80 }}>
            {[40,65,55,80,70,90,75,85,60,95,88,72].map((v,i)=>(
              <div key={i} style={{ flex:1, height:`${v}%`, background:i===11?T.orange:`linear-gradient(180deg,${T.blue},${T.dark})`, borderRadius:"3px 3px 0 0", transition:"all 0.3s", opacity:0.8+i*0.02 }} />
            ))}
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:6 }}>
            {["L","M","X","J","V","S","D","L","M","X","J","V"].map((d,i)=>(
              <div key={i} style={{ flex:1, textAlign:"center", fontSize:9, color:sub }}>{d}</div>
            ))}
          </div>
        </div>
        {/* Servicios por categoría - donut mock */}
        <div className="card">
          <div style={{ fontWeight:700, color:text, marginBottom:12 }}>Por categoría</div>
          {[["Electricidad","#F59E0B",28],["Plomería","#3B82F6",22],["Limpieza","#22C55E",18],["Carpintería","#8B5CF6",14],["Otros","#6B7280",18]].map(([l,c,pct])=>(
            <div key={l} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
              <div style={{ width:10, height:10, borderRadius:"50%", background:c, flexShrink:0 }} />
              <span style={{ flex:1, fontSize:12, color:text }}>{l}</span>
              <div style={{ width:80, height:6, borderRadius:3, background:border, overflow:"hidden" }}>
                <div style={{ width:`${pct}%`, height:"100%", background:c, borderRadius:3 }} />
              </div>
              <span style={{ fontSize:12, color:sub, width:30, textAlign:"right" }}>{pct}%</span>
            </div>
          ))}
        </div>
      </div>
      {/* Recent services */}
      <div className="card" style={{ marginBottom:24 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
          <div style={{ fontWeight:700, color:text, fontSize:16 }}>Servicios recientes</div>
          <button style={{ color:T.orange, background:"none", border:"none", fontWeight:600, fontSize:13, cursor:"pointer" }}>Ver todos</button>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead>
              <tr style={{ borderBottom:`1px solid ${border}` }}>
                {["ID","Servicio","Cliente","Profesional","Estado","Fecha","Precio"].map(h=>(
                  <th key={h} style={{ textAlign:"left", padding:"8px 12px", color:sub, fontWeight:600, fontSize:12, whiteSpace:"nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADMIN_SERVICES.map(s=>(
                <tr key={s.id} style={{ borderBottom:`1px solid ${border}` }}>
                  <td style={{ padding:"10px 12px", color:T.orange, fontWeight:600 }}>{s.id}</td>
                  <td style={{ padding:"10px 12px", color:text, fontWeight:500 }}>{s.type}</td>
                  <td style={{ padding:"10px 12px", color:sub }}>{s.client}</td>
                  <td style={{ padding:"10px 12px", color:sub }}>{s.pro}</td>
                  <td style={{ padding:"10px 12px" }}><Badge label={s.status} color={statusColor(s.status)} /></td>
                  <td style={{ padding:"10px 12px", color:sub }}>{s.date}</td>
                  <td style={{ padding:"10px 12px", color:T.orange, fontWeight:700 }}>{s.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Online pros */}
      <div className="card">
        <div style={{ fontWeight:700, color:text, marginBottom:12 }}>Profesionales activos</div>
        {PROFESSIONALS.slice(0,4).map(p=>(
          <div key={p.id} style={{ display:"flex", gap:10, alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${border}` }}>
            <Avatar initials={p.avatar} size={36} />
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:600, color:text, fontSize:14 }}>{p.name}</div>
              <div style={{ fontSize:12, color:sub }}>{p.specialty} · {p.city}</div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:6, background:T.success+"22", padding:"4px 10px", borderRadius:20 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:T.success }} />
              <span style={{ fontSize:11, color:T.success, fontWeight:600 }}>En línea</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const AdminServices = () => (
    <div style={{ padding:28 }} className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:24 }}>
        <h1 style={{ fontSize:24, fontWeight:800, color:text }}>Gestión de servicios</h1>
        <button className="btn-primary" style={{ fontSize:13 }} onClick={()=>toast("Nuevo servicio creado")}>+ Nuevo servicio</button>
      </div>
      {/* Filters */}
      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
        {["Todos","En progreso","Asignado","Completado","Pendiente"].map((f,i)=>(
          <button key={f} style={{ padding:"6px 14px", borderRadius:20, border:`1px solid ${i===0?T.orange:border}`, background:i===0?T.orange+"22":"transparent", color:i===0?T.orange:text, fontSize:13, fontWeight:600, cursor:"pointer" }}>{f}</button>
        ))}
      </div>
      <div className="card">
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead>
              <tr style={{ borderBottom:`2px solid ${border}` }}>
                {["ID","Tipo de Servicio","Cliente","Profesional","Estado","Fecha","Precio","Acción"].map(h=>(
                  <th key={h} style={{ textAlign:"left", padding:"10px 12px", color:sub, fontWeight:700, fontSize:12, whiteSpace:"nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADMIN_SERVICES.map(s=>(
                <tr key={s.id} style={{ borderBottom:`1px solid ${border}` }}>
                  <td style={{ padding:"12px", color:T.orange, fontWeight:700 }}>{s.id}</td>
                  <td style={{ padding:"12px", color:text, fontWeight:500 }}>{s.type}</td>
                  <td style={{ padding:"12px", color:sub }}>{s.client}</td>
                  <td style={{ padding:"12px", color:sub }}>{s.pro}</td>
                  <td style={{ padding:"12px" }}><Badge label={s.status} color={statusColor(s.status)} /></td>
                  <td style={{ padding:"12px", color:sub, whiteSpace:"nowrap" }}>{s.date}</td>
                  <td style={{ padding:"12px", color:T.orange, fontWeight:700 }}>{s.price}</td>
                  <td style={{ padding:"12px" }}>
                    <button style={{ background:"none", border:`1px solid ${border}`, color:text, padding:"4px 10px", borderRadius:8, cursor:"pointer", fontSize:12 }} onClick={()=>toast("Servicio actualizado")}>Ver</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:16, paddingTop:16, borderTop:`1px solid ${border}` }}>
          <span style={{ fontSize:13, color:sub }}>Mostrando 6 de 1,248 servicios</span>
          <div style={{ display:"flex", gap:4 }}>
            {[1,2,3,"...",45].map((p,i)=>(
              <button key={i} style={{ width:32, height:32, borderRadius:8, border:`1px solid ${i===0?T.orange:border}`, background:i===0?T.orange:"transparent", color:i===0?"#fff":text, fontSize:13, cursor:"pointer" }}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const AdminUsers = ({ type }) => (
    <div style={{ padding:28 }} className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:24 }}>
        <h1 style={{ fontSize:24, fontWeight:800, color:text }}>{type==="clients"?"Clientes":"Profesionales"}</h1>
        <button className="btn-primary" style={{ fontSize:13 }} onClick={()=>toast("Registro creado")}>+ Agregar</button>
      </div>
      <div className="card">
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead>
              <tr style={{ borderBottom:`2px solid ${border}` }}>
                {["Nombre","Email","Ciudad","Servicios","Estado","Acción"].map(h=>(
                  <th key={h} style={{ textAlign:"left", padding:"10px 12px", color:sub, fontWeight:700, fontSize:12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PROFESSIONALS.map(p=>(
                <tr key={p.id} style={{ borderBottom:`1px solid ${border}` }}>
                  <td style={{ padding:"12px" }}>
                    <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                      <Avatar initials={p.avatar} size={32} />
                      <div>
                        <div style={{ fontWeight:600, color:text }}>{p.name}</div>
                        <div style={{ fontSize:11, color:sub }}>{p.specialty}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:"12px", color:sub }}>{p.avatar.toLowerCase()}@email.com</td>
                  <td style={{ padding:"12px", color:sub }}>{p.city}</td>
                  <td style={{ padding:"12px", color:text, fontWeight:600 }}>{p.services}</td>
                  <td style={{ padding:"12px" }}><Badge label={p.badge} color={p.badge==="Top"?T.orange:T.success} /></td>
                  <td style={{ padding:"12px" }}>
                    <button style={{ background:"none", border:`1px solid ${border}`, color:text, padding:"4px 10px", borderRadius:8, cursor:"pointer", fontSize:12, marginRight:4 }}>Ver</button>
                    <button style={{ background:"none", border:`1px solid ${T.danger}44`, color:T.danger, padding:"4px 10px", borderRadius:8, cursor:"pointer", fontSize:12 }}>✕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const AdminReports = () => (
    <div style={{ padding:28 }} className="fade-in">
      <h1 style={{ fontSize:24, fontWeight:800, color:text, marginBottom:24 }}>Reportes</h1>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16, marginBottom:24 }}>
        {[
          { icon:"📊", title:"Servicios por categoría", desc:"Distribución por tipo" },
          { icon:"📍", title:"Servicios por ciudad", desc:"Cobertura geográfica" },
          { icon:"⏱", title:"Tiempo de respuesta", desc:"Promedio por ciudad" },
          { icon:"⭐", title:"Profesionales top", desc:"Ranking por calificación" },
          { icon:"🔄", title:"Clientes frecuentes", desc:"Retención y fidelidad" },
        ].map(r=>(
          <div key={r.title} className="card" style={{ cursor:"pointer", textAlign:"center", padding:"24px 16px" }} onClick={()=>toast("Reporte generado")}>
            <div style={{ fontSize:36, marginBottom:12 }}>{r.icon}</div>
            <div style={{ fontWeight:700, color:text, marginBottom:4 }}>{r.title}</div>
            <div style={{ fontSize:12, color:sub }}>{r.desc}</div>
          </div>
        ))}
      </div>
      {/* Ingresos table */}
      <div className="card">
        <div style={{ fontWeight:700, color:text, marginBottom:16 }}>Ingresos por mes</div>
        <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:120, marginBottom:12 }}>
          {[65,80,70,90,75,95,88,72,85,92,78,100].map((v,i)=>(
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
              <div style={{ width:"100%", height:`${v}%`, background:i===11?T.orange:`linear-gradient(180deg,${T.blue}cc,${T.dark}cc)`, borderRadius:"4px 4px 0 0" }} />
            </div>
          ))}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between" }}>
          {["E","F","M","A","M","J","J","A","S","O","N","D"].map((m,i)=>(
            <div key={i} style={{ flex:1, textAlign:"center", fontSize:10, color:sub }}>{m}</div>
          ))}
        </div>
      </div>
    </div>
  );

  const AdminMarketing = () => (
    <div style={{ padding:28 }} className="fade-in">
      <h1 style={{ fontSize:24, fontWeight:800, color:text, marginBottom:24 }}>Marketing</h1>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
        {[
          { icon:"🎁", title:"Promociones", desc:"Crea y gestiona descuentos", count:"3 activas" },
          { icon:"📣", title:"Campañas", desc:"Email y redes sociales", count:"2 en curso" },
          { icon:"🖼️", title:"Banners", desc:"Banners del home y app", count:"5 banners" },
          { icon:"🔔", title:"Push Notifications", desc:"Notificaciones móviles", count:"1,248 enviadas" },
          { icon:"📧", title:"Email Marketing", desc:"Campañas de correo", count:"847 abiertos" },
          { icon:"💬", title:"WhatsApp", desc:"Mensajes masivos", count:"523 enviados" },
        ].map(m=>(
          <div key={m.title} className="card" style={{ cursor:"pointer" }} onClick={()=>toast(`${m.title} abierto`)}>
            <div style={{ fontSize:32, marginBottom:12 }}>{m.icon}</div>
            <div style={{ fontWeight:700, color:text, marginBottom:4 }}>{m.title}</div>
            <div style={{ fontSize:12, color:sub, marginBottom:8 }}>{m.desc}</div>
            <Badge label={m.count} color={T.orange} />
          </div>
        ))}
      </div>
    </div>
  );

  // ─── CLIENT BOTTOM NAV ────────────────────────────────────────
  const ClientBottomNav = () => (
    <div className="bottom-nav" style={{ maxWidth:480 }}>
      {[["🏠","Inicio","home"],["📋","Servicios","services"],["💬","Mensajes","messages"],["🔔","Notif.","notifications"],["👤","Perfil","profile"]].map(([ico,lbl,id])=>(
        <div key={id} className="nav-item" style={{ position:"relative" }} onClick={()=>changeTab(id)}>
          <span style={{ fontSize:22 }}>{ico}</span>
          {id==="notifications" && showNotifBadge && <div style={{ position:"absolute", top:8, right:"calc(50% - 14px)", width:8, height:8, borderRadius:"50%", background:T.orange }} />}
          {id==="messages" && <div style={{ position:"absolute", top:8, right:"calc(50% - 14px)", width:8, height:8, borderRadius:"50%", background:T.blue }} />}
          <span style={{ fontSize:10, fontWeight:tab===id?700:500, color:tab===id?T.orange:sub, marginTop:2 }}>{lbl}</span>
          {tab===id && <div style={{ position:"absolute", bottom:0, width:24, height:3, borderRadius:"2px 2px 0 0", background:T.orange }} />}
        </div>
      ))}
    </div>
  );

  const ProBottomNav = () => (
    <div className="bottom-nav" style={{ maxWidth:480 }}>
      {[["🏠","Dashboard","dashboard"],["📋","Servicios","services"],["📅","Agenda","agenda"],["💬","Mensajes","msgs"],["👤","Perfil","profile"]].map(([ico,lbl,id])=>(
        <div key={id} className="nav-item" onClick={()=>setProTab(id)}>
          <span style={{ fontSize:22 }}>{ico}</span>
          <span style={{ fontSize:10, fontWeight:proTab===id?700:500, color:proTab===id?T.orange:sub }}>{lbl}</span>
          {proTab===id && <div style={{ position:"absolute", bottom:0, width:24, height:3, borderRadius:"2px 2px 0 0", background:T.orange }} />}
        </div>
      ))}
    </div>
  );

  // ─── RENDER ───────────────────────────────────────────────────
  return (
    <>
      <style>{css}</style>
      <Toast />
      <Switcher />
      <div style={{ maxWidth: mode==="admin" ? "100vw" : 480, margin:"0 auto", position:"relative", minHeight:"100vh", background:bg, fontFamily:"Inter,sans-serif" }}>
        {mode==="landing" && <Landing />}
        {mode==="client" && (
          <>
            <ClientApp />
            {flowStep===0 && !selectedPro && !activeService && <ClientBottomNav />}
          </>
        )}
        {mode==="pro" && <ProApp />}
        {mode==="admin" && <AdminPanel />}
      </div>
    </>
  );
}
