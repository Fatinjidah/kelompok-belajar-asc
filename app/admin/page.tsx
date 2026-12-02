'use client';

import {useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
import type {Session} from '@supabase/supabase-js';
import {client,configured} from '../../lib/cloud';

type Application={
  user_id:string;
  full_name:string;
  nim:string;
  requested_group:number;
  status:'pending'|'approved'|'rejected';
  review_note:string|null;
  updated_at:string;
};
type DashboardData={
  applications:Application[];
  stats:{total:number;pending:number;approved:number;rejected:number};
  page:number;
  pageSize:number;
  totalPages:number;
};
type AccessState='loading'|'signed-out'|'loading-data'|'denied'|'ready'|'error'|'unconfigured';

const metrics=[
  {key:'total',label:'Pengajuan identitas',icon:'📋'},
  {key:'pending',label:'Menunggu verifikasi',icon:'⏳'},
  {key:'approved',label:'Identitas disetujui',icon:'✓'},
  {key:'rejected',label:'Identitas ditolak',icon:'↩'},
] as const;

export default function AdminPage(){
  const router=useRouter();
  const [session,setSession]=useState<Session|null>(null);
  const [authReady,setAuthReady]=useState(false);
  const [access,setAccess]=useState<AccessState>('loading');
  const [data,setData]=useState<DashboardData|null>(null);
  const [page,setPage]=useState(1);
  const [reload,setReload]=useState(0);
  const [reviewing,setReviewing]=useState<string|null>(null);
  const [notes,setNotes]=useState<Record<string,string>>({});
  const [message,setMessage]=useState('');
  const [error,setError]=useState('');

  useEffect(()=>{
    if(!configured){setAccess('unconfigured');setAuthReady(true);return;}
    let active=true;
    const supabase=client();
    const applySession=(next:Session|null)=>{
      if(!active)return;
      setSession(next);
      setAuthReady(true);
    };
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>applySession(next));
    void supabase.auth.getSession().then(({data:result,error:sessionError})=>{
      if(sessionError)throw sessionError;
      applySession(result.session);
    }).catch(sessionError=>{
      if(!active)return;
      setError(sessionError instanceof Error?sessionError.message:'Sesi belum dapat diperiksa.');
      setAccess('error');
      setAuthReady(true);
    });
    return()=>{active=false;subscription.unsubscribe();};
  },[]);

  useEffect(()=>{
    if(!authReady)return;
    if(!session){setAccess('signed-out');setData(null);router.replace('/');return;}
    let active=true;
    const controller=new AbortController();
    setAccess('loading-data');
    setError('');
    void fetch(`/api/admin?page=${page}`,{
      headers:{Authorization:`Bearer ${session.access_token}`},
      cache:'no-store',
      signal:controller.signal,
    }).then(async response=>{
      const body=await response.json() as DashboardData&{error?:string};
      if(!active)return;
      if(!response.ok){
        if(response.status===401)setAccess('signed-out');
        else if(response.status===403)setAccess('denied');
        else setAccess('error');
        setData(null);
        setError(body.error??'Dashboard belum dapat dimuat.');
        if(response.status===401||response.status===403)router.replace('/');
        return;
      }
      if(!active)return;
      setData(body);
      setAccess('ready');
    }).catch(fetchError=>{
      if(!active||fetchError instanceof DOMException&&fetchError.name==='AbortError')return;
      setAccess('error');
      setError(fetchError instanceof Error?fetchError.message:'Koneksi ke dashboard gagal.');
      setData(null);
    });
    return()=>{active=false;controller.abort();};
  },[authReady,session,page,reload,router]);

  async function review(application:Application,decision:'approved'|'rejected'){
    if(!session||reviewing)return;
    const reviewNote=(notes[application.user_id]??'').trim();
    if(decision==='rejected'&&!reviewNote){
      setMessage('Isi catatan peninjauan sebelum menolak pengajuan.');
      return;
    }
    setReviewing(application.user_id);
    setMessage('');
    setError('');
    try{
      const response=await fetch('/api/admin',{
        method:'PATCH',
        headers:{
          Authorization:`Bearer ${session.access_token}`,
          'Content-Type':'application/json',
        },
        body:JSON.stringify({userId:application.user_id,decision,reviewNote}),
      });
      const result=await response.json() as {error?:string};
      if(!response.ok)throw new Error(result.error??'Status pengajuan belum dapat diperbarui.');
      setMessage(decision==='approved'?'Identitas disetujui. Mahasiswa belum otomatis menjadi anggota kelompok.':'Pengajuan ditolak dan catatan disimpan.');
      setReload(value=>value+1);
    }catch(reviewError){
      setError(reviewError instanceof Error?reviewError.message:'Status pengajuan belum dapat diperbarui.');
    }finally{
      setReviewing(null);
    }
  }

  async function signOut(){
    try{
      const {error:signOutError}=await client().auth.signOut();
      if(signOutError)throw signOutError;
    }catch(signOutError){
      setError(signOutError instanceof Error?signOutError.message:'Tidak dapat keluar dari akun.');
    }
  }

  const email=session?.user.email??'';
  const notice=access==='loading'
    ? 'Memeriksa sesi akun…'
    : access==='loading-data'
      ? 'Memuat pengajuan dari Supabase…'
      : access==='signed-out'
        ? 'Masuk menggunakan akun yang sudah tersedia di Ruang Belajar Arab. Halaman ini tidak menyediakan sistem login terpisah.'
        : access==='denied'
          ? 'Akses ditolak. Akun ini bukan administrator yang dikonfigurasi.'
          : access==='unconfigured'
            ? 'Supabase belum dikonfigurasi pada aplikasi ini.'
            : error||'Dashboard belum dapat dimuat.';

  if(access!=='ready')return <main className="min-h-screen bg-[#f5f7f0] px-4 py-10 text-[#173f39]"><div className="mx-auto max-w-3xl"><Notice title={access==='denied'?'Akses ditolak':access==='signed-out'?'Masuk diperlukan':'Dashboard'} tone={access==='denied'||access==='error'||access==='unconfigured'?'error':'info'}>{notice}</Notice><a href="/" className="mt-4 inline-flex rounded-xl border border-[#d9e4d6] bg-white px-4 py-2 text-sm font-bold text-[#087f70] hover:bg-[#f4f8f0]">← Kembali ke Website</a></div></main>;

  return <div className="min-h-screen bg-[#f5f7f0] text-[#173f39] md:flex">
    <aside className="flex shrink-0 flex-col border-b border-[#e0e7d9] bg-white px-5 py-4 md:fixed md:inset-y-0 md:w-64 md:border-b-0 md:border-r md:px-6 md:py-7">
      <a href="/" className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e1f3df]"><img src="/hud.svg" alt="" className="h-11 w-11"/></span>
        <span><strong className="block text-sm leading-tight">Ruang Belajar<br/><span className="text-[#087f70]">Arab</span></strong><small className="mt-1 text-[10px] text-[#647970]">ADMINISTRATOR</small></span>
      </a>
      <p className="mb-2 mt-9 hidden px-3 text-[10px] font-extrabold tracking-[.15em] text-[#87958a] md:block">MENU UTAMA</p>
      <nav aria-label="Navigasi administrator" className="mt-5 flex gap-2 md:mt-0 md:flex-col">
        <span aria-current="page" className="flex items-center gap-3 rounded-xl bg-[#e5f3e5] px-4 py-3 text-sm font-bold text-[#087f70] md:shadow-[inset_3px_0_#087f70]"><span aria-hidden="true">▦</span>Dashboard</span>
        <a href="#pengajuan" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#647970]"><span aria-hidden="true">✓</span>Verifikasi mahasiswa</a>
      </nav>
      <div className="mt-auto hidden rounded-2xl bg-[#f0f6e9] p-4 text-xs leading-relaxed text-[#526c58] md:block">
        <strong className="mb-1 block text-[#173f39]">Akses terjaga</strong>
        Permintaan admin diverifikasi di server menggunakan sesi Supabase dan UID yang dikonfigurasi.
      </div>
    </aside>

    <main className="min-w-0 flex-1 px-4 pb-10 sm:px-7 md:ml-64 md:px-10">
      <header className="flex min-h-[78px] items-center justify-between gap-4 border-b border-[#e0e7d9]">
        <div><p className="text-xs font-bold uppercase tracking-[.13em] text-[#087f70]">Ruang Belajar Arab 2.0</p><h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Dashboard Admin</h1></div>
        <div className="flex items-center gap-3"><a href="/" className="rounded-xl border border-[#d9e4d6] bg-white px-4 py-2 text-sm font-bold text-[#087f70] hover:bg-[#f4f8f0]">← Kembali ke Website</a>{email&&<><span className="hidden max-w-48 truncate text-sm text-[#647970] sm:block">{email}</span><button type="button" onClick={()=>void signOut()} className="rounded-xl border border-[#d9e4d6] bg-white px-4 py-2 text-sm font-bold text-[#087f70] hover:bg-[#f4f8f0]">Keluar</button></>}</div>
      </header>

      <section className="mt-7" aria-labelledby="welcome-title">
        <p className="text-sm font-bold text-[#647970]">Ringkasan administrator</p>
        <h2 id="welcome-title" className="mt-1 text-xl font-extrabold">Verifikasi identitas mahasiswa ASC</h2>
      </section>

      {access==='ready'&&data&&<>
        {error&&<Notice title="Terjadi kesalahan" tone="error">{error}</Notice>}
        {message&&<Notice title="Informasi" tone="info">{message}</Notice>}
        <section aria-label="Statistik pengajuan" className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map(metric=><article key={metric.key} className="rounded-2xl border border-[#e0e7d9] bg-white p-4 shadow-[0_3px_0_#dce5d6]">
            <div className="flex items-start justify-between gap-2"><span className="text-xs font-bold leading-relaxed text-[#647970]">{metric.label}</span><span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#e8f4e5] text-lg text-[#087f70]">{metric.icon}</span></div>
            <p className="mt-3 text-3xl font-black text-[#087f70]">{data.stats[metric.key]}</p>
          </article>)}
        </section>

        <section id="pengajuan" className="mt-6 overflow-hidden rounded-2xl border border-[#e0e7d9] bg-white shadow-[0_3px_0_#dce5d6]" aria-labelledby="applications-title">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8eee4] px-5 py-5">
            <div><h2 id="applications-title" className="text-lg font-extrabold">Pengajuan identitas ASC</h2><p className="mt-1 text-sm text-[#647970]">Nama, NIM, kelompok yang diminta, status, dan catatan peninjauan</p></div>
            <button type="button" onClick={()=>setReload(value=>value+1)} className="rounded-xl bg-[#087f70] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#065c51]">Perbarui data</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <thead className="bg-[#f7f9f4] text-xs uppercase tracking-wide text-[#647970]"><tr>
                <th scope="col" className="px-5 py-4">Mahasiswa</th><th scope="col" className="px-4 py-4">NIM</th><th scope="col" className="px-4 py-4">Kelompok ASC</th><th scope="col" className="px-4 py-4">Status</th><th scope="col" className="px-4 py-4">Terakhir diperbarui</th><th scope="col" className="px-4 py-4">Catatan / tindakan</th>
              </tr></thead>
              <tbody className="divide-y divide-[#edf1e9]">
                {data.applications.map(application=><tr key={application.user_id} className="align-top">
                  <td className="px-5 py-4 font-bold">{application.full_name}</td>
                  <td className="px-4 py-4 font-mono text-xs">{application.nim}</td>
                  <td className="px-4 py-4">Kelompok {application.requested_group}</td>
                  <td className="px-4 py-4"><Status status={application.status}/></td>
                  <td className="whitespace-nowrap px-4 py-4 text-xs text-[#647970]">{formatDate(application.updated_at)}</td>
                  <td className="w-[300px] px-4 py-4">
                    {application.status==='pending'
                      ? <div className="grid gap-2">
                        <label className="sr-only" htmlFor={`note-${application.user_id}`}>Catatan peninjauan untuk {application.full_name}</label>
                        <textarea id={`note-${application.user_id}`} rows={2} maxLength={500} value={notes[application.user_id]??''} onChange={event=>setNotes(current=>({...current,[application.user_id]:event.target.value}))} placeholder="Catatan peninjauan (wajib saat menolak)" className="w-full resize-y rounded-lg border border-[#d9e4d6] px-3 py-2 text-xs focus:border-[#087f70] focus:outline-none"/>
                        <div className="flex gap-2">
                          <button type="button" disabled={!!reviewing} onClick={()=>void review(application,'approved')} className="rounded-lg bg-[#087f70] px-3 py-2 text-xs font-bold text-white disabled:opacity-50">{reviewing===application.user_id?'Menyimpan…':'Setujui'}</button>
                          <button type="button" disabled={!!reviewing} onClick={()=>void review(application,'rejected')} className="rounded-lg border border-[#d69c8d] bg-white px-3 py-2 text-xs font-bold text-[#9a4337] disabled:opacity-50">Tolak</button>
                        </div>
                      </div>
                      : <span className="text-xs text-[#647970]">{application.review_note||'—'}</span>}
                  </td>
                </tr>)}
                {data.applications.length===0&&<tr><td colSpan={6} className="px-6 py-12 text-center">
                  <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#e8f4e5] text-xl" aria-hidden="true">📋</span>
                  <strong className="block text-[#173f39]">Belum ada pengajuan</strong>
                  <span className="mt-1 block text-sm text-[#647970]">Pengajuan identitas mahasiswa akan tampil di sini.</span>
                </td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[#e8eee4] px-5 py-4 text-sm">
            <span className="text-[#647970]">Halaman {data.page} dari {data.totalPages}</span>
            <div className="flex gap-2">
              <button type="button" disabled={page<=1} onClick={()=>setPage(value=>Math.max(1,value-1))} className="rounded-lg border border-[#d9e4d6] bg-white px-3 py-2 font-semibold disabled:opacity-40">Sebelumnya</button>
              <button type="button" disabled={page>=data.totalPages} onClick={()=>setPage(value=>Math.min(data.totalPages,value+1))} className="rounded-lg border border-[#d9e4d6] bg-white px-3 py-2 font-semibold disabled:opacity-40">Berikutnya</button>
            </div>
          </div>
          <p className="border-t border-[#e8eee4] px-5 py-3 text-xs text-[#647970]">Persetujuan identitas hanya memperbarui status verifikasi. Keanggotaan kelompok tidak diubah otomatis.</p>
        </section>
      </>}
    </main>
  </div>;
}

function Status({status}:{status:Application['status']}){
  const labels={pending:'Menunggu',approved:'Disetujui',rejected:'Ditolak'};
  const styles={pending:'bg-[#fff4d8] text-[#805c1e]',approved:'bg-[#e2f4e7] text-[#176744]',rejected:'bg-[#ffebe5] text-[#9a4337]'};
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${styles[status]}`}>{labels[status]}</span>;
}

function formatDate(value:string){
  const date=new Date(value);
  return Number.isNaN(date.getTime())?'—':new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'short'}).format(date);
}

function Notice({title,tone,children}:{title:string;tone:'info'|'error';children:React.ReactNode}){
  const colors=tone==='error'?'border-[#f0c8bf] bg-[#fff0eb] text-[#8b3e31]':'border-[#cfe3dc] bg-[#edf6f1] text-[#31584b]';
  return <section role={tone==='error'?'alert':'status'} className={`mt-6 rounded-2xl border p-4 sm:p-5 ${colors}`}>
    <h2 className="text-base font-extrabold">{title}</h2><p className="mt-1 text-sm leading-relaxed">{children}</p>
  </section>;
}
