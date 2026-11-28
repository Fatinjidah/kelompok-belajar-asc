'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import type {Activity} from '../lib/daily';
import {readingFor,readingTopics,readingDifficultyLabels,readingSkillLabels} from '../lib/reading';
import type {ReadingDifficulty,ReadingTopic} from '../lib/reading';

const MASTER_KEY='rba-qiraah-mastered-v1';
const xpByLevel:Record<ReadingDifficulty,number>={mudah:10,sedang:15,sulit:20};

type Props={onActivity:(activity:Activity)=>void;onExit:()=>void};
export default function Reading({onActivity,onExit}:Props){
 const [difficulty,setDifficulty]=useState<ReadingDifficulty>('mudah');
 const [topic,setTopic]=useState<ReadingTopic|'all'>('all');
 const [index,setIndex]=useState(0);
 const [selected,setSelected]=useState<number|null>(null);
 const [answered,setAnswered]=useState(false);
 const [showTranslation,setShowTranslation]=useState(false);
 const [assisted,setAssisted]=useState(false);
 const [mastered,setMastered]=useState<Set<string>>(new Set());
 const [storageReady,setStorageReady]=useState(false);
 const [score,setScore]=useState(0);
 const [earned,setEarned]=useState(0);
 const [sessionDone,setSessionDone]=useState(false);
 const earnedSession=useRef(new Set<string>());
 const items=useMemo(()=>readingFor(difficulty,topic),[difficulty,topic]);
 const item=items[index];
 const correct=selected===item?.answer;
 const xp=xpByLevel[difficulty];
 useEffect(()=>{
  try{const raw=localStorage.getItem(MASTER_KEY);if(raw){const values=JSON.parse(raw);if(Array.isArray(values))setMastered(new Set(values.filter(v=>typeof v==='string')));}}catch{}
  setStorageReady(true);
 },[]);
 function resetQuestion(){setSelected(null);setAnswered(false);setShowTranslation(false);setAssisted(false);}
 function changeDifficulty(value:ReadingDifficulty){setDifficulty(value);setIndex(0);setScore(0);setEarned(0);setSessionDone(false);resetQuestion();}
 function changeTopic(value:ReadingTopic|'all'){setTopic(value);setIndex(0);setScore(0);setEarned(0);setSessionDone(false);resetQuestion();}
 function useTranslation(){if(answered)return;setShowTranslation(true);setAssisted(true);}
 function answerQuestion(choice:number){
  if(answered||!storageReady||!item)return;
  setSelected(choice);setAnswered(true);
  const isCorrect=choice===item.answer;
  const isNew=!mastered.has(item.id)&&!earnedSession.current.has(item.id);
  const reward=isCorrect&&isNew?Math.floor(xp*(assisted?0.5:1)):0;
  const nextScore=score+Number(isCorrect);
  if(isCorrect)setScore(nextScore);
  if(reward>0){
   earnedSession.current.add(item.id);setEarned(n=>n+reward);
   const nextMastered=new Set(mastered);nextMastered.add(item.id);setMastered(nextMastered);
   try{localStorage.setItem(MASTER_KEY,JSON.stringify([...nextMastered]));}catch{}
  }
  const last=index===items.length-1;
  onActivity({answer:true,correct:isCorrect,assisted,xp:reward,...(last?{finished:'quiz' as const,perfect:nextScore===items.length}:{})});
  if(last)setSessionDone(true);
 }
 function next(){if(index>=items.length-1){setSessionDone(true);return;}setIndex(n=>n+1);resetQuestion();}
 function restart(){setIndex(0);setScore(0);setEarned(0);setSessionDone(false);earnedSession.current.clear();resetQuestion();}
 if(!item)return <section className="reading-world"><p>Belum ada bacaan untuk pilihan ini.</p><button className="btn secondary" onClick={onExit}>Kembali ke peta</button></section>;
 return <section className="reading-world">
  <section className="feature-hero reading-hero"><div><div className="eyebrow">KOTA QIRA’AH · 60 BACAAN</div><h1 lang="ar" dir="rtl">هَيَّا نَقْرَأُ!</h1><p>Baca teks dengan teliti, temukan gagasan utama, pahami detail, dan tarik kesimpulan.</p></div><img src="/hud-happy.svg" alt="Hud-hud" width="126" height="126"/></section>
  <div className="reading-panel">
   <div className="reading-heading"><div><h2>Ruang membaca</h2><p className="subtle">Bacaan Arab berharakat dengan pemahaman bertahap.</p></div><button className="btn secondary" onClick={onExit}>Kembali ke peta</button></div>
   <div className="reading-filter"><span className="filter-caption">TINGKAT KESULITAN</span><div className="reading-chips">{(Object.keys(readingDifficultyLabels) as ReadingDifficulty[]).map(level=><button key={level} type="button" aria-pressed={difficulty===level} className={difficulty===level?'selected':''} onClick={()=>changeDifficulty(level)}>{readingDifficultyLabels[level]}</button>)}</div></div>
   <div className="reading-filter"><span className="filter-caption">JENIS BACAAN</span><div className="reading-chips"><button type="button" aria-pressed={topic==='all'} className={topic==='all'?'selected':''} onClick={()=>changeTopic('all')}>🌿 Semua</button>{readingTopics.map(t=><button key={t.id} type="button" aria-pressed={topic===t.id} className={topic===t.id?'selected':''} onClick={()=>changeTopic(t.id)}>{t.icon} {t.label}</button>)}</div></div>
   <div className="reading-progress-head"><span>{readingTopics.find(t=>t.id===item.topic)?.label} · {index+1} dari {items.length}</span><span>{mastered.has(item.id)?'✓ Sudah dikuasai':`+${xp} XP`}</span></div>
   <div className="reading-progress" role="progressbar" aria-label="Progres latihan membaca" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={index+1}><span style={{width:`${(index+1)/items.length*100}%`}}/></div>
   <article className="reading-question-card">
    <div className="reading-context"><span className="reading-context-icon">{readingTopics.find(t=>t.id===item.topic)?.icon}</span><div><span className="eyebrow muted">{item.context}</span><h3>{item.title}</h3></div><span className="reading-skill">{readingSkillLabels[item.skill]}</span></div>
    <div className="reading-passage" lang="ar" dir="rtl"><p>{item.passage}</p></div>
    <div className="reading-question-block"><span className="filter-caption">PERTANYAAN PEMAHAMAN</span><p className="reading-question">{item.question}</p></div>
    {!answered&&<button className="reading-translation-toggle" type="button" onClick={useTranslation} aria-pressed={showTranslation}>{showTranslation?'✓ Terjemahan bantuan aktif':'Tampilkan terjemahan bantuan · XP benar berkurang 50%'}</button>}
    {showTranslation&&<div className="reading-translation"><span className="eyebrow muted">TERJEMAHAN BANTUAN</span><p>{item.translation}</p></div>}
    <div className="reading-answers"><span className="filter-caption">PILIH JAWABAN</span>{item.choices.map((choice,i)=><button key={`${item.id}-${i}`} type="button" disabled={answered} className={`reading-option ${answered&&i===item.answer?'correct':answered&&i===selected?'incorrect':''}`} onClick={()=>answerQuestion(i)}><span className="reading-option-letter">{String.fromCharCode(65+i)}</span><span>{choice}</span>{answered&&i===item.answer&&<b>✓</b>}{answered&&i===selected&&i!==item.answer&&<b>×</b>}</button>)}</div>
    {answered&&<div className={`reading-feedback ${correct?'good':'try'}`} role="status"><img src={correct?'/hud-happy.svg':'/hud-encourage.svg'} alt="Hud-hud" width="88" height="88"/><div><h3>{correct?'مُمْتَازٌ!':'لَا بَأْسَ!'}</h3><p>{correct?'Tepat! Kamu berhasil memahami bacaan.':'Belum tepat, tidak apa-apa. Perhatikan kembali bukti yang ada di dalam teks.'}</p></div><div className="reading-explanation"><span className="eyebrow muted">PEMBAHASAN</span><p>{item.explanation}</p><div className="reading-vocabulary">{item.vocabulary.map(([ar,id])=><span key={ar}><b lang="ar" dir="rtl">{ar}</b><small>{id}</small></span>)}</div></div>{!sessionDone?<button className="btn primary" onClick={next}>Bacaan berikutnya →</button>:<div className="reading-finish"><h3>🎉 Sesi Qira’ah selesai!</h3><p>{score} dari {items.length} jawaban benar · +{earned} XP dari jawaban baru.</p><button className="btn primary" onClick={restart}>Ulangi sesi</button><button className="btn secondary" onClick={onExit}>Kembali ke peta</button></div>}</div>}
   </article>
   <div className="reading-footer-stats"><span>🏅 {score} benar</span><span>⚡ {earned} XP jawaban baru</span><span>📖 {mastered.size} bacaan dikuasai</span></div>
   <p className="reading-note">Terjemahan merupakan bantuan belajar, bukan satu-satunya bentuk alih bahasa yang mungkin. XP diberikan satu kali untuk setiap bacaan yang dikuasai pada browser ini.</p>
  </div>
 </section>;
}
