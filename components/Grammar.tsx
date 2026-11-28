'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import type {Activity} from '../lib/daily';
import {grammarFor,grammarLevels,grammarReward,lessonsFor} from '../lib/grammar';
import type {GrammarWorld,GrammarDifficulty} from '../lib/grammar';

type Props={world:GrammarWorld;accountId?:string;onActivity:(a:Activity)=>void;onExit:()=>void};
const settings={nahwu:{title:'Benteng Nahwu',arabic:'هَيَّا نَتَعَلَّمُ النَّحْوَ!',icon:'🏰',description:'Pahami kedudukan kata, tanda i‘rab, dan struktur kalimat.'},sharaf:{title:'Menara Sharaf',arabic:'هَيَّا نَتَعَلَّمُ الصَّرْفَ!',icon:'🔮',description:'Jelajahi perubahan kata, wazan, tashrif, dan fi‘il mu‘tal.'}};
export default function Grammar({world,accountId,onActivity,onExit}:Props){
 const cfg=settings[world];const storageKey=`rba-grammar-v1:${world}:${accountId??'demo'}`;
 const [difficulty,setDifficulty]=useState<GrammarDifficulty>('mudah');
 const [topic,setTopic]=useState('all');const [index,setIndex]=useState(0);const [selected,setSelected]=useState<number|null>(null);
 const [score,setScore]=useState(0);const [earned,setEarned]=useState(0);const [combo,setCombo]=useState(0);
 const [mastered,setMastered]=useState<Set<string>>(new Set());const [ready,setReady]=useState(false);const [canStore,setCanStore]=useState(true);const [showLesson,setShowLesson]=useState(false);
 const [finished,setFinished]=useState(false);const lock=useRef(false);const masteredRef=useRef(new Set<string>());
 const lessons=useMemo(()=>lessonsFor(world,difficulty),[world,difficulty]);
 const items=useMemo(()=>{const data=grammarFor(world,difficulty,topic);return topic==='all'?[...data].sort((a,b)=>a.id.slice(-2).localeCompare(b.id.slice(-2))):data;},[world,difficulty,topic]);
 const item=items[index];const lesson=lessons.find(l=>l.id===item?.lessonId);const correct=selected!==null&&selected===item?.answer;
 useEffect(()=>{let next=new Set<string>();try{const raw=localStorage.getItem(storageKey);if(raw){const value:unknown=JSON.parse(raw);if(Array.isArray(value))next=new Set(value.filter((x):x is string=>typeof x==='string'&&x.startsWith(world+'-')));}}catch{setCanStore(false);}masteredRef.current=next;setMastered(next);setReady(true);},[storageKey,world]);
 function reset(){lock.current=false;setIndex(0);setSelected(null);setScore(0);setEarned(0);setCombo(0);setFinished(false);setShowLesson(false);}
 function changeLevel(value:GrammarDifficulty){setDifficulty(value);setTopic('all');reset();}
 function changeTopic(value:string){setTopic(value);reset();}
 function choose(choice:number){if(!ready||!item||lock.current||finished)return;lock.current=true;setSelected(choice);const isCorrect=choice===item.answer;const newScore=score+Number(isCorrect);setScore(newScore);setCombo(c=>isCorrect?c+1:0);const xp=grammarReward(difficulty,isCorrect,masteredRef.current.has(item.id));
  if(isCorrect&&!masteredRef.current.has(item.id)){const next=new Set(masteredRef.current);next.add(item.id);masteredRef.current=next;setMastered(next);try{localStorage.setItem(storageKey,JSON.stringify([...next]));}catch{setCanStore(false);}}
  setEarned(n=>n+xp);const last=index===items.length-1;onActivity({answer:true,correct:isCorrect,xp,...(last?{finished:'quiz' as const,perfect:newScore===items.length}:{})});if(last)setFinished(true);
 }
 function next(){if(selected===null||finished)return;setIndex(n=>n+1);setSelected(null);setShowLesson(false);lock.current=false;}
 if(!item||!lesson)return <section><p>Belum ada latihan.</p><button className="btn secondary" onClick={onExit}>Kembali ke peta</button></section>;
 return <section className={`reading-world grammar-world grammar-${world}`}>
  <section className="feature-hero reading-hero grammar-hero"><div><div className="eyebrow">{cfg.title.toUpperCase()} · 150 LATIHAN</div><h1 lang="ar" dir="rtl">{cfg.arabic}</h1><p>{cfg.description}</p></div><img src="/hud.svg" alt="Hud-hud" width="126" height="126"/></section>
  <div className="reading-panel grammar-panel">
   <div className="reading-heading"><div><h2>{cfg.icon} {cfg.title}</h2><p className="subtle">15 topik kaidah · 3 tingkat kesulitan</p></div><button className="btn secondary" onClick={onExit}>Kembali ke peta</button></div>
   <div className="reading-filter"><span className="filter-caption">TINGKAT KESULITAN</span><div className="reading-chips">{(Object.keys(grammarLevels) as GrammarDifficulty[]).map(d=><button key={d} type="button" className={d===difficulty?'selected':''} aria-pressed={d===difficulty} onClick={()=>changeLevel(d)}>{grammarLevels[d]}</button>)}</div></div>
   <div className="reading-filter"><span className="filter-caption">TOPIK KAIDAH</span><div className="reading-chips"><button type="button" className={topic==='all'?'selected':''} aria-pressed={topic==='all'} onClick={()=>changeTopic('all')}>Semua topik · 50</button>{lessons.map(l=><button type="button" key={l.id} className={topic===l.id?'selected':''} aria-pressed={topic===l.id} onClick={()=>changeTopic(l.id)}>{l.title} · 10</button>)}</div></div>
   <div className="reading-progress-head"><span>Soal {index+1} dari {items.length}</span><span>{mastered.has(item.id)?'✓ Sudah dikuasai':`+${grammarReward(difficulty,true,false)} XP`}</span></div>
   <div className="reading-progress" role="progressbar" aria-label="Progres latihan gramatikal" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={index+1}><span style={{width:`${(index+1)/items.length*100}%`}}/></div>
   <article className="reading-question-card grammar-question-card">
    <div className="reading-context"><span className="reading-context-icon">{cfg.icon}</span><div><span className="eyebrow muted">{grammarLevels[difficulty]}</span><h3>{topic==='all'?'Tantangan campuran':lesson.title}</h3></div></div>
    <div className="reading-passage grammar-passage" lang="ar" dir="rtl">{item.prompt}</div>
    <div className="grammar-target"><span>Kata sasaran</span><b lang="ar" dir="rtl">{item.target}</b></div>
    <p className="reading-question">{item.question}</p>
    <button type="button" className="reading-translation-toggle" aria-expanded={showLesson} onClick={()=>setShowLesson(v=>!v)}>{showLesson?'Sembunyikan kaidah':'💡 Pelajari kaidah'}</button>
    {showLesson&&<div className="reading-translation"><strong>{lesson.title}</strong><p>{lesson.rule}</p></div>}
    <div className="reading-answers">{item.choices.map((choice,i)=><button key={i} type="button" disabled={!ready||selected!==null} className={`reading-option ${selected!==null&&i===item.answer?'correct':selected===i?'incorrect':''}`} onClick={()=>choose(i)}><span className="reading-option-letter">{String.fromCharCode(65+i)}</span><span className="grammar-choice" lang="ar" dir="rtl">{choice}</span>{selected!==null&&i===item.answer&&<b>✓</b>}{selected===i&&!correct&&<b>×</b>}</button>)}</div>
    {selected!==null&&<div className={`reading-feedback ${correct?'good':'try'}`} role="status"><img src={correct?(finished&&score===items.length?'/hud-celebrate.svg':combo>=3?'/hud-excited.svg':'/hud-happy.svg'):'/hud-encourage.svg'} alt="Hud-hud" width="88" height="88"/><div><h3 lang="ar">{correct?combo>=3?'رَائِعٌ!':'مُمْتَازٌ!':'لَا بَأْسَ!'}</h3><p>{correct?combo>=3?`${combo} jawaban benar berturut-turut!`:'Jawabanmu tepat!':'Belum tepat. Yuk, pahami pembahasannya.'}</p></div><div className="reading-explanation"><span className="eyebrow muted">PEMBAHASAN · {lesson.title}</span><p>{item.explanation}</p></div>{finished?<div className="reading-finish"><h3>🎉 Sesi selesai!</h3><p>{score}/{items.length} benar · +{earned} XP baru</p><button className="btn primary" onClick={reset}>Ulangi sesi</button><button className="btn secondary" onClick={onExit}>Kembali ke peta</button></div>:<button className="btn primary" onClick={next}>Soal berikutnya →</button>}</div>}
   </article>
   <div className="reading-footer-stats"><span>🏅 {score} benar</span><span>⚡ {earned} XP baru</span><span>📚 {mastered.size}/150 dikuasai</span></div>
   <p className="reading-note">Penguasaan soal tersimpan pada browser ini, dipisahkan menurut akun. XP mengikuti progres utama website; XP baru hanya untuk jawaban benar pertama yang tercatat. {!canStore&&'Penyimpanan lokal tidak tersedia; penguasaan hanya tersimpan selama halaman terbuka.'}</p>
  </div>
 </section>;
}
