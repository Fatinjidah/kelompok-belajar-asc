import type { CSSProperties } from 'react';

const worlds = [
 {id:'mufradat',name:'Desa Mufradat',arabic:'الْمُفْرَدَاتُ',icon:'🏡',color:'#477a49',tint:'#e9f2d7',desc:'Empat wilayah · 20 level',x:17,y:22},
 {id:'kalam',name:'Lembah Kalam',arabic:'الْكَلَامُ',icon:'🎙️',color:'#176b5c',tint:'#d9f3ec',desc:'Percakapan dan rekaman',x:50,y:15},
 {id:'istima',name:'Hutan Istima’',arabic:'الِاسْتِمَاعُ',icon:'🎧',color:'#316b80',tint:'#ddf1f3',desc:'Menyimak dialog dan narasi',x:83,y:24},
 {id:'qiraah',name:'Kota Qira’ah',arabic:'الْقِرَاءَةُ',icon:'📖',color:'#5e763b',tint:'#e8efd4',desc:'Membaca dan memahami teks',x:78,y:58},
 {id:'kitabah',name:'Pulau Kitabah',arabic:'الْكِتَابَةُ',icon:'✍️',color:'#86601e',tint:'#fff0cb',desc:'60 latihan menulis',x:44,y:54},
 {id:'nahwu',name:'Benteng Nahwu',arabic:'النَّحْوُ',icon:'🏰',color:'#92522f',tint:'#fce3cd',desc:'150 latihan i‘rab dan struktur',x:17,y:75},
 {id:'sharaf',name:'Menara Sharaf',arabic:'الصَّرْفُ',icon:'🔄',color:'#925443',tint:'#f5dfdb',desc:'150 latihan wazan dan tashrif',x:66,y:85},
] as const;

type Props={completed:number;ready:boolean;onKalam:()=>void;onKitabah:()=>void;onIstima:()=>void;onQiraah:()=>void;onNahwu:()=>void;onSharaf:()=>void};
export default function WorldMap({completed,ready,onKalam,onKitabah,onIstima,onQiraah,onNahwu,onSharaf}:Props){
 return <section className="v2-world-section" aria-labelledby="v2-world-title">
  <div className="section-head"><div><div className="eyebrow muted">سَبْعَةُ عَوَالِمَ لِلتَّعَلُّمِ</div><h2 id="v2-world-title">Peta tujuh dunia <span>✦</span></h2></div></div>
  <p className="v2-section-note">Jelajahi dunia sesuai keterampilan yang ingin kamu latih. Tidak perlu menuntaskan Mufradat sebelum berlatih Kalam atau Kitabah.</p>
  <div className="v2-atlas">
   <svg className="v2-atlas-land" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs><linearGradient id="atlas-land" x2="0" y2="1"><stop stopColor="#e3edc8"/><stop offset="1" stopColor="#b8d79c"/></linearGradient><pattern id="atlas-dots" width="37" height="31" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1.8" fill="#719d69" opacity=".25"/></pattern></defs>
    <rect width="1000" height="620" fill="url(#atlas-land)"/>
    <rect width="1000" height="620" fill="url(#atlas-dots)"/>
    <path d="M0 75 95 4 184 75 240 27 313 88 402 15 490 85 590 30 680 105 775 24 870 81 950 14 1000 56V0H0Z" fill="#82b498"/>
    <path d="M0 91 95 4 136 39 95 29 56 49 184 75 240 27 273 56 238 48 402 15 445 48 400 39 490 85 590 30 631 66 590 50 775 24 815 59 775 42 950 14 974 36 948 31 1000 56V0H0Z" fill="#f7f4df" opacity=".7"/>
    <path d="M-30 377C150 285 255 430 356 418S490 240 600 274 773 460 1020 345" fill="none" stroke="#f8eac0" strokeWidth="102"/>
    <path d="M-30 377C150 285 255 430 356 418S490 240 600 274 773 460 1020 345" fill="none" stroke="#80c8c7" strokeWidth="76"/>
    <path d="M-30 377C150 285 255 430 356 418S490 240 600 274 773 460 1020 345" fill="none" stroke="#bfe5dc" strokeWidth="3" strokeDasharray="28 24"/>
    <path d="M170 136Q310 35 500 93T830 149Q925 245 780 360T440 335Q290 330 170 465T660 527" fill="none" stroke="#b89153" strokeWidth="25" strokeLinecap="round" opacity=".35"/>
    <path d="M170 136Q310 35 500 93T830 149Q925 245 780 360T440 335Q290 330 170 465T660 527" fill="none" stroke="#fff1ca" strokeWidth="18" strokeLinecap="round"/>
    <path d="M170 136Q310 35 500 93T830 149Q925 245 780 360T440 335Q290 330 170 465T660 527" fill="none" stroke="#d19c52" strokeWidth="2" strokeDasharray="5 13" strokeLinecap="round"/>
    {[[35,145],[300,185],[660,116],[950,165],[58,263],[355,278],[922,275],[80,530],[340,535],[870,520],[510,585],[950,590]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><ellipse cy="12" rx="23" ry="7" fill="#719c63" opacity=".25"/><path d="M0 15V-18" stroke="#98734b" strokeWidth="6" strokeLinecap="round"/><circle cy="-20" r="19" fill="#6ba56d"/><circle cx="-12" cy="-12" r="13" fill="#8ab67a"/><circle cx="10" cy="-16" r="12" fill="#80b47b"/></g>)}
    {[[105,90],[405,220],[740,86],[902,460],[270,590],[590,450]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`} fill="#f8dc91"><circle r="3"/><circle cx="11" cy="9" r="3"/><circle cx="-8" cy="13" r="2"/></g>)}
   </svg>
   <div className="v2-atlas-compass" aria-hidden="true">✧ <span>دُنْيَا هُدْهُد</span></div>
   {worlds.map((w,i)=>{const active=true;const style={'--world-color':w.color,'--world-tint':w.tint,'--wx':`${w.x}%`,'--wy':`${w.y}%`} as CSSProperties;const content=<><span className="v2-atlas-icon" aria-hidden="true">{w.icon}</span><span className="v2-atlas-text"><small className="arabic" lang="ar" dir="rtl">{w.arabic}</small><strong>{w.name}</strong><span>{w.desc}</span><b>{w.id==='mufradat'?`${completed}/20 level selesai · Buka →`:active?'Mulai latihan →':'Dalam pengembangan'}</b></span></>;return w.id==='mufradat'?<a className="v2-atlas-node" key={w.id} href="#v2-mufradat-map" style={style}>{content}</a>:<button type="button" key={w.id} className="v2-atlas-node" style={style} disabled={!ready} onClick={w.id==='kalam'?onKalam:w.id==='kitabah'?onKitabah:w.id==='istima'?onIstima:w.id==='qiraah'?onQiraah:w.id==='nahwu'?onNahwu:onSharaf}>{content}</button>;})}
  </div>
  <p className="v2-atlas-note"><img src="/hud.svg" width="42" height="42" alt=""/> <span><strong>هَيَّا نَسْتَكْشِفُ!</strong> Ayo menjelajah! Ketujuh dunia sudah bisa dijelajahi! Progres Mufradat lama tetap tersimpan.</span></p>
 </section>;
}
