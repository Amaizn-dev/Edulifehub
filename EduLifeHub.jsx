import { useState, useEffect, useRef, createContext, useContext } from "react";

// ─── THEMES ───────────────────────────────────────────────────────────────────
const THEMES = {
  dark:     { bg:"#0A0E1A",bgCard:"#111827",bgCardAlt:"#161D2E",primary:"#4F8EF7",primaryLight:"#7BAEFF",accent:"#F7A84F",accentGreen:"#4FEDB5",accentPurple:"#A78BFA",accentRed:"#F77070",text:"#F0F4FF",textMuted:"#8A9BBE",textDim:"#4B5A7A",border:"#1E2A42",borderLight:"#2A3A5C",navBg:"#0D1525",name:"dark" },
  light:    { bg:"#F4F6FB",bgCard:"#FFFFFF",bgCardAlt:"#EEF1F8",primary:"#3A7BED",primaryLight:"#5B9BFF",accent:"#E8900A",accentGreen:"#18B880",accentPurple:"#7C5CDB",accentRed:"#E84F4F",text:"#0D1525",textMuted:"#5A6A8A",textDim:"#9AAAC4",border:"#DCE3F0",borderLight:"#C8D3E8",navBg:"#FFFFFF",name:"light" },
  midnight: { bg:"#070B14",bgCard:"#0D1120",bgCardAlt:"#101520",primary:"#7B5EF8",primaryLight:"#9C82FF",accent:"#FF7B54",accentGreen:"#3EDBA8",accentPurple:"#CF9FFF",accentRed:"#FF5C5C",text:"#E8EEFF",textMuted:"#7A85AA",textDim:"#3A4560",border:"#171D30",borderLight:"#202840",navBg:"#08090F",name:"midnight" },
  forest:   { bg:"#0B140E",bgCard:"#111A13",bgCardAlt:"#141E16",primary:"#4ADE80",primaryLight:"#86EFAC",accent:"#FBD07C",accentGreen:"#34D399",accentPurple:"#A78BFA",accentRed:"#F87171",text:"#E8F5EB",textMuted:"#7AAB80",textDim:"#3A6040",border:"#1A2B1C",borderLight:"#253D28",navBg:"#080F0A",name:"forest" },
};
const ACCENT_COLORS = {
  Blue:  { primary:"#4F8EF7",primaryLight:"#7BAEFF" },
  Purple:{ primary:"#A78BFA",primaryLight:"#C4B5FD" },
  Green: { primary:"#4FEDB5",primaryLight:"#86F5D0" },
  Orange:{ primary:"#F7A84F",primaryLight:"#FBC97F" },
  Rose:  { primary:"#F77070",primaryLight:"#FCA5A5" },
};
const FONTS = { Sora:"'Sora',sans-serif", Nunito:"'Nunito',sans-serif", Poppins:"'Poppins',sans-serif", Inter:"'Inter',sans-serif" };

const Ctx = createContext(null);
const useApp = () => useContext(Ctx);
const DEFAULT = {
  themeName:"dark",accentColor:"Blue",fontFamily:"Sora",fontSize:"medium",
  notifClassReminders:true,notifShuttleAlerts:true,notifPowerAlerts:true,
  notifStudyGroups:false,notifWeather:true,notifLeaveTime:true,
  defaultTransport:"shuttle",showCrowdLevel:true,
  compactMode:false,show24h:false,showWeather:true,
  shareLocation:true,shareStudyStatus:true,
  name:"Chidi",level:"300L",dept:"Computer Engineering",hostel:"Block C",university:"UniCampus",
};

// ─── ICONS ────────────────────────────────────────────────────────────────────
const IP = {
  home:<><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
  map:<><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></>,
  calendar:<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
  users:<><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
  bot:<><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/><line x1="12" y1="3" x2="12" y2="5"/></>,
  settings:<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
  bell:<><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
  bus:<><rect x="1" y="6" width="22" height="13" rx="2"/><path d="M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="1" y1="11" x2="23" y2="11"/><circle cx="7" cy="19" r="1"/><circle cx="17" cy="19" r="1"/></>,
  zap:<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
  droplet:<path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>,
  cloud:<path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/>,
  navigation:<polygon points="3 11 22 2 13 21 11 13 3 11"/>,
  clock:<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  pin:<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
  send:<><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
  trending:<><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
  wifi:<><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 6 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></>,
  chevron:<polyline points="9 18 15 12 9 6"/>,
  chevronLeft:<polyline points="15 18 9 12 15 6"/>,
  search:<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
  plus:<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
  atm:<><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
  palette:<><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z"/></>,
  shield:<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
  user:<><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
  edit:<><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
  logout:<><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
  check:<polyline points="20 6 9 17 4 12"/>,
  info:<><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
  arrowRight:<><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
  graduationCap:<><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
  mapPin:<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
  bookOpen:<><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></>,
  smartphone:<><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>,
  star:null,
};

