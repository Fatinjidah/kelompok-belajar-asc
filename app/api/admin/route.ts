import {createClient} from '@supabase/supabase-js';
import type {SupabaseClient} from '@supabase/supabase-js';
import {NextRequest,NextResponse} from 'next/server';

const pageSize=25;
const applicationColumns='user_id,full_name,nim,requested_group,status,review_note,updated_at';
const noSession={autoRefreshToken:false,persistSession:false,detectSessionInUrl:false};

type AdminAccess={client:SupabaseClient};
type AccessResult={access:AdminAccess}|{response:NextResponse};

export const runtime='nodejs';
export const dynamic='force-dynamic';

async function authorize(request:NextRequest):Promise<AccessResult>{
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRoleKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
  const adminUserId=process.env.ADMIN_USER_ID;
  if(!url||!anonKey||!serviceRoleKey||!adminUserId){
    return {response:NextResponse.json({error:'Admin API belum dikonfigurasi.'},{status:503})};
  }

  const authorization=request.headers.get('authorization')??'';
  const tokenMatch=/^Bearer\s+([^\s]+)$/i.exec(authorization);
  if(!tokenMatch)return {response:NextResponse.json({error:'Sesi diperlukan.'},{status:401})};

  try{
    const authClient=createClient(url,anonKey,{auth:noSession});
    const {data,error}=await authClient.auth.getUser(tokenMatch[1]);
    if(error||!data.user)return {response:NextResponse.json({error:'Sesi tidak valid atau kedaluwarsa.'},{status:401})};
    if(data.user.id!==adminUserId)return {response:NextResponse.json({error:'Akses ditolak.'},{status:403})};
  }catch(error){
    console.error('Admin access-token verification failed:',error);
    return {response:NextResponse.json({error:'Sesi belum dapat diverifikasi.'},{status:503})};
  }

  return {access:{client:createClient(url,serviceRoleKey,{auth:noSession})}};
}

export async function GET(request:NextRequest){
  const authorization=await authorize(request);
  if('response'in authorization)return authorization.response;
  if(request.nextUrl.searchParams.get('access')==='1'){
    return NextResponse.json({admin:true},{headers:{'Cache-Control':'no-store'}});
  }

  const requestedPage=Number(request.nextUrl.searchParams.get('page')??'1');
  if(!Number.isSafeInteger(requestedPage)||requestedPage<1||requestedPage>100000){
    return NextResponse.json({error:'Nomor halaman tidak valid.'},{status:400});
  }

  const start=(requestedPage-1)*pageSize;
  try{
    const table=authorization.access.client.from('asc_student_identity');
    const [applications,pending,approved,rejected]=await Promise.all([
      table.select(applicationColumns,{count:'exact'}).order('updated_at',{ascending:false}).range(start,start+pageSize-1),
      table.select('user_id',{count:'exact',head:true}).eq('status','pending'),
      table.select('user_id',{count:'exact',head:true}).eq('status','approved'),
      table.select('user_id',{count:'exact',head:true}).eq('status','rejected'),
    ]);
    const failed=[applications,pending,approved,rejected].find(result=>result.error);
    if(failed?.error){
      console.error('Admin dashboard query failed:',failed.error);
      return NextResponse.json({error:'Data dashboard belum dapat dimuat.'},{status:500});
    }

    const total=applications.count??0;
    return NextResponse.json({
      applications:applications.data,
      stats:{total,pending:pending.count??0,approved:approved.count??0,rejected:rejected.count??0},
      page:requestedPage,
      pageSize,
      totalPages:Math.max(1,Math.ceil(total/pageSize)),
    },{headers:{'Cache-Control':'no-store'}});
  }catch(error){
    console.error('Admin dashboard request failed:',error);
    return NextResponse.json({error:'Data dashboard belum dapat dimuat.'},{status:500});
  }
}

export async function PATCH(request:NextRequest){
  const authorization=await authorize(request);
  if('response'in authorization)return authorization.response;

  let body:unknown;
  try{body=await request.json();}catch{
    return NextResponse.json({error:'Isi permintaan tidak valid.'},{status:400});
  }
  if(!body||typeof body!=='object')return NextResponse.json({error:'Isi permintaan tidak valid.'},{status:400});

  const input=body as {userId?:unknown;decision?:unknown;reviewNote?:unknown};
  const validUuid=typeof input.userId==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.userId);
  if(!validUuid||(input.decision!=='approved'&&input.decision!=='rejected')){
    return NextResponse.json({error:'Identitas atau keputusan tidak valid.'},{status:400});
  }
  if(input.reviewNote!==undefined&&typeof input.reviewNote!=='string'){
    return NextResponse.json({error:'Catatan peninjauan tidak valid.'},{status:400});
  }
  const reviewNote=typeof input.reviewNote==='string'?input.reviewNote.trim():'';
  if(reviewNote.length>500)return NextResponse.json({error:'Catatan maksimal 500 karakter.'},{status:400});
  if(input.decision==='rejected'&&!reviewNote){
    return NextResponse.json({error:'Catatan wajib diisi untuk penolakan.'},{status:400});
  }

  try{
    const {data,error}=await authorization.access.client
      .from('asc_student_identity')
      .update({
        status:input.decision,
        review_note:reviewNote||null,
        updated_at:new Date().toISOString(),
      })
      .eq('user_id',input.userId)
      .eq('status','pending')
      .select(applicationColumns)
      .maybeSingle();

    if(error){
      console.error('Admin identity review failed:',error);
      if(error.code==='23505'){
        return NextResponse.json({error:'NIM sudah digunakan oleh identitas yang telah disetujui.'},{status:409});
      }
      return NextResponse.json({error:'Pengajuan belum dapat diperbarui.'},{status:500});
    }
    if(!data)return NextResponse.json({error:'Pengajuan tidak ditemukan atau sudah ditinjau.'},{status:409});
    return NextResponse.json({application:data},{headers:{'Cache-Control':'no-store'}});
  }catch(error){
    console.error('Admin review request failed:',error);
    return NextResponse.json({error:'Pengajuan belum dapat diperbarui.'},{status:500});
  }
}
