export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f7f8ef] px-5 py-12 text-[#16483f]">
      <article className="mx-auto max-w-3xl rounded-3xl bg-white p-7 shadow-sm md:p-12">
        <a href="/" className="mb-6 inline-block font-semibold underline">← Kembali ke Ruang Belajar Arab</a>
        <p className="mb-3 text-sm font-bold tracking-widest text-emerald-700">PETUALANGAN HUD-HUD</p>
        <h1 className="mb-3 text-3xl font-bold">Kebijakan Privasi</h1>
        <p className="mb-8 text-sm text-gray-500">Terakhir diperbarui: 28 November 2026</p>
        <section className="space-y-6 leading-relaxed">
          <div><h2 className="mb-2 text-xl font-bold">1. Tentang layanan</h2><p>Ruang Belajar Arab adalah media pembelajaran bahasa Arab interaktif bagi mahasiswa, dengan latihan kosakata, empat maharah, Nahwu, Sharaf, dan aktivitas kelompok.</p></div>
          <div><h2 className="mb-2 text-xl font-bold">2. Data yang diproses</h2><p>Jika menggunakan Google Login, layanan autentikasi menerima identitas akun, alamat email, serta informasi profil dasar yang diberikan Google sesuai izin yang ditampilkan. Informasi tersebut digunakan untuk autentikasi dan pengelolaan akun. Aplikasi juga memproses nama, NIM, pilihan kelompok ASC, status validasi, progres latihan, XP, lencana, kehadiran, serta rekaman suara dan komentar mentor apabila fitur terkait digunakan. Sebagian data aktivitas belajar dapat disimpan secara lokal di browser.</p></div>
          <div><h2 className="mb-2 text-xl font-bold">3. Tujuan penggunaan</h2><p>Data digunakan untuk menyediakan akses akun, memvalidasi identitas dan kelompok mahasiswa, menyimpan progres pembelajaran, menampilkan aktivitas dan peringkat belajar, memberikan umpan balik, serta mengelola keamanan layanan. Akses Google yang diperlukan adalah untuk masuk ke akun, bukan membaca Gmail atau berkas Google Drive.</p></div>
          <div><h2 className="mb-2 text-xl font-bold">4. Akses dan penyedia layanan</h2><p>Google menyediakan autentikasi, Supabase menyediakan autentikasi, database dan penyimpanan rekaman, serta Vercel menyediakan hosting website. Pengelola dapat mengakses informasi identitas untuk administrasi dan validasi. Mentor yang diberi hak akses dapat meninjau rekaman anggota kelompoknya. Nama tampilan dan skor tertentu dapat muncul dalam peringkat belajar. Data akun Google digunakan untuk keperluan akun dan pembelajaran, bukan untuk penjualan data atau iklan yang ditargetkan.</p></div>
          <div><h2 className="mb-2 text-xl font-bold">5. Keamanan dan penyimpanan</h2><p>Pengelola menggunakan pembatasan akses akun dan database untuk melindungi data. Tidak ada sistem yang dapat menjamin keamanan mutlak. Data disimpan selama diperlukan untuk pengoperasian akun dan layanan pembelajaran. Data lokal dapat hilang jika penyimpanan browser dihapus atau perangkat diganti.</p></div>
          <div><h2 className="mb-2 text-xl font-bold">6. Hak pengguna dan penghapusan data</h2><p>Pengguna dapat meminta akses, koreksi, atau penghapusan data dan akun melalui email dukungan di bawah. Pengelola akan memeriksa identitas pemohon dan menindaklanjuti permintaan sesuai kewajiban yang berlaku. Pengguna juga dapat mencabut akses Google melalui pengaturan akun Google; pencabutan akses tidak otomatis menghapus data yang sudah tersimpan di aplikasi.</p></div>
          <div><h2 className="mb-2 text-xl font-bold">7. Kontak</h2><p>Untuk pertanyaan privasi, permintaan penghapusan akun, dan laporan masalah keamanan, hubungi <a className="break-all underline" href="mailto:fatinsajidah121@gmail.com">fatinsajidah121@gmail.com</a>.</p></div>
        </section>
        <nav className="mt-10 border-t pt-6 text-sm"><a className="underline" href="/terms">Ketentuan Penggunaan</a></nav>
      </article>
    </main>
  );
}