function Icon({ name, size=20, color }) {
  const ctx = useApp();
  const c = color||(ctx?ctx.theme.text:"#fff");
  if (name==="star") return <span style={{display:"inline-flex",alignItems:"center"}}><svg width={size} height={size} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>;
  const isBotFill = name==="bot";
  return (
    <span style={{display:"inline-flex",alignItems:"center"}}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {IP[name]}{isBotFill&&<><circle cx="9" cy="16" r="1" fill={c}/><circle cx="15" cy="16" r="1" fill={c}/></>}
      </svg>
    </span>
  );
}

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function Badge({children,color,bg}){const{theme}=useApp();const c=color||theme.primary;return<span style={{background:bg||`${c}20`,color:c,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20,letterSpacing:0.5,border:`1px solid ${c}33`}}>{children}</span>;}
function Card({children,style={},onClick}){const{theme}=useApp();return<div onClick={onClick} style={{background:theme.bgCard,border:`1px solid ${theme.border}`,borderRadius:20,padding:"16px 18px",position:"relative",overflow:"hidden",cursor:onClick?"pointer":"default",transition:"transform 0.15s",...style}} onMouseEnter={e=>onClick&&(e.currentTarget.style.transform="scale(1.01)")} onMouseLeave={e=>onClick&&(e.currentTarget.style.transform="scale(1)")}>{children}</div>;}
function Toggle({value,onChange}){const{theme}=useApp();return<div onClick={()=>onChange(!value)} style={{width:46,height:26,borderRadius:99,cursor:"pointer",background:value?theme.primary:theme.border,position:"relative",transition:"background 0.2s",flexShrink:0}}><div style={{position:"absolute",top:3,left:value?23:3,width:20,height:20,borderRadius:"50%",background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px #0004"}}/></div>;}
function ProgressBar({value,color,height=4}){const{theme}=useApp();const c=color||theme.primary;return<div style={{background:theme.border,borderRadius:99,height,overflow:"hidden"}}><div style={{width:`${value}%`,height:"100%",background:`linear-gradient(90deg,${c},${c}CC)`,borderRadius:99,transition:"width 0.8s cubic-bezier(.4,0,.2,1)"}}/></div>;}
function Avatar({initials,color,size=36}){const{theme}=useApp();const c=color||theme.primary;return<div style={{width:size,height:size,borderRadius:"50%",background:`${c}25`,border:`2px solid ${c}50`,display:"flex",alignItems:"center",justifyContent:"center",color:c,fontWeight:700,fontSize:size*0.33,flexShrink:0}}>{initials}</div>;}
function StatPill({icon,label,value,color}){const{theme}=useApp();return<div style={{display:"flex",alignItems:"center",gap:8,background:`${color}15`,border:`1px solid ${color}30`,borderRadius:14,padding:"10px 14px",flex:1}}><Icon name={icon} size={16} color={color}/><div><div style={{color,fontWeight:700,fontSize:15}}>{value}</div><div style={{color:theme.textMuted,fontSize:10,marginTop:1}}>{label}</div></div></div>;}

function MapBg(){
  const{theme}=useApp();
  return(
    <div style={{width:"100%",height:200,borderRadius:16,background:theme.name==="light"?"linear-gradient(145deg,#E8EFF8,#D8E5F5)":"linear-gradient(145deg,#0D1A2E,#101E35,#0A1828)",border:`1px solid ${theme.borderLight}`,position:"relative",overflow:"hidden"}}>
      {[...Array(8)].map((_,i)=><div key={i} style={{position:"absolute",left:`${i*14}%`,top:0,bottom:0,width:1,background:`${theme.primary}12`}}/>)}
      {[...Array(6)].map((_,i)=><div key={i} style={{position:"absolute",top:`${i*17}%`,left:0,right:0,height:1,background:`${theme.primary}12`}}/>)}
      <svg style={{position:"absolute",inset:0}} width="100%" height="100%">
        <path d="M0 100 Q80 80 160 100 T320 100" stroke={`${theme.primary}25`} strokeWidth="8" fill="none"/>
        <path d="M80 0 L100 200" stroke={`${theme.primary}20`} strokeWidth="6"/>
        <path d="M200 0 L190 200" stroke={`${theme.primary}20`} strokeWidth="6"/>
        <rect x="20" y="20" width="40" height="30" rx="3" fill={`${theme.primary}15`} stroke={`${theme.primary}30`} strokeWidth="1"/>
        <rect x="130" y="40" width="50" height="40" rx="3" fill={`${theme.primary}10`} stroke={`${theme.primary}25`} strokeWidth="1"/>
        <rect x="250" y="15" width="35" height="25" rx="3" fill={`${theme.accentPurple}15`} stroke={`${theme.accentPurple}30`} strokeWidth="1"/>
        <rect x="310" y="50" width="60" height="50" rx="3" fill={`${theme.primary}10`} stroke={`${theme.primary}20`} strokeWidth="1"/>
      </svg>
      <div style={{position:"absolute",top:"40%",left:"44%",transform:"translate(-50%,-50%)"}}>
        <div style={{width:28,height:28,borderRadius:"50% 50% 50% 0",transform:"rotate(-45deg)",background:`linear-gradient(135deg,${theme.primary},${theme.primaryLight})`,boxShadow:`0 0 20px ${theme.primary}70`,display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{transform:"rotate(45deg)",width:8,height:8,borderRadius:"50%",background:"#fff"}}/></div>
        <div style={{position:"absolute",bottom:-24,left:"50%",transform:"translateX(-50%)",background:theme.primary,color:"#fff",fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:6,whiteSpace:"nowrap"}}>You are here</div>
      </div>
      {[{top:"25%",left:"22%",color:theme.accent,label:"ATM"},{top:"60%",left:"72%",color:theme.accentGreen,label:"Clinic"},{top:"20%",left:"68%",color:theme.accentPurple,label:"Cyber"}].map((p,i)=>(
        <div key={i} style={{position:"absolute",top:p.top,left:p.left}}>
          <div style={{width:22,height:22,borderRadius:"50%",background:`${p.color}25`,border:`2px solid ${p.color}`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 0 10px ${p.color}50`}}><div style={{width:6,height:6,borderRadius:"50%",background:p.color}}/></div>
          <div style={{position:"absolute",top:-18,left:"50%",transform:"translateX(-50%)",background:`${p.color}20`,color:p.color,fontSize:8,fontWeight:700,padding:"2px 5px",borderRadius:4,whiteSpace:"nowrap",border:`1px solid ${p.color}40`}}>{p.label}</div>
        </div>
      ))}
      <div style={{position:"absolute",bottom:10,right:12,background:"rgba(10,14,26,0.8)",borderRadius:10,padding:"4px 10px",fontSize:10,color:"#8A9BBE",backdropFilter:"blur(8px)",border:"1px solid #1E2A42"}}>🏫 UniCampus Map</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ─── SPLASH SCREEN ───────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
function SplashScreen({ onFinish }) {
  const [phase, setPhase] = useState(0);
  // phase 0 = logo entrance  1 = text entrance  2 = cta entrance  3 = exit

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 1400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleGetStarted = () => {
    setPhase(3);
    setTimeout(onFinish, 700);
  };

  const features = [
    { icon: "mapPin",    label: "Smart Navigation"   },
    { icon: "bus",       label: "Shuttle Tracker"     },
    { icon: "bookOpen",  label: "Study Planner"       },
    { icon: "users",     label: "Collab Groups"       },
    { icon: "bot",       label: "AI Companion"        },
    { icon: "zap",       label: "Campus Alerts"       },
  ];

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:1000,
      background:"#060A14",
      display:"flex", flexDirection:"column", alignItems:"center",
      justifyContent:"space-between",
      padding:"0 28px 48px",
      overflow:"hidden",
      opacity: phase===3 ? 0 : 1,
      transition: "opacity 0.6s ease",
    }}>

      {/* ── Animated background mesh ── */}
      <div style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}>
        {/* large blobs */}
        <div style={{position:"absolute",top:"-18%",left:"-20%",width:380,height:380,borderRadius:"50%",background:"radial-gradient(circle,#4F8EF730 0%,transparent 70%)",animation:"blobFloat1 8s ease-in-out infinite"}}/>
        <div style={{position:"absolute",bottom:"-10%",right:"-15%",width:340,height:340,borderRadius:"50%",background:"radial-gradient(circle,#A78BFA25 0%,transparent 70%)",animation:"blobFloat2 10s ease-in-out infinite"}}/>
        <div style={{position:"absolute",top:"40%",right:"-20%",width:280,height:280,borderRadius:"50%",background:"radial-gradient(circle,#4FEDB520 0%,transparent 70%)",animation:"blobFloat3 12s ease-in-out infinite"}}/>
        {/* grid */}
        <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.15}} viewBox="0 0 430 900" preserveAspectRatio="none">
          {[...Array(10)].map((_,i)=><line key={i} x1={i*48} y1="0" x2={i*48} y2="900" stroke="#4F8EF7" strokeWidth="0.5"/>)}
          {[...Array(20)].map((_,i)=><line key={i} x1="0" y1={i*48} x2="430" y2={i*48} stroke="#4F8EF7" strokeWidth="0.5"/>)}
        </svg>
        {/* floating dots */}
        {[...Array(20)].map((_,i)=>(
          <div key={i} style={{
            position:"absolute",
            left:`${10+i*4.2}%`, top:`${5+((i*37)%88)}%`,
            width: i%3===0?4:i%3===1?3:2,
            height: i%3===0?4:i%3===1?3:2,
            borderRadius:"50%",
            background: i%4===0?"#4F8EF7":i%4===1?"#A78BFA":i%4===2?"#4FEDB5":"#F7A84F",
            opacity: 0.3+((i*7)%5)*0.08,
            animation:`twinkle ${2+(i%4)*0.8}s ease-in-out ${(i*0.18)%2}s infinite`,
          }}/>
        ))}
      </div>

      {/* ── Top spacer ── */}
      <div style={{flex:1}}/>

      {/* ── LOGO AREA ── */}
      <div style={{
        display:"flex", flexDirection:"column", alignItems:"center", gap:0,
        opacity: phase>=0?1:0, transform: phase>=0?"translateY(0)":"translateY(40px)",
        transition:"opacity 0.8s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1)",
      }}>
        {/* Icon mark */}
        <div style={{
          position:"relative", marginBottom:28,
          opacity: phase>=0?1:0, transform: phase>=0?"scale(1)":"scale(0.4)",
          transition:"opacity 0.9s cubic-bezier(.22,1,.36,1), transform 0.9s cubic-bezier(.22,1,.36,1)",
        }}>
          {/* outer ring glow */}
          <div style={{position:"absolute",inset:-16,borderRadius:"50%",background:"radial-gradient(circle,#4F8EF740 0%,transparent 70%)",animation:"pulseGlow 2.5s ease-in-out infinite"}}/>
          {/* ring */}
          <div style={{position:"absolute",inset:-8,borderRadius:"50%",border:"1.5px solid #4F8EF730",animation:"spinSlow 12s linear infinite"}}/>
          <div style={{position:"absolute",inset:-4,borderRadius:"50%",border:"1px solid #4F8EF720",animation:"spinSlow 8s linear infinite reverse"}}/>
          {/* main circle */}
          <div style={{
            width:100, height:100, borderRadius:"50%",
            background:"linear-gradient(135deg,#1A2E50 0%,#0F1E3A 100%)",
            border:"2px solid #4F8EF740",
            boxShadow:"0 0 60px #4F8EF760, inset 0 0 30px #4F8EF715",
            display:"flex", alignItems:"center", justifyContent:"center",
            position:"relative",
          }}>
            {/* cap icon */}
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#4F8EF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
            {/* corner dots */}
            {[{top:6,left:6,c:"#4FEDB5"},{top:6,right:6,c:"#F7A84F"},{bottom:6,left:6,c:"#A78BFA"},{bottom:6,right:6,c:"#4F8EF7"}].map((d,i)=>(
              <div key={i} style={{position:"absolute",top:d.top,bottom:d.bottom,left:d.left,right:d.right,width:7,height:7,borderRadius:"50%",background:d.c,boxShadow:`0 0 8px ${d.c}`,animation:`twinkle ${1.5+i*0.4}s ease-in-out ${i*0.3}s infinite`}}/>
            ))}
          </div>
        </div>

        {/* App name */}
        <div style={{
          textAlign:"center",
          opacity: phase>=1?1:0, transform: phase>=1?"translateY(0)":"translateY(24px)",
          transition:"opacity 0.7s 0.1s cubic-bezier(.22,1,.36,1), transform 0.7s 0.1s cubic-bezier(.22,1,.36,1)",
        }}>
          <div style={{
            fontSize:38, fontWeight:800, letterSpacing:-1.5, lineHeight:1.1,
            color:"#F0F4FF",
            textShadow:"0 0 40px #4F8EF760",
          }}>
            <span style={{color:"#4F8EF7"}}>Edu</span>
            <span style={{color:"#F0F4FF"}}>Life</span>
            <span style={{
              display:"inline-block", marginLeft:8,
              background:"linear-gradient(135deg,#4F8EF7,#A78BFA)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
              backgroundClip:"text",
            }}>Hub</span>
          </div>
          <div style={{
            fontSize:14, color:"#8A9BBE", marginTop:10, letterSpacing:2.5,
            textTransform:"uppercase", fontWeight:500,
          }}>
            The Smart Campus Manager
          </div>
          {/* divider */}
          <div style={{display:"flex",alignItems:"center",gap:10,marginTop:16,justifyContent:"center"}}>
            <div style={{width:32,height:1,background:"linear-gradient(90deg,transparent,#4F8EF750)"}}/>
            <div style={{width:6,height:6,borderRadius:"50%",background:"#4F8EF7",boxShadow:"0 0 8px #4F8EF7"}}/>
            <div style={{width:32,height:1,background:"linear-gradient(90deg,#4F8EF750,transparent)"}}/>
          </div>
        </div>
      </div>

      <div style={{flex:1}}/>

      {/* ── Feature pills grid ── */}
      <div style={{
        width:"100%", marginBottom:36,
        opacity: phase>=2?1:0, transform: phase>=2?"translateY(0)":"translateY(30px)",
        transition:"opacity 0.6s 0.1s ease, transform 0.6s 0.1s ease",
      }}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
          {features.map((f,i)=>(
            <div key={i} style={{
              display:"flex", alignItems:"center", gap:8,
              background:"rgba(79,142,247,0.07)",
              border:"1px solid rgba(79,142,247,0.18)",
              borderRadius:14, padding:"10px 12px",
              opacity: phase>=2?1:0, transform: phase>=2?"translateY(0)":"translateY(20px)",
              transition:`opacity 0.5s ${0.05*i}s ease, transform 0.5s ${0.05*i}s ease`,
            }}>
              <Icon name={f.icon} size={15} color="#4F8EF7"/>
              <span style={{fontSize:11,color:"#8A9BBE",fontWeight:600,lineHeight:1.2}}>{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA button ── */}
      <div style={{
        width:"100%",
        opacity: phase>=2?1:0, transform: phase>=2?"translateY(0)":"translateY(20px)",
        transition:"opacity 0.6s 0.3s ease, transform 0.6s 0.3s ease",
      }}>
        <button
          onClick={handleGetStarted}
          style={{
            width:"100%", padding:"18px 24px",
            borderRadius:20, border:"none", cursor:"pointer",
            background:"linear-gradient(135deg,#4F8EF7 0%,#7B5EF8 100%)",
            boxShadow:"0 8px 40px #4F8EF760",
            display:"flex", alignItems:"center", justifyContent:"center", gap:12,
            transition:"transform 0.15s, box-shadow 0.15s",
            position:"relative", overflow:"hidden",
          }}
          onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.02)";e.currentTarget.style.boxShadow="0 12px 50px #4F8EF780";}}
          onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 8px 40px #4F8EF760";}}
          onMouseDown={e=>e.currentTarget.style.transform="scale(0.98)"}
          onMouseUp={e=>e.currentTarget.style.transform="scale(1.02)"}
        >
          {/* shimmer overlay */}
          <div style={{position:"absolute",inset:0,background:"linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.12) 50%,transparent 60%)",animation:"shimmer 2.5s ease-in-out infinite"}}/>
          <span style={{fontSize:17,fontWeight:800,color:"#fff",letterSpacing:0.3}}>Get Started</span>
          <div style={{width:34,height:34,borderRadius:"50%",background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Icon name="arrowRight" size={18} color="#fff"/>
          </div>
        </button>
        <p style={{textAlign:"center",fontSize:11,color:"#4B5A7A",marginTop:14,letterSpacing:0.3}}>
          Built by Tech Force · UniCampus 2026
        </p>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ─── MAIN APP SCREENS ────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════

function HomeScreen({ setTab }) {
  const { theme, settings } = useApp();
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t=setInterval(()=>setTime(new Date()),1000); return()=>clearInterval(t); },[]);
  const hrs = settings.show24h?time.getHours().toString().padStart(2,"0"):((time.getHours()%12)||12).toString().padStart(2,"0");
  const mins = time.getMinutes().toString().padStart(2,"0");
  const ampm = settings.show24h?"":time.getHours()<12?" AM":" PM";
  const day = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][time.getDay()];
  const schedule = [
    {time:"08:00",subject:"Data Structures",room:"LT 3",status:"next",color:theme.primary},
    {time:"10:00",subject:"Engineering Maths",room:"AUD 1",status:"soon",color:theme.accentPurple},
    {time:"12:00",subject:"Technical Writing",room:"SS 204",status:"",color:theme.accentGreen},
  ];
  const allAlerts = [
    {icon:"zap",text:"Power outage in Hostel B – 2 hrs",color:theme.accent,time:"Now",key:"notifPowerAlerts"},
    {icon:"droplet",text:"Water supply restored – Hall 4",color:theme.accentGreen,time:"10m",key:"notifPowerAlerts"},
    {icon:"bus",text:"Yayi shuttle delayed ~15 mins",color:theme.accentRed,time:"5m",key:"notifShuttleAlerts"},
  ];
  const alerts = allAlerts.filter(a=>settings[a.key]);
  const g = settings.compactMode?10:16;
  return (
    <div style={{padding:"0 0 100px",background:theme.bg,minHeight:"100vh"}}>
      <div style={{padding:"54px 20px 20px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:12,color:theme.textMuted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:4}}>{day}, {time.toLocaleDateString("en",{month:"short",day:"numeric"})}</div>
            <div style={{fontSize:settings.compactMode?22:28,fontWeight:800,letterSpacing:-0.5,color:theme.text}}>Good {time.getHours()<12?"Morning":time.getHours()<17?"Afternoon":"Evening"} 👋</div>
            <div style={{fontSize:14,color:theme.textMuted,marginTop:4}}>{settings.name}, here's your campus brief</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:28,fontWeight:800,color:theme.primary}}>{hrs}:{mins}{ampm}</div>
            <Badge color={theme.accentGreen}>● ONLINE</Badge>
          </div>
        </div>
        {settings.showWeather&&<div style={{display:"flex",gap:10,marginTop:18}}><StatPill icon="cloud" label="Weather" value="28°C" color={theme.accent}/><StatPill icon="clock" label="Next Class" value="08:00" color={theme.primary}/><StatPill icon="trending" label="Today" value="3 cls" color={theme.accentGreen}/></div>}
      </div>
      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:g}}>
        <div>
          <div style={{fontSize:11,fontWeight:700,color:theme.textMuted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:12}}>Quick Actions</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:10}}>
            {[{icon:"map",label:"Navigate",color:theme.primary,tab:1},{icon:"bus",label:"Shuttle",color:theme.accent,tab:1},{icon:"users",label:"Study",color:theme.accentPurple,tab:3},{icon:"bot",label:"AI Chat",color:theme.accentGreen,tab:4}].map(a=>(
              <button key={a.label} onClick={()=>setTab(a.tab)} style={{background:`${a.color}12`,border:`1px solid ${a.color}30`,borderRadius:16,padding:settings.compactMode?"10px 8px":"14px 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:8,cursor:"pointer",transition:"all 0.15s"}} onMouseEnter={e=>e.currentTarget.style.background=`${a.color}22`} onMouseLeave={e=>e.currentTarget.style.background=`${a.color}12`}>
                <div style={{width:40,height:40,borderRadius:"50%",background:`${a.color}20`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={a.icon} size={18} color={a.color}/></div>
                <span style={{fontSize:11,color:theme.textMuted,fontWeight:600}}>{a.label}</span>
              </button>
            ))}
          </div>
        </div>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}><div style={{fontWeight:700,fontSize:15,color:theme.text}}>Today's Classes</div><Badge>3 Today</Badge></div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {schedule.map((cls,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",borderRadius:14,background:cls.status==="next"?`${cls.color}12`:theme.bgCardAlt,border:`1px solid ${cls.status==="next"?`${cls.color}30`:theme.border}`}}>
                <div style={{width:3,height:36,borderRadius:99,background:cls.color,flexShrink:0}}/>
                <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:theme.text}}>{cls.subject}</div><div style={{color:theme.textMuted,fontSize:11,marginTop:2}}>{cls.room} · {cls.time}</div></div>
                {cls.status==="next"&&<Badge color={cls.color}>NEXT</Badge>}
              </div>
            ))}
          </div>
          <div style={{marginTop:14}}><ProgressBar value={33}/><div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:10,color:theme.textDim}}><span>1 of 3 done</span><span>2 remaining</span></div></div>
        </Card>
        {alerts.length>0&&(
          <Card>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><div style={{fontWeight:700,fontSize:15,color:theme.text}}>Campus Alerts</div><div style={{width:8,height:8,borderRadius:"50%",background:theme.accentRed,boxShadow:`0 0 8px ${theme.accentRed}`,animation:"pulse 1.5s infinite"}}/></div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {alerts.map((a,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",borderRadius:12,background:`${a.color}0A`,border:`1px solid ${a.color}20`}}>
                  <div style={{width:34,height:34,borderRadius:"50%",background:`${a.color}20`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={a.icon} size={15} color={a.color}/></div>
                  <div style={{flex:1,fontSize:12,lineHeight:1.4,color:theme.text}}>{a.text}</div>
                  <div style={{fontSize:10,color:theme.textDim,flexShrink:0}}>{a.time}</div>
                </div>
              ))}
            </div>
          </Card>
        )}
        <Card style={{border:`1px solid ${theme.primary}30`}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><div style={{width:36,height:36,borderRadius:"50%",background:`${theme.primary}25`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="navigation" size={16} color={theme.primary}/></div><div><div style={{fontWeight:700,fontSize:14,color:theme.text}}>Leave Time Advisor</div><div style={{fontSize:11,color:theme.textMuted}}>Next: Data Structures · LT 3</div></div></div>
          <div style={{display:"flex",gap:10}}>
            {[{label:"Walk",time:"22 min",icon:"trending",cost:"Free",color:theme.accentGreen,key:"walk"},{label:"Shuttle",time:"8 min",icon:"bus",cost:"₦100",color:theme.primary,key:"shuttle"},{label:"Bike",time:"12 min",icon:"navigation",cost:"₦150",color:theme.accent,key:"bike"}].map((opt,i)=>(
              <div key={i} style={{flex:1,borderRadius:14,background:settings.defaultTransport===opt.key?`${opt.color}20`:`${opt.color}0A`,border:`1px solid ${settings.defaultTransport===opt.key?`${opt.color}50`:`${opt.color}20`}`,padding:"10px 8px",textAlign:"center"}}>
                <Icon name={opt.icon} size={16} color={opt.color}/>
                <div style={{fontWeight:700,fontSize:13,color:opt.color,marginTop:6}}>{opt.time}</div>
                <div style={{fontSize:10,color:theme.textMuted,marginTop:2}}>{opt.label}</div>
                <div style={{fontSize:10,color:theme.textDim,marginTop:1}}>{opt.cost}</div>
                {settings.defaultTransport===opt.key&&<div style={{fontSize:8,color:opt.color,marginTop:3,fontWeight:700}}>DEFAULT</div>}
              </div>
            ))}
          </div>
          <div style={{marginTop:12,padding:"8px 12px",borderRadius:10,background:`${theme.accentGreen}10`,border:`1px solid ${theme.accentGreen}25`,fontSize:12,color:theme.accentGreen,display:"flex",alignItems:"center",gap:8}}><Icon name="clock" size={13} color={theme.accentGreen}/> Leave by <strong style={{marginLeft:4}}>07:48 AM</strong>&nbsp;to arrive on time</div>
        </Card>
      </div>
    </div>
  );
}

function MapScreen() {
  const{theme,settings}=useApp();
  const[sel,setSel]=useState("All");
  const cats=["All","ATM","Food","Health","Cyber","Market"];
  const services=[{name:"GTBank ATM",type:"ATM",dist:"120m",open:true,color:theme.accent},{name:"Mama Titi Kitchen",type:"Food",dist:"80m",open:true,color:theme.accentGreen},{name:"Campus Pharmacy",type:"Health",dist:"250m",open:true,color:theme.accentRed},{name:"NetZone Cybercafé",type:"Cyber",dist:"340m",open:false,color:theme.primary},{name:"Student Market",type:"Market",dist:"500m",open:true,color:theme.accentPurple}];
  const filtered=sel==="All"?services:services.filter(s=>s.type===sel);
  const shuttles=[{name:"Yayi – Main Gate",eta:"4 min",cap:"Low",color:theme.accentGreen},{name:"Korope – Faculty Loop",eta:"12 min",cap:"High",color:theme.accentRed},{name:"Shuttle B – Hostel",eta:"7 min",cap:"Medium",color:theme.accent}];
  return(
    <div style={{padding:"0 0 100px",background:theme.bg,minHeight:"100vh"}}>
      <div style={{padding:"54px 20px 16px"}}>
        <div style={{fontSize:24,fontWeight:800,color:theme.text,marginBottom:4}}>Campus Map</div>
        <div style={{fontSize:13,color:theme.textMuted}}>Navigate campus & discover services</div>
        <div style={{display:"flex",alignItems:"center",gap:10,marginTop:14,background:theme.bgCard,border:`1px solid ${theme.border}`,borderRadius:14,padding:"10px 14px"}}><Icon name="search" size={16} color={theme.textMuted}/><input placeholder="Search locations, services..." style={{background:"none",border:"none",color:theme.text,fontSize:13,flex:1,outline:"none"}}/></div>
      </div>
      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:16}}>
        <MapBg/>
        <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4}}>{cats.map(c=><button key={c} onClick={()=>setSel(c)} style={{flexShrink:0,padding:"7px 16px",borderRadius:99,background:sel===c?theme.primary:theme.bgCard,color:sel===c?"#fff":theme.textMuted,border:`1px solid ${sel===c?theme.primary:theme.border}`,cursor:"pointer",fontWeight:600,fontSize:12,transition:"all 0.15s"}}>{c}</button>)}</div>
        <div>
          <div style={{fontSize:11,fontWeight:700,color:theme.textMuted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>Nearby Services</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {filtered.map((s,i)=>(
              <Card key={i} style={{padding:"12px 14px"}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:42,height:42,borderRadius:13,background:`${s.color}18`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,border:`1px solid ${s.color}30`}}><Icon name={s.type==="ATM"?"atm":s.type==="Food"?"star":s.type==="Health"?"droplet":s.type==="Cyber"?"wifi":"pin"} size={18} color={s.color}/></div>
                  <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:theme.text}}>{s.name}</div><div style={{fontSize:11,color:theme.textMuted,marginTop:2}}>{s.type} · {s.dist} away</div></div>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}><Badge color={s.open?theme.accentGreen:theme.accentRed}>{s.open?"OPEN":"CLOSED"}</Badge><button style={{background:`${s.color}20`,border:`1px solid ${s.color}40`,color:s.color,fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:8,cursor:"pointer"}}>Navigate</button></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <div style={{fontSize:11,fontWeight:700,color:theme.textMuted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>Live Shuttle Tracker</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {shuttles.map((r,i)=>(
              <Card key={i} style={{border:`1px solid ${r.color}20`,padding:"12px 14px"}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:40,height:40,borderRadius:12,flexShrink:0,background:`${r.color}20`,border:`1px solid ${r.color}40`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="bus" size={18} color={r.color}/></div>
                  <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:theme.text}}>{r.name}</div>{settings.showCrowdLevel&&<div style={{fontSize:11,color:theme.textMuted,marginTop:2}}>Crowd: <span style={{color:r.color}}>{r.cap}</span></div>}</div>
                  <div style={{textAlign:"right"}}><div style={{fontWeight:800,fontSize:18,color:r.color}}>{r.eta}</div><div style={{fontSize:10,color:theme.textDim}}>ETA</div></div>
                </div>
                {settings.showCrowdLevel&&<div style={{marginTop:10}}><ProgressBar value={r.cap==="Low"?25:r.cap==="Medium"?60:85} color={r.color}/></div>}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PlannerScreen(){
  const{theme}=useApp();
  const[activeDay,setActiveDay]=useState(2);
  const days=["Mon","Tue","Wed","Thu","Fri","Sat"];
  const events=[{time:"08:00–10:00",title:"Data Structures",type:"Lecture",venue:"LT 3",color:theme.primary},{time:"10:30–11:30",title:"Study Group – MTH 201",type:"Study",venue:"Library R2",color:theme.accentPurple},{time:"12:00–14:00",title:"Engineering Maths",type:"Lecture",venue:"AUD 1",color:theme.primary},{time:"14:30–15:00",title:"Assignment Deadline",type:"Task",venue:"Online Portal",color:theme.accentRed},{time:"16:00–17:30",title:"Technical Writing",type:"Lecture",venue:"SS 204",color:theme.accentGreen}];
  return(
    <div style={{padding:"0 0 100px",background:theme.bg,minHeight:"100vh"}}>
      <div style={{padding:"54px 20px 16px"}}><div style={{fontSize:24,fontWeight:800,color:theme.text,marginBottom:4}}>Smart Planner</div><div style={{fontSize:13,color:theme.textMuted}}>Your academic schedule & reminders</div></div>
      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:16}}>
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><div style={{fontWeight:700,fontSize:14,color:theme.text}}>March 2026</div><Badge>Week 10</Badge></div>
          <div style={{display:"flex",gap:6}}>{days.map((d,i)=><button key={i} onClick={()=>setActiveDay(i)} style={{flex:1,borderRadius:14,padding:"10px 4px",textAlign:"center",background:activeDay===i?theme.primary:theme.bgCardAlt,border:`1px solid ${activeDay===i?theme.primary:theme.border}`,cursor:"pointer",transition:"all 0.15s"}}><div style={{fontSize:10,color:activeDay===i?"#fff":theme.textMuted,fontWeight:600}}>{d}</div><div style={{fontSize:14,fontWeight:800,color:activeDay===i?"#fff":theme.text,marginTop:4}}>{10+i}</div>{i===2&&<div style={{width:4,height:4,borderRadius:"50%",background:activeDay===i?"#fff":theme.accent,margin:"4px auto 0"}}/>}</button>)}</div>
        </Card>
        <div>
          <div style={{fontSize:11,fontWeight:700,color:theme.textMuted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>Wednesday's Schedule</div>
          <div style={{position:"relative",paddingLeft:24}}>
            <div style={{position:"absolute",left:6,top:10,bottom:10,width:2,background:`linear-gradient(180deg,${theme.primary},${theme.accentPurple}50)`,borderRadius:99}}/>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {events.map((ev,i)=>(
                <div key={i} style={{position:"relative"}}>
                  <div style={{position:"absolute",left:-21,top:16,width:10,height:10,borderRadius:"50%",background:ev.color,border:`2px solid ${theme.bg}`,boxShadow:`0 0 8px ${ev.color}80`}}/>
                  <Card style={{padding:"12px 14px"}}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
                      <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:theme.text}}>{ev.title}</div><div style={{fontSize:11,color:theme.textMuted,marginTop:3}}>{ev.time}</div><div style={{fontSize:11,color:theme.textMuted,marginTop:2}}>{ev.venue}</div></div>
                      <Badge color={ev.color}>{ev.type}</Badge>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollabScreen(){
  const{theme}=useApp();
  const groups=[{name:"MTH 201 Squad",course:"Engineering Maths",members:8,next:"Today 10:30 AM",active:true,color:theme.accentPurple},{name:"CSC 301 Coders",course:"Data Structures",members:5,next:"Thu 2 PM",active:false,color:theme.primary},{name:"EEE Lab Prep",course:"Circuit Theory",members:4,next:"Fri 4 PM",active:false,color:theme.accent}];
  return(
    <div style={{padding:"0 0 100px",background:theme.bg,minHeight:"100vh"}}>
      <div style={{padding:"54px 20px 16px"}}><div style={{fontSize:24,fontWeight:800,color:theme.text,marginBottom:4}}>Study Collab</div><div style={{fontSize:13,color:theme.textMuted}}>Connect, collaborate and grow together</div></div>
      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:16}}>
        <Card style={{border:`1px solid ${theme.accentPurple}35`}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:44,height:44,borderRadius:"50%",background:`${theme.accentPurple}30`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="plus" size={20} color={theme.accentPurple}/></div>
            <div style={{flex:1}}><div style={{fontWeight:700,fontSize:14,color:theme.text}}>Create a Study Group</div><div style={{fontSize:12,color:theme.textMuted,marginTop:2}}>Invite coursemates and collaborate smarter</div></div>
            <Icon name="chevron" size={16} color={theme.accentPurple}/>
          </div>
        </Card>
        <div>
          <div style={{fontSize:11,fontWeight:700,color:theme.textMuted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>My Groups</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {groups.map((g,i)=>(
              <Card key={i} style={{padding:"14px 16px"}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <Avatar initials={g.name.split(" ").map(w=>w[0]).join("").slice(0,2)} color={g.color} size={44}/>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{fontWeight:700,fontSize:14,color:theme.text}}>{g.name}</div>{g.active&&<div style={{width:6,height:6,borderRadius:"50%",background:theme.accentGreen,boxShadow:`0 0 6px ${theme.accentGreen}`}}/>}</div>
                    <div style={{fontSize:11,color:theme.textMuted,marginTop:2}}>{g.course}</div>
                    <div style={{fontSize:11,color:g.active?g.color:theme.textDim,marginTop:3}}>{g.active?"📍 Active now":`Next: ${g.next}`}</div>
                  </div>
                  <div style={{textAlign:"right"}}><div style={{fontSize:12,fontWeight:700,color:g.color}}>{g.members}</div><div style={{fontSize:10,color:theme.textDim}}>members</div></div>
                </div>
                <div style={{display:"flex",marginTop:12,paddingTop:10,borderTop:`1px solid ${theme.border}`,alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex"}}>{["A","B","C","D"].map((m,j)=><div key={j} style={{marginLeft:j>0?-8:0,zIndex:4-j}}><Avatar initials={m} color={g.color} size={26}/></div>)}</div>
                  <button style={{background:`${g.color}20`,border:`1px solid ${g.color}40`,color:g.color,fontWeight:700,fontSize:11,padding:"5px 14px",borderRadius:8,cursor:"pointer"}}>Open Chat</button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AIScreen(){
  const{theme}=useApp();
  const[messages,setMessages]=useState([{from:"ai",text:"Hey! 👋 I'm your EduLife AI companion. Ask me anything about your schedule, campus routes, study tips, or hostel updates."},{from:"user",text:"What time should I leave for my 8AM lecture?"},{from:"ai",text:"Based on your hostel location and current shuttle status, I recommend leaving by 7:42 AM. The Yayi shuttle runs every 10 mins and takes ~6 mins."}]);
  const[input,setInput]=useState("");
  const sugg=["Is the ATM near Faculty open?","Study groups for MTH 201","Power outages today?","Best cafeteria time?"];
  const send=()=>{if(!input.trim())return;const m=input;setInput("");setMessages(p=>[...p,{from:"user",text:m}]);setTimeout(()=>setMessages(p=>[...p,{from:"ai",text:"Processing your request. Based on current campus data, I'll have a smart recommendation shortly! 🎓"}]),800);};
  return(
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 68px)",background:theme.bg}}>
      <div style={{padding:"54px 20px 16px",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:48,height:48,borderRadius:"50%",background:`linear-gradient(135deg,${theme.accentGreen}30,${theme.primary}20)`,border:`2px solid ${theme.accentGreen}50`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="bot" size={22} color={theme.accentGreen}/></div>
          <div><div style={{fontWeight:800,fontSize:16,color:theme.text}}>EduLife AI</div><div style={{fontSize:11,color:theme.accentGreen,marginTop:1}}>● Always here for you</div></div>
          <div style={{marginLeft:"auto"}}><Badge color={theme.accentGreen}>SMART</Badge></div>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"0 16px",display:"flex",flexDirection:"column",gap:12}}>
        {messages.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.from==="user"?"flex-end":"flex-start",alignItems:"flex-end",gap:8}}>
            {m.from==="ai"&&<div style={{width:30,height:30,borderRadius:"50%",flexShrink:0,background:`${theme.accentGreen}20`,border:`1.5px solid ${theme.accentGreen}50`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="bot" size={14} color={theme.accentGreen}/></div>}
            <div style={{maxWidth:"78%",padding:"12px 14px",borderRadius:m.from==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",background:m.from==="user"?`linear-gradient(135deg,${theme.primary},${theme.primaryLight})`:theme.bgCard,border:m.from==="ai"?`1px solid ${theme.border}`:"none",fontSize:13,lineHeight:1.55,color:m.from==="user"?"#fff":theme.text}}>{m.text}</div>
          </div>
        ))}
        <div style={{marginTop:4}}>
          <div style={{fontSize:11,color:theme.textMuted,marginBottom:8,textAlign:"center"}}>Quick questions</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center"}}>{sugg.map((s,i)=><button key={i} onClick={()=>setInput(s)} style={{background:theme.bgCard,border:`1px solid ${theme.border}`,color:theme.textMuted,fontSize:11,padding:"6px 12px",borderRadius:99,cursor:"pointer"}}>{s}</button>)}</div>
        </div>
      </div>
      <div style={{padding:"12px 16px 20px",background:theme.navBg,borderTop:`1px solid ${theme.border}`,flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:10,background:theme.bgCard,border:`1px solid ${theme.border}`,borderRadius:99,padding:"10px 16px"}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask about campus, schedule, routes..." style={{flex:1,background:"none",border:"none",color:theme.text,fontSize:13,outline:"none"}}/>
          <button onClick={send} style={{width:34,height:34,borderRadius:"50%",background:theme.primary,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="send" size={14} color="#fff"/></button>
        </div>
      </div>
    </div>
  );
}

function SettingsScreen(){
  const{theme,settings,updateSetting}=useApp();
  const[section,setSection]=useState(null);
  const[saved,setSaved]=useState(false);
  const flash=()=>{setSaved(true);setTimeout(()=>setSaved(false),1800);};
  const Hdr=({icon,title,color})=><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}><div style={{width:34,height:34,borderRadius:10,background:`${color}20`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name={icon} size={15} color={color}/></div><div style={{fontWeight:700,fontSize:15,color:theme.text}}>{title}</div></div>;
  const Row=({label,sub,children})=><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingBottom:14,marginBottom:14,borderBottom:`1px solid ${theme.border}`}}><div style={{flex:1,paddingRight:12}}><div style={{fontSize:13,fontWeight:600,color:theme.text}}>{label}</div>{sub&&<div style={{fontSize:11,color:theme.textMuted,marginTop:2}}>{sub}</div>}</div>{children}</div>;
  const Chips=({label,sub,opts,value,onChange})=><div style={{paddingBottom:14,marginBottom:14,borderBottom:`1px solid ${theme.border}`}}><div style={{fontSize:13,fontWeight:600,color:theme.text,marginBottom:3}}>{label}</div>{sub&&<div style={{fontSize:11,color:theme.textMuted,marginBottom:10}}>{sub}</div>}<div style={{display:"flex",flexWrap:"wrap",gap:8}}>{opts.map(o=><button key={o.v} onClick={()=>{onChange(o.v);flash();}} style={{padding:"6px 14px",borderRadius:99,fontSize:12,fontWeight:600,cursor:"pointer",background:value===o.v?theme.primary:theme.bgCardAlt,color:value===o.v?"#fff":theme.textMuted,border:`1px solid ${value===o.v?theme.primary:theme.border}`,transition:"all 0.15s"}}>{o.l}</button>)}</div></div>;

  const ProfileSection=()=><Card>{<Hdr icon="user" title="Profile" color={theme.primary}/>}{[{k:"name",l:"Display Name"},{k:"level",l:"Academic Level"},{k:"dept",l:"Department"},{k:"hostel",l:"Hostel / Block"},{k:"university",l:"University"}].map(f=><div key={f.k} style={{paddingBottom:14,marginBottom:14,borderBottom:`1px solid ${theme.border}`}}><div style={{fontSize:11,color:theme.textMuted,marginBottom:6,fontWeight:600,textTransform:"uppercase",letterSpacing:0.8}}>{f.l}</div><input value={settings[f.k]} onChange={e=>updateSetting(f.k,e.target.value)} onBlur={flash} style={{width:"100%",background:theme.bgCardAlt,border:`1px solid ${theme.border}`,borderRadius:10,padding:"9px 12px",color:theme.text,fontSize:13,outline:"none"}} onFocus={e=>e.target.style.borderColor=theme.primary}/></div>)}</Card>;

  const AppearanceSection=()=><Card>
    <Hdr icon="palette" title="Appearance" color={theme.accentPurple}/>
    <div style={{paddingBottom:14,marginBottom:14,borderBottom:`1px solid ${theme.border}`}}>
      <div style={{fontSize:13,fontWeight:600,color:theme.text,marginBottom:10}}>App Theme</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
        {Object.entries(THEMES).map(([k,t])=>(
          <button key={k} onClick={()=>{updateSetting("themeName",k);flash();}} style={{borderRadius:14,padding:"10px 12px",cursor:"pointer",background:t.bg,border:`2px solid ${settings.themeName===k?theme.primary:t.border}`,display:"flex",alignItems:"center",gap:8,transition:"all 0.15s"}}>
            <div style={{width:26,height:26,borderRadius:"50%",background:`linear-gradient(135deg,${t.primary},${t.accentPurple})`,flexShrink:0}}/>
            <div style={{textAlign:"left"}}><div style={{fontSize:12,fontWeight:700,color:t.text,textTransform:"capitalize"}}>{k}</div><div style={{fontSize:10,color:t.textMuted}}>Theme</div></div>
            {settings.themeName===k&&<div style={{marginLeft:"auto"}}><Icon name="check" size={14} color={theme.primary}/></div>}
          </button>
        ))}
      </div>
    </div>
    <div style={{paddingBottom:14,marginBottom:14,borderBottom:`1px solid ${theme.border}`}}>
      <div style={{fontSize:13,fontWeight:600,color:theme.text,marginBottom:10}}>Accent Color</div>
      <div style={{display:"flex",gap:10}}>
        {Object.entries(ACCENT_COLORS).map(([name,cols])=>(
          <button key={name} onClick={()=>{updateSetting("accentColor",name);flash();}} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer"}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:`linear-gradient(135deg,${cols.primary},${cols.primaryLight})`,border:`3px solid ${settings.accentColor===name?"#fff":"transparent"}`,boxShadow:settings.accentColor===name?`0 0 0 2px ${cols.primary}`:"none",transition:"all 0.15s"}}/>
            <span style={{fontSize:9,color:settings.accentColor===name?theme.text:theme.textDim,fontWeight:600}}>{name}</span>
          </button>
        ))}
      </div>
    </div>
    <Chips label="Font Family" sub="Affects all text" opts={Object.keys(FONTS).map(f=>({v:f,l:f}))} value={settings.fontFamily} onChange={v=>updateSetting("fontFamily",v)}/>
    <Chips label="Text Size" opts={[{v:"small",l:"Small"},{v:"medium",l:"Medium"},{v:"large",l:"Large"}]} value={settings.fontSize} onChange={v=>updateSetting("fontSize",v)}/>
    <Row label="Compact Mode" sub="Reduce spacing throughout the app"><Toggle value={settings.compactMode} onChange={v=>{updateSetting("compactMode",v);flash();}}/></Row>
    <Row label="24-Hour Clock" sub="Show time in 24h format"><Toggle value={settings.show24h} onChange={v=>{updateSetting("show24h",v);flash();}}/></Row>
    <Row label="Weather Widget" sub="Show weather on Home"><Toggle value={settings.showWeather} onChange={v=>{updateSetting("showWeather",v);flash();}}/></Row>
  </Card>;

  const NotificationsSection=()=><Card><Hdr icon="bell" title="Notifications" color={theme.accent}/>{[{k:"notifClassReminders",l:"Class Reminders",s:"Notified before each class"},{k:"notifShuttleAlerts",l:"Shuttle Alerts",s:"Delays & schedule changes"},{k:"notifPowerAlerts",l:"Power & Water Alerts",s:"Hostel utility updates"},{k:"notifStudyGroups",l:"Study Group Activity",s:"Messages & meetup reminders"},{k:"notifWeather",l:"Weather Warnings",s:"Severe weather on campus"},{k:"notifLeaveTime",l:"Leave Time Reminders",s:"Smart departure notifications"}].map(n=><Row key={n.k} label={n.l} sub={n.s}><Toggle value={settings[n.k]} onChange={v=>{updateSetting(n.k,v);flash();}}/></Row>)}</Card>;
  const NavigationSection=()=><Card><Hdr icon="navigation" title="Navigation & Mobility" color={theme.accentGreen}/><Chips label="Default Transport" sub="Used in Leave Time Advisor" opts={[{v:"walk",l:"🚶 Walk"},{v:"shuttle",l:"🚌 Shuttle"},{v:"bike",l:"🚲 Bike"}]} value={settings.defaultTransport} onChange={v=>updateSetting("defaultTransport",v)}/><Row label="Show Crowd Level" sub="Display capacity on shuttle cards"><Toggle value={settings.showCrowdLevel} onChange={v=>{updateSetting("showCrowdLevel",v);flash();}}/></Row></Card>;
  const PrivacySection=()=><Card><Hdr icon="shield" title="Privacy & Sharing" color={theme.accentRed}/><Row label="Share My Location" sub="Allow navigation to use your location"><Toggle value={settings.shareLocation} onChange={v=>{updateSetting("shareLocation",v);flash();}}/></Row><Row label="Share Study Status" sub="Let group members see when you're studying"><Toggle value={settings.shareStudyStatus} onChange={v=>{updateSetting("shareStudyStatus",v);flash();}}/></Row><div style={{padding:"10px 12px",borderRadius:12,background:`${theme.accentRed}08`,border:`1px solid ${theme.accentRed}20`,fontSize:12,color:theme.textMuted,display:"flex",alignItems:"center",gap:8}}><Icon name="info" size={13} color={theme.accentRed}/> Your data is stored locally and never shared.</div></Card>;

  const SECS=[{id:"profile",label:"Profile",icon:"user",color:theme.primary,Comp:ProfileSection},{id:"appearance",label:"Appearance",icon:"palette",color:theme.accentPurple,Comp:AppearanceSection},{id:"notifications",label:"Notifications",icon:"bell",color:theme.accent,Comp:NotificationsSection},{id:"navigation",label:"Navigation",icon:"navigation",color:theme.accentGreen,Comp:NavigationSection},{id:"privacy",label:"Privacy",icon:"shield",color:theme.accentRed,Comp:PrivacySection}];
  const active=SECS.find(s=>s.id===section);
  return(
    <div style={{padding:"0 0 100px",background:theme.bg,minHeight:"100vh"}}>
      <div style={{position:"fixed",top:60,left:"50%",transform:`translateX(-50%) translateY(${saved?0:-70}px)`,background:theme.accentGreen,color:"#fff",padding:"8px 20px",borderRadius:99,fontSize:12,fontWeight:700,zIndex:999,transition:"transform 0.3s",display:"flex",alignItems:"center",gap:6,boxShadow:`0 4px 20px ${theme.accentGreen}50`}}><Icon name="check" size={13} color="#fff"/> Saved</div>
      <div style={{padding:"54px 20px 20px"}}>
        {section?<div style={{display:"flex",alignItems:"center",gap:12}}><button onClick={()=>setSection(null)} style={{width:36,height:36,borderRadius:"50%",background:theme.bgCard,border:`1px solid ${theme.border}`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="chevronLeft" size={18} color={theme.text}/></button><div style={{fontSize:20,fontWeight:800,color:theme.text}}>{active?.label}</div></div>:<><div style={{fontSize:24,fontWeight:800,color:theme.text,marginBottom:4}}>Settings</div><div style={{fontSize:13,color:theme.textMuted}}>Customize your EduLife experience</div></>}
      </div>
      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:14}}>
        {!section?(
          <>
            <Card style={{border:`1px solid ${theme.primary}30`}}>
              <div style={{display:"flex",alignItems:"center",gap:14}}>
                <div style={{width:60,height:60,borderRadius:"50%",background:`linear-gradient(135deg,${theme.primary},${theme.accentPurple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:800,color:"#fff",boxShadow:`0 4px 20px ${theme.primary}40`}}>{settings.name.charAt(0).toUpperCase()}</div>
                <div style={{flex:1}}><div style={{fontWeight:800,fontSize:17,color:theme.text}}>{settings.name}</div><div style={{fontSize:12,color:theme.textMuted,marginTop:2}}>{settings.level} · {settings.dept}</div><div style={{fontSize:11,color:theme.textDim,marginTop:2}}>{settings.university} · {settings.hostel}</div></div>
                <button onClick={()=>setSection("profile")} style={{width:34,height:34,borderRadius:"50%",background:`${theme.primary}20`,border:`1px solid ${theme.primary}40`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="edit" size={14} color={theme.primary}/></button>
              </div>
            </Card>
            <Card style={{padding:"8px 0"}}>
              {SECS.map((s,i)=>(
                <button key={s.id} onClick={()=>setSection(s.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:14,padding:"14px 18px",background:"none",border:"none",cursor:"pointer",borderBottom:i<SECS.length-1?`1px solid ${theme.border}`:"none",transition:"background 0.15s"}} onMouseEnter={e=>e.currentTarget.style.background=`${s.color}08`} onMouseLeave={e=>e.currentTarget.style.background="none"}>
                  <div style={{width:38,height:38,borderRadius:12,background:`${s.color}18`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name={s.icon} size={17} color={s.color}/></div>
                  <div style={{flex:1,textAlign:"left",fontWeight:600,fontSize:14,color:theme.text}}>{s.label}</div>
                  <Icon name="chevron" size={16} color={theme.textDim}/>
                </button>
              ))}
            </Card>
            <Card style={{padding:"14px 18px"}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:44,height:44,borderRadius:14,background:`linear-gradient(135deg,${theme.primary},${theme.accentPurple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>🎓</div>
                <div style={{flex:1}}><div style={{fontWeight:700,fontSize:14,color:theme.text}}>EduLife Hub</div><div style={{fontSize:11,color:theme.textMuted}}>Version 1.0.0 · Tech Force</div></div>
                <Badge color={theme.accentGreen}>BETA</Badge>
              </div>
            </Card>
            <button style={{width:"100%",padding:14,borderRadius:16,background:`${theme.accentRed}10`,border:`1px solid ${theme.accentRed}30`,color:theme.accentRed,fontWeight:700,fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}><Icon name="logout" size={16} color={theme.accentRed}/> Sign Out</button>
          </>
        ):active?<active.Comp/>:null}
      </div>
    </div>
  );
}

function BottomNav({tab,setTab}){
  const{theme}=useApp();
  const tabs=[{icon:"home",label:"Home",id:0},{icon:"map",label:"Map",id:1},{icon:"calendar",label:"Planner",id:2},{icon:"users",label:"Collab",id:3},{icon:"bot",label:"AI",id:4},{icon:"settings",label:"Settings",id:5}];
  return(
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:`${theme.navBg}F5`,backdropFilter:"blur(20px)",borderTop:`1px solid ${theme.border}`,padding:"8px 4px 20px",display:"flex",justifyContent:"space-around",zIndex:100}}>
      {tabs.map(t=>(
        <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",padding:"6px 0",borderRadius:12,transition:"all 0.15s",position:"relative"}}>
          {tab===t.id&&<div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:24,height:2,background:theme.primary,borderRadius:99}}/>}
          <Icon name={t.icon} size={20} color={tab===t.id?theme.primary:theme.textDim}/>
          <span style={{fontSize:9,color:tab===t.id?theme.primary:theme.textDim,fontWeight:600}}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ─── ROOT ────────────────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
export default function EduLifeHub() {
  const [appState, setAppState] = useState("splash"); // "splash" | "app"
  const [tab, setTab] = useState(0);
  const [settings, setSettings] = useState(DEFAULT);
  const updateSetting = (k,v) => setSettings(p=>({...p,[k]:v}));

  const base = THEMES[settings.themeName]||THEMES.dark;
  const accent = ACCENT_COLORS[settings.accentColor]||{};
  const theme = {...base,...accent};
  const fsScale = settings.fontSize==="small"?0.9:settings.fontSize==="large"?1.1:1;

  return (
    <Ctx.Provider value={{theme,settings,updateSetting}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Nunito:wght@400;600;700;800&family=Poppins:wght@400;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{background:#060A14}
        ::-webkit-scrollbar{width:0}
        button{font-family:inherit}
        input::placeholder{color:#4B5A7A}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.85)}}
        @keyframes pulseGlow{0%,100%{opacity:.6;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
        @keyframes spinSlow{to{transform:rotate(360deg)}}
        @keyframes blobFloat1{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,20px) scale(1.05)}66%{transform:translate(-15px,30px) scale(0.95)}}
        @keyframes blobFloat2{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-20px,-25px) scale(1.05)}66%{transform:translate(25px,-10px) scale(0.97)}}
        @keyframes blobFloat3{0%,100%{transform:translate(0,0)}50%{transform:translate(-30px,20px)}}
        @keyframes twinkle{0%,100%{opacity:.3;transform:scale(1)}50%{opacity:.9;transform:scale(1.4)}}
        @keyframes shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}
        @keyframes fadeSlideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      <div style={{
        fontFamily: FONTS[settings.fontFamily]||FONTS.Sora,
        background: appState==="splash"?"#060A14":theme.bg,
        minHeight:"100vh", maxWidth:430, margin:"0 auto",
        position:"relative", overflow:"hidden",
        color:theme.text, fontSize:`${fsScale}rem`,
      }}>
        {/* ── SPLASH ── */}
        {appState==="splash" && (
          <SplashScreen onFinish={()=>setAppState("app")}/>
        )}

        {/* ── MAIN APP ── */}
        {appState==="app" && (
          <div style={{position:"relative",minHeight:"100vh",display:"flex",flexDirection:"column",animation:"fadeSlideUp 0.5s ease"}}>
            <div style={{flex:1,overflowY:tab===4?"hidden":"auto"}}>
              {tab===0&&<HomeScreen setTab={setTab}/>}
              {tab===1&&<MapScreen/>}
              {tab===2&&<PlannerScreen/>}
              {tab===3&&<CollabScreen/>}
              {tab===4&&<AIScreen/>}
              {tab===5&&<SettingsScreen/>}
            </div>
            <BottomNav tab={tab} setTab={setTab}/>
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}
