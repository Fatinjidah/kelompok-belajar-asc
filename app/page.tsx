import Root from '../components/Root';

export default function Home() {
  return (
    <>
      <Root />
      <footer className="relative mx-auto max-w-3xl px-6 pb-28 pt-8 text-center text-sm text-[#31584b]">
        <p className="mb-3 font-bold">Ruang Belajar Arab – Petualangan Hud-hud</p>
        <p className="mb-4">Media belajar bahasa Arab interaktif untuk latihan kosakata, empat maharah, Nahwu dan Sharaf. Login Google digunakan untuk autentikasi akun.</p>
        <nav aria-label="Informasi layanan" className="flex flex-wrap justify-center gap-5">
          <a className="underline" href="/privacy">Kebijakan Privasi</a>
          <a className="underline" href="/terms">Ketentuan Penggunaan</a>
        </nav>
      </footer>
    </>
  );
}
