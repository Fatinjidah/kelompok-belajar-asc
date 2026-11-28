export type StudentIdentity={full_name:string;nim:string;requested_group:number;status:'pending'|'approved'|'rejected';review_note:string|null};
export function validateIdentity(name:string,nim:string,group:number):string|null{
 if(name.trim().length<2||name.trim().length>100)return 'Nama lengkap harus 2–100 karakter.';
 if(!/^[0-9]{6,20}$/.test(nim.trim()))return 'NIM harus terdiri dari 6–20 digit.';
 if(!Number.isInteger(group)||group<1||group>7)return 'Pilih kelompok 1–7.';
 return null;
}
