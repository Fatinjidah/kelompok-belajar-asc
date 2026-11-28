'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import type {Activity} from '../lib/daily';
import {listeningFor,listeningTopics} from '../lib/listening';
import type {ListeningDifficulty,ListeningTopic} from '../lib/listening';

const levels:Record<ListeningDifficulty,string>={mudah:'Dasar',sedang:'Menengah',sulit:'Lanjutan'};
const xpByLevel:Record<ListeningDifficulty,number>={mudah:10,sedang:15,sulit:20};
const MASTER_KEY='rba-istima-mastered-v1';
const labels:Record<ListeningTopic|'all',string>={all:'Semua',dialog:'Dialog',announcement:'Pengumuman',story:'Narasi',academic:'Akademik'};

type Props={onActivity:(activity:Activity)=>void;onExit:()=>void};
export default function Listening({onActivity,onExit}:Props){
 const [difficulty,setDifficulty]=useState<ListeningDifficulty>('mudah');
 const [topic,setTopic]=useState<ListeningTopic|'all'>('all');
 const [index,setIndex]=useState(0);
 const [played,setPlayed]=useState(false);
 const [notice,setNotice]=useState('Tekan putar untuk mendengarkan audio bahasa Arab.');
 const [selected,setSelected]=useState<number|null>(null);
 const [answered,setAnswered]=useState(false);
 const [showTranscript,setShowTranscript]=useState(false);
 const [assisted,setAssisted]=useState(false);
 const [rate,setRate]=useState<0.85|1>(0.85);
 const [replays,setReplays]=useState(0);
 const [mastered,setMastered]=useState<Set<string>>(new Set());
 const [storageReady,setStorageReady]=useState(false);
 const [score,setScore]=useState(0);
 const [earned,setEarned]=useState(0);
 const [sessionDone,setSessionDone]=useState(false);
 const utteranceId=useRef(0);
 const earnedSession=useRef(new Set<string>());
 const items=useMemo(()=>listeningFor(difficulty,topic),[difficulty,topic]);
 const item=items[index];
 const correct=selected===item?.answer;
 const xp=xpByLevel[difficulty];
 useEffect(()=>{
  try{const raw=localStorage.getItem(MASTER_KEY);if(raw){const values=JSON.parse(raw);if(Array.isArray(values))setMastered(new Set(values.filter(v=>typeof v==='string')));}}catch{}
  setStorageReady(true);
 },[]);
 useEffect(()=>()=>{utteranceId.current++;if('speechSynthesis'in window)window.speechSynthesis.cancel();},[]);
 function stop(){utteranceId.current++;if('speechSynthesis'in window)window.speechSynthesis.cancel();}
 function resetQuestion(){stop();setPlayed(false);setNotice('Tekan putar untuk mendengarkan audio bahasa Arab.');setSelected(null);setAnswered(false);setShowTranscript(false);setAssisted(false);setReplays(0);}
 function changeDifficulty(value:ListeningDifficulty){setDifficulty(value);setIndex(0);setScore(0);setEarned(0);setSessionDone(false);resetQuestion();}
 function changeTopic(value:ListeningTopic|'all'){setTopic(value);setIndex(0);setScore(0);setEarned(0);setSessionDone(false);resetQuestion();}
 function playAudio(){
  if(!('speechSynthesis'in window)||!('SpeechSynthesisUtterance'in window)){setNotice('Perangkat ini belum mendukung audio otomatis. Gunakan mode bantuan transkrip untuk tetap belajar.');return;}
  stop();const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>v.lang.toLowerCase()==='ar-sa')??voices.find(v=>v.lang.toLowerCase().startsWith('ar'));
  const id=utteranceId.current;const utterance=new SpeechSynthesisUtterance(item.audio);utterance.lang='ar-SA';utterance.rate=rate;if(voice)utterance.voice=voice;
  utterance.onstart=()=>{if(id===utteranceId.current)setNotice(voice?`Audio diputar dengan suara ${voice.name}.`:'Audio diputar dengan pengaturan bahasa Arab. Jika pelafalan tidak tepat, pasang suara Arab pada perangkat.');};
  utterance.onend=()=>{if(id===utteranceId.current){setPlayed(true);setReplays(n=>n+1);setNotice('Audio selesai. Dengarkan kembali atau jawab pertanyaan.');}};
  utterance.onerror=()=>{if(id===utteranceId.current)setNotice('Audio tidak dapat diputar. Periksa dukungan suara Arab di perangkat, atau gunakan mode bantuan transkrip.');};
  setNotice('Menyiapkan audio bahasa Arab…');window.speechSynthesis.speak(utterance);
 }
 function useTranscript(){if(answered)return;stop();setShowTranscript(true);setAssisted(true);setNotice('Mode bantuan aktif. XP jawaban benar akan berkurang setengah.');}
 function answerQuestion(choice:number){
  if(answered||(!played&&!showTranscript)||!storageReady)return;
  stop();setSelected(choice);setAnswered(true);const isCorrect=choice===item.answer;const isNew=!mastered.has(item.id)&&!earnedSession.current.has(item.id);const reward=isCorrect&&isNew?Math.floor(xp*(assisted?0.5:1)):0;
  if(isCorrect){setScore(n=>n+1);}
  if(reward>0){earnedSession.current.add(item.id);setEarned(n=>n+reward);const next=new Set(mastered);next.add(item.id);setMastered(next);try{localStorage.setItem(MASTER_KEY,JSON.stringify([...next]));}catch{}}
  const last=index===items.length-1;
  onActivity({answer:true,correct:isCorrect,assisted,xp:reward,...(last?{finished:'quiz' as const}:{})});
  if(last){setSessionDone(true);if(isCorrect)setNotice('مُمْتَازٌ! Kamu menyelesaikan sesi menyimak.');else setNotice('Sesi selesai! Terus berlatih untuk meningkatkan pemahamanmu.');}
  else setNotice(isCorrect?'مُمْتَازٌ! Jawaban tepat.':'لَا بَأْسَ! Mari pahami penjelasannya.');
 }
 function next(){if(index>=items.length-1){setSessionDone(true);return;}setIndex(n=>n+1);resetQuestion();}
 function restart(){setIndex(0);setScore(0);setEarned(0);setSessionDone(false);earnedSession.current.clear();resetQuestion();}
 if(!item)return <section className="listening-world"><p>Latihan belum tersedia untuk pilihan ini.</p><button className="btn secondary" onClick={onExit}>Kembali ke peta</button></section>;
 return <section className="listening-world">
  <section className="feature-hero listening-hero"><div><div className="eyebrow">HUTAN ISTIMA’ · 60 LATIHAN</div><h1>هَيَّا نَسْتَمِعُ!</h1><p>Ayo menyimak dengan saksama. Dengarkan, pahami, lalu pilih jawaban yang tepat.</p></div><img src="/hud-encourage.svg" alt="Hud-hud" width="126" height="126"/></section>
  <div className="listening-panel">
   <div className="listening-heading"><div><h2>Ruang menyimak</h2><p className="subtle">Audio dibacakan oleh suara bahasa Arab pada perangkatmu.</p></div><button className="btn secondary" onClick={()=>{stop();onExit();}}>Kembali ke peta</button></div>
   <div className="listening-filter"><span className="filter-caption">TINGKAT KESULITAN</span><div className="listening-chips">{(Object.keys(levels) as ListeningDifficulty[]).map(level=><button key={level} type="button" aria-pressed={difficulty===level} className={difficulty===level?'selected':''} onClick={()=>changeDifficulty(level)}>{levels[level]}</button>)}</div></div>
   <div className="listening-filter"><span className="filter-caption">JENIS AUDIO</span><div className="listening-chips">{([{id:'all',label:'Semua',icon:'🌿'},...listeningTopics] as {id:ListeningTopic|'all';label:string;icon:string}[]).map(t=><button key={t.id} type="button" aria-pressed={topic===t.id} className={topic===t.id?'selected':''} onClick={()=>changeTopic(t.id)}>{t.icon} {t.label}</button>)}</div></div>
   <div className="listening-progress-head"><span>{labels[item.topic]} · {index+1} dari {items.length}</span><span>{mastered.has(item.id)?'✓ Sudah dikuasai':`+${xp} XP`}</span></div>
   <div className="listening-progress" role="progressbar" aria-label="Progres latihan menyimak" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={index+1}><span style={{width:`${(index+1)/items.length*100}%`}}/></div>
   <article className="listening-question-card">
    <div className="listening-context"><span className="listening-context-icon">{listeningTopics.find(t=>t.id===item.topic)?.icon}</span><div><span className="eyebrow muted">{item.context}</span><h3>{item.title}</h3></div></div>
    <p className="listening-question">{item.question}</p>
    <div className="listening-player">
     <div className="listening-player-art"><span className="listening-headphones">🎧</span><div className="listening-wave" aria-hidden="true">{Array.from({length:29},(_,i)=><i key={i} style={{'--wave':`${8+(Math.abs(Math.sin(i*1.73)*Math.cos(i*.29))*27)}px`} as React.CSSProperties}/>)}</div></div>
     <div className="listening-player-actions"><button className="btn primary" onClick={playAudio} disabled={answered}><span>▶</span> {replays?'Putar ulang audio':'Putar audio Arab'}</button><button className="btn secondary" onClick={()=>setRate(v=>v===0.85?1:0.85)} disabled={answered}>Kecepatan {rate===0.85?'0,85×':'1×'}</button></div>
     <p className="listening-status" role="status">{notice}</p>
    </div>
    {!answered&&<button className="listening-transcript-toggle" type="button" onClick={useTranscript} disabled={showTranscript}>Tampilkan transkrip sebagai bantuan {assisted?'(aktif)':'· XP berkurang 50%'}</button>}
    {showTranscript&&<div className="listening-transcript" lang="ar" dir="rtl"><span className="eyebrow muted">TRANSKRIP BANTUAN</span><p>{item.audio}</p></div>}
    <div className="listening-answers"><span className="filter-caption">PILIH JAWABAN</span>{item.choices.map((choice,i)=><button key={`${item.id}-${i}`} type="button" disabled={answered||(!played&&!showTranscript)} className={`listening-option ${answered&&i===item.answer?'correct':answered&&i===selected?'incorrect':''}`} onClick={()=>answerQuestion(i)}><span className="listening-option-letter">{String.fromCharCode(65+i)}</span><span>{choice}</span>{answered&&i===item.answer&&<b>✓</b>}{answered&&i===selected&&i!==item.answer&&<b>×</b>}</button>)}</div>
    {answered&&<div className={`listening-feedback ${correct?'good':'try'}`} role="status"><img src={correct?'/hud-happy.svg':'/hud-encourage.svg'} alt="Hud-hud" width="88" height="88"/><div><h3>{correct?'مُمْتَازٌ!':'لَا بَأْسَ!'}</h3><p>{correct?'Tepat sekali! Kamu berhasil menangkap informasi dari audio.':'Belum tepat, tidak apa-apa. Dengarkan kembali dan perhatikan petunjuk berikut.'}</p></div><div className="listening-explanation"><span className="eyebrow muted">TRANSKRIP DAN PEMBAHASAN</span><p lang="ar" dir="rtl">{item.audio}</p><p>{item.explanation}</p><div className="listening-vocabulary">{item.vocabulary.map(([ar,id])=><span key={ar}><b lang="ar" dir="rtl">{ar}</b><small>{id}</small></span>)}</div></div>{!sessionDone?<button className="btn primary" onClick={next}>Soal berikutnya →</button>:<div className="listening-finish"><h3>🎉 Sesi menyimak selesai!</h3><p>{score} dari {items.length} jawaban benar · +{earned} XP dari jawaban baru.</p><button className="btn primary" onClick={restart}>Ulangi sesi</button><button className="btn secondary" onClick={onExit}>Kembali ke peta</button></div>}</div>}
   </article>
   <div className="listening-footer-stats"><span>🏅 {score} benar</span><span>⚡ {earned} XP jawaban baru</span><span>🔁 {replays} pemutaran audio</span></div>
   <p className="listening-note">Catatan: audio menggunakan Web Speech API. Kualitas suara dan ketersediaan pelafalan Arab bergantung pada browser serta suara bahasa yang terpasang di perangkat. Transkrip bantuan mengurangi XP jawaban benar sebesar 50%.</p>
  </div>
 </section>;
}
