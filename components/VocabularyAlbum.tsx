'use client';
import { useState } from 'react';
import { regions, words } from '../lib/data';
import type { Difficulty, RegionId } from '../lib/data';
import { rarity } from '../lib/daily';

const difficultyLabel={mudah:'Dasar',sedang:'Menengah',sulit:'Lanjutan'} as const;
const PAGE_SIZE=36;
const normalize=(s:string)=>s.normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').toLocaleLowerCase().trim();
const relationships=[
 {kind:'Sinonim kontekstual',a:'عَوْنٌ',b:'مُسَاعَدَةٌ',meaning:'Bantuan'},
 {kind:'Sinonim kontekstual',a:'سُرُورٌ',b:'فَرَحٌ',meaning:'Kegembiraan'},
 {kind:'Sinonim kontekstual',a:'بَحْثٌ',b:'دِرَاسَةٌ',meaning:'Kajian (dalam konteks akademik)'},
 {kind:'Sinonim kontekstual',a:'تَأْهِيلٌ',b:'إِعْدَادٌ',meaning:'Persiapan (dalam konteks pelatihan)'},
 {kind:'Antonim',a:'حُضُورٌ',b:'غِيَابٌ',meaning:'Kehadiran ↔ ketidakhadiran'},
 {kind:'Antonim',a:'رِبْحٌ',b:'خَسَارَةٌ',meaning:'Laba ↔ kerugian'},
 {kind:'Antonim',a:'تَصْدِيرٌ',b:'اِسْتِيرَادٌ',meaning:'Ekspor ↔ impor'},
 {kind:'Antonim',a:'وُصُولٌ',b:'مَغَادَرَةٌ',meaning:'Kedatangan ↔ keberangkatan'},
];
const examples=[
 ['اِسْتِنْبَاطٌ','يَتَطَلَّبُ اسْتِنْبَاطُ النَّتَائِجِ تَحْلِيلَ الْبَيَانَاتِ.','Penarikan kesimpulan memerlukan analisis data.'],
 ['فَرَضِيَّةٌ','اِخْتَبَرَ الْبَاحِثُ الْفَرَضِيَّةَ.','Peneliti menguji hipotesis.'],
 ['مَنْهَجِيَّةٌ','شَرَحَ الطَّالِبُ مَنْهَجِيَّةَ الْبَحْثِ.','Mahasiswa menjelaskan metodologi penelitian.'],
 ['مَصْدَاقِيَّةٌ','يَتَحَقَّقُ الْبَاحِثُ مِنْ مَصْدَاقِيَّةِ الْمَصْدَرِ.','Peneliti memeriksa kredibilitas sumber.'],
 ['تَفَاهُمٌ','يُسَاعِدُ التَّفَاهُمُ عَلَى حَلِّ الْخِلَافَاتِ.','Saling memahami membantu menyelesaikan perselisihan.'],
 ['اِنْضِبَاطٌ','يُسَاعِدُ الِانْضِبَاطُ عَلَى تَنْظِيمِ الْوَقْتِ.','Kedisiplinan membantu mengatur waktu.'],
 ['إِيثَارٌ','الْإِيثَارُ خُلُقٌ كَرِيمٌ.','Mendahulukan orang lain adalah akhlak mulia.'],
 ['خُصُوصِيَّةٌ','نَحْتَرِمُ خُصُوصِيَّةَ الْآخَرِينَ.','Kita menghormati privasi orang lain.'],
 ['مُفَاوَضَةٌ','بَدَأَتِ الْمُفَاوَضَةُ بَيْنَ الطَّرَفَيْنِ.','Negosiasi antara kedua pihak dimulai.'],
 ['اِسْتِبْدَالٌ','أُرِيدُ اسْتِبْدَالَ هَذَا الْمُنْتَجِ.','Saya ingin menukar produk ini.'],
 ['تَضَخُّمٌ','يُؤَثِّرُ التَّضَخُّمُ فِي الْقُوَّةِ الشِّرَائِيَّةِ.','Inflasi memengaruhi daya beli.'],
 ['مِيزَانِيَّةٌ','أَعَدَّ الْمُدِيرُ مِيزَانِيَّةً جَدِيدَةً.','Manajer menyusun anggaran baru.'],
 ['اِسْتِعْدَادٌ','يَجِبُ الِاسْتِعْدَادُ لِلسَّفَرِ مُبَكِّرًا.','Persiapan perjalanan harus dilakukan sejak awal.'],
 ['تَأْشِيرَةٌ','حَصَلَ الْمُسَافِرُ عَلَى تَأْشِيرَةٍ.','Pelancong mendapatkan visa.'],
 ['تَأْقَلُمٌ','يَحْتَاجُ التَّأَقْلُمُ مَعَ الْبِيئَةِ الْجَدِيدَةِ إِلَى وَقْتٍ.','Penyesuaian diri dengan lingkungan baru memerlukan waktu.'],
 ['تُرَاثٌ ثَقَافِيٌّ','نَحْرِصُ عَلَى حِفْظِ التُّرَاثِ الثَّقَافِيِّ.','Kita berupaya menjaga warisan budaya.'],
];
export default function VocabularyAlbum({mastery}:{mastery:Record<string,number>}){
 const [region,setRegion]=useState<RegionId|'all'>('all');
 const [difficulty,setDifficulty]=useState<Difficulty|'all'>('all');
 const [mode,setMode]=useState<'study'|'collection'|'relations'>('study');
 const [query,setQuery]=useState('');
 const [page,setPage]=useState(0);
 const owned=words.filter(w=>(mastery[w.id]??0)>=2).length;
 const needle=normalize(query);
 const filtered=words.filter(w=>(region==='all'||w.region===region)&&(difficulty==='all'||w.difficulty===difficulty)&&(!needle||((mode==='study'||(mastery[w.id]??0)>=2)&&(normalize(w.arabic).includes(needle)||normalize(w.meaning).includes(needle)))));
 const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));
 const shown=filtered.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE);
 return <><section className="feature-hero album-banner"><div><div className="eyebrow">KOLEKSI MUFRADAT · 2.0</div><h1>Perpustakaan kata Hud-hud</h1><p>{words.length} kosakata berharakat dari dasar sampai lanjutan. Pelajari kata baru, lalu kuasai melalui permainan!</p></div><img src="/hud.svg" width="124" height="124" alt="Hud-hud"/></section>
 <div className="album-summary"><strong>{owned}/{words.length} kartu dikuasai</strong><div className="xp-track"><div style={{width:`${owned/words.length*100}%`}}/></div></div>
 <div className="vocab-tools"><div className="filter-row" aria-label="Mode album">{([['study','📖 Belajar'],['collection','🃏 Koleksi'],['relations','🔗 Relasi kata']] as const).map(([id,label])=><button key={id} className={mode===id?'active':''} aria-pressed={mode===id} onClick={()=>{setMode(id);setQuery('');setPage(0);}}>{label}</button>)}</div>
 {mode!=='relations'&&<><p>{mode==='study'?'Semua kosakata dapat dibaca. Membaca tidak memberikan XP atau membuka koleksi.':'Jawab dengan benar dua kali untuk membuka kartu koleksi.'}</p><label htmlFor="vocab-search">Cari kosakata Arab atau Indonesia</label><input id="vocab-search" value={query} onChange={e=>{setQuery(e.target.value);setPage(0);}} placeholder="Contoh: penelitian atau بحث"/><div className="vocab-selects"><label>Wilayah<select value={region} onChange={e=>{setRegion(e.target.value as RegionId|'all');setPage(0);}}><option value="all">Semua wilayah</option>{regions.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label><label>Tingkat<select value={difficulty} onChange={e=>{setDifficulty(e.target.value as Difficulty|'all');setPage(0);}}><option value="all">Semua tingkat</option>{Object.entries(difficultyLabel).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label></div></>}
 </div>
 {mode==='relations'?<section className="vocab-relations"><h2>Sinonim dan antonim</h2><p>Sinonim mempunyai kemiripan makna dalam konteks tertentu, bukan selalu dapat saling menggantikan.</p><div className="album-grid">{relationships.map(r=><article className="collection-card" key={r.a}><span className="rarity">{r.kind}</span><div className="arabic collection-word" lang="ar" dir="rtl">{r.a} ↔ {r.b}</div><strong>{r.meaning}</strong></article>)}</div><h2>Contoh dalam konteks</h2>{examples.map(([w,a,m])=><article key={w} className="vocab-example"><small>{w}</small><p className="arabic" lang="ar" dir="rtl">{a}</p><p>{m}</p></article>)}</section>:<><div className="vocab-count" aria-live="polite">{filtered.length} kata ditemukan · Halaman {page+1} dari {pages}</div>{!shown.length&&<p>Tidak ada kata yang cocok. Coba ubah filter atau mode belajar.</p>}<div className="album-grid">{shown.map(w=>{const count=mastery[w.id]??0;const open=count>=2;const visible=mode==='study'||open;return <article key={w.id} className={`collection-card ${visible?w.difficulty:'locked-card'}`}><span className="rarity">{mode==='study'?difficultyLabel[w.difficulty]:rarity[w.difficulty]}</span><div className="collection-art">{visible?w.icon:'🔒'}</div><div className="arabic collection-word" lang="ar" dir="rtl">{visible?w.arabic:'؟'}</div><strong>{visible?w.meaning:'Belum terbuka'}</strong><small>{regions.find(r=>r.id===w.region)?.name} · {open?'Dikuasai':`${count}/2 benar`}</small></article>;})}</div><div className="vocab-pager"><button disabled={page===0} onClick={()=>setPage(v=>v-1)}>← Sebelumnya</button><strong>{page+1} / {pages}</strong><button disabled={page+1>=pages} onClick={()=>setPage(v=>v+1)}>Berikutnya →</button></div></>}
 </>;
}
