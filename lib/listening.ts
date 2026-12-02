export type ListeningDifficulty = 'mudah' | 'sedang' | 'sulit';
export type ListeningTopic = 'dialog' | 'announcement' | 'story' | 'academic';
export type ListeningItem = { id:string; difficulty:ListeningDifficulty; topic:ListeningTopic; title:string; context:string; audio:string; question:string; choices:string[]; answer:number; explanation:string; vocabulary:[string,string][] };
const raw: Omit<ListeningItem,'id'>[] = 
[
  {
    "difficulty": "mudah",
    "topic": "dialog",
    "title": "Perkenalan mahasiswa",
    "context": "Percakapan di kampus",
    "audio": "السَّلَامُ عَلَيْكِ يَا مَرْيَمُ. وَعَلَيْكِ السَّلَامُ يَا عَائِشَةُ. مَا اسْمُكِ الْكَامِلُ؟ اسْمِي مَرْيَمُ حَسَنٌ.",
    "question": "Siapakah nama lengkap mahasiswi yang diperkenalkan?",
    "choices": [
      "عَائِشَةُ حَسَنٌ",
      "مَرْيَمُ حَسَنٌ",
      "مَرْيَمُ عَلِيٌّ",
      "فَاطِمَةُ حَسَنٌ"
    ],
    "answer": 1,
    "explanation": "Mariam menyebutkan namanya: مَرْيَمُ حَسَنٌ.",
    "vocabulary": [
      [
        "الِاسْمُ",
        "nama"
      ],
      [
        "كَامِلٌ",
        "lengkap"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "dialog",
    "title": "Jadwal kuliah",
    "context": "Percakapan antarmahasiswa",
    "audio": "مَتَى تَبْدَأُ مُحَاضَرَةُ اللُّغَةِ الْعَرَبِيَّةِ؟ تَبْدَأُ فِي السَّاعَةِ الثَّامِنَةِ صَبَاحًا.",
    "question": "Pukul berapa perkuliahan bahasa Arab dimulai?",
    "choices": [
      "Pukul tujuh pagi",
      "Pukul delapan pagi",
      "Pukul sembilan pagi",
      "Pukul delapan malam"
    ],
    "answer": 1,
    "explanation": "Ungkapan الثَّامِنَةِ صَبَاحًا berarti pukul delapan pagi.",
    "vocabulary": [
      [
        "مُحَاضَرَةٌ",
        "perkuliahan"
      ],
      [
        "صَبَاحًا",
        "pagi"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "dialog",
    "title": "Mencari perpustakaan",
    "context": "Percakapan di lingkungan kampus",
    "audio": "عَفْوًا، أَيْنَ الْمَكْتَبَةُ؟ الْمَكْتَبَةُ فِي الطَّابِقِ الثَّانِي، بِجَانِبِ الْمُخْتَبَرِ.",
    "question": "Di lantai berapa perpustakaan berada?",
    "choices": [
      "Lantai pertama",
      "Lantai kedua",
      "Lantai ketiga",
      "Lantai dasar"
    ],
    "answer": 1,
    "explanation": "الطَّابِقِ الثَّانِي berarti lantai kedua.",
    "vocabulary": [
      [
        "الْمَكْتَبَةُ",
        "perpustakaan"
      ],
      [
        "الطَّابِقُ",
        "lantai"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "dialog",
    "title": "Membeli alat tulis",
    "context": "Percakapan di toko",
    "audio": "أُرِيدُ قَلَمَيْنِ مِنْ فَضْلِكَ. ثَمَنُ الْقَلَمِ الْوَاحِدِ خَمْسَةُ رِيَالَاتٍ.",
    "question": "Berapa harga dua pena?",
    "choices": [
      "Lima rial",
      "Delapan rial",
      "Sepuluh rial",
      "Lima belas rial"
    ],
    "answer": 2,
    "explanation": "Satu pena seharga lima rial; dua pena berharga sepuluh rial.",
    "vocabulary": [
      [
        "قَلَمٌ",
        "pena"
      ],
      [
        "ثَمَنٌ",
        "harga"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "dialog",
    "title": "Rencana akhir pekan",
    "context": "Percakapan dua teman",
    "audio": "مَاذَا سَتَفْعَلُ يَوْمَ الْجُمُعَةِ؟ سَأَزُورُ جَدِّي وَجَدَّتِي فِي الْقَرْيَةِ.",
    "question": "Apa rencana pembicara pada hari Jumat?",
    "choices": [
      "Mengunjungi kakek dan nenek",
      "Pergi ke perpustakaan",
      "Berolahraga di kampus",
      "Membeli buku"
    ],
    "answer": 0,
    "explanation": "Pembicara akan mengunjungi kakek dan nenek di desa.",
    "vocabulary": [
      [
        "أَزُورُ",
        "saya mengunjungi"
      ],
      [
        "الْقَرْيَةُ",
        "desa"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "announcement",
    "title": "Perubahan jadwal kelas",
    "context": "Pengumuman kampus",
    "audio": "إِعْلَانٌ لِلطُّلَّابِ: لَا تُوجَدُ مُحَاضَرَةٌ يَوْمَ الْخَمِيسِ بِسَبَبِ مَرَضِ الْمُحَاضِرِ.",
    "question": "Pada hari apa perkuliahan ditiadakan?",
    "choices": [
      "Senin",
      "Rabu",
      "Kamis",
      "Jumat"
    ],
    "answer": 2,
    "explanation": "Pengumuman menyebutkan يَوْمَ الْخَمِيسِ, yaitu hari Kamis.",
    "vocabulary": [
      [
        "إِعْلَانٌ",
        "pengumuman"
      ],
      [
        "مَرَضٌ",
        "sakit"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "announcement",
    "title": "Jam buka perpustakaan",
    "context": "Informasi layanan kampus",
    "audio": "تَفْتَحُ الْمَكْتَبَةُ أَبْوَابَهَا مِنَ السَّاعَةِ الثَّامِنَةِ صَبَاحًا إِلَى السَّاعَةِ الرَّابِعَةِ مَسَاءً.",
    "question": "Pukul berapa perpustakaan tutup?",
    "choices": [
      "Pukul dua siang",
      "Pukul tiga sore",
      "Pukul empat sore",
      "Pukul lima sore"
    ],
    "answer": 2,
    "explanation": "Perpustakaan tutup pada السَّاعَةِ الرَّابِعَةِ مَسَاءً.",
    "vocabulary": [
      [
        "تَفْتَحُ",
        "membuka"
      ],
      [
        "مَسَاءً",
        "sore"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "announcement",
    "title": "Keberangkatan bus",
    "context": "Pengumuman transportasi",
    "audio": "سَتَنْطَلِقُ حَافِلَةُ الْجَامِعَةِ فِي السَّاعَةِ السَّابِعَةِ وَالنِّصْفِ مِنَ الْبَوَّابَةِ الثَّانِيَةِ.",
    "question": "Dari gerbang nomor berapa bus berangkat?",
    "choices": [
      "Gerbang pertama",
      "Gerbang kedua",
      "Gerbang ketiga",
      "Gerbang keempat"
    ],
    "answer": 1,
    "explanation": "Bus berangkat dari الْبَوَّابَةِ الثَّانِيَةِ, gerbang kedua.",
    "vocabulary": [
      [
        "حَافِلَةٌ",
        "bus"
      ],
      [
        "بَوَّابَةٌ",
        "gerbang"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "announcement",
    "title": "Pertemuan organisasi",
    "context": "Pengumuman kegiatan mahasiswa",
    "audio": "يَدْعُو نَادِي الطُّلَّابِ أَعْضَاءَهُ إِلَى اجْتِمَاعٍ يَوْمَ الِاثْنَيْنِ فِي قَاعَةِ النَّشَاطَاتِ.",
    "question": "Di mana pertemuan klub mahasiswa dilaksanakan?",
    "choices": [
      "Di perpustakaan",
      "Di ruang kelas",
      "Di aula kegiatan",
      "Di laboratorium"
    ],
    "answer": 2,
    "explanation": "Pertemuan berlangsung di قَاعَةِ النَّشَاطَاتِ.",
    "vocabulary": [
      [
        "نَادٍ",
        "klub"
      ],
      [
        "قَاعَةٌ",
        "aula"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "announcement",
    "title": "Barang hilang",
    "context": "Pengumuman di masjid kampus",
    "audio": "عُثِرَ عَلَى مِظَلَّةٍ سَوْدَاءَ قُرْبَ الْمَسْجِدِ. مَنْ فَقَدَهَا فَلْيَتَوَجَّهْ إِلَى مَكْتَبِ الْأَمَانَاتِ.",
    "question": "Barang apakah yang ditemukan?",
    "choices": [
      "Tas hitam",
      "Payung hitam",
      "Buku hitam",
      "Dompet hitam"
    ],
    "answer": 1,
    "explanation": "مِظَلَّةٌ berarti payung.",
    "vocabulary": [
      [
        "مِظَلَّةٌ",
        "payung"
      ],
      [
        "سَوْدَاءُ",
        "hitam"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "story",
    "title": "Kebiasaan membaca",
    "context": "Cerita singkat mahasiswa",
    "audio": "تَسْتَيْقِظُ سَارَةُ مُبَكِّرًا كُلَّ يَوْمٍ، ثُمَّ تَقْرَأُ كِتَابًا عَرَبِيًّا قَبْلَ الذَّهَابِ إِلَى الْجَامِعَةِ.",
    "question": "Apa yang dilakukan Sarah sebelum pergi ke universitas?",
    "choices": [
      "Membaca buku bahasa Arab",
      "Menonton televisi",
      "Bermain olahraga",
      "Memasak sarapan"
    ],
    "answer": 0,
    "explanation": "Sarah membaca buku berbahasa Arab sebelum berangkat ke kampus.",
    "vocabulary": [
      [
        "تَسْتَيْقِظُ",
        "bangun"
      ],
      [
        "تَقْرَأُ",
        "membaca"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "story",
    "title": "Perjalanan ke kampus",
    "context": "Cerita kegiatan harian",
    "audio": "يَذْهَبُ أَحْمَدُ إِلَى الْجَامِعَةِ مَاشِيًا مَعَ صَدِيقِهِ، لِأَنَّ بَيْتَهُ قَرِيبٌ مِنَ الْحَرَمِ الْجَامِعِيِّ.",
    "question": "Bagaimana Ahmad pergi ke kampus?",
    "choices": [
      "Dengan bus",
      "Dengan sepeda",
      "Berjalan kaki",
      "Dengan kereta"
    ],
    "answer": 2,
    "explanation": "Kata مَاشِيًا menunjukkan bahwa Ahmad berjalan kaki.",
    "vocabulary": [
      [
        "مَاشِيًا",
        "berjalan kaki"
      ],
      [
        "قَرِيبٌ",
        "dekat"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "story",
    "title": "Sarapan keluarga",
    "context": "Cerita di rumah",
    "audio": "تُعِدُّ الْأُمُّ الْفَطُورَ فِي الصَّبَاحِ. وَتَضَعُ الْخُبْزَ وَالْحَلِيبَ عَلَى الْمَائِدَةِ.",
    "question": "Makanan dan minuman apa yang disiapkan ibu?",
    "choices": [
      "Nasi dan teh",
      "Roti dan susu",
      "Buah dan air",
      "Telur dan kopi"
    ],
    "answer": 1,
    "explanation": "Ibu meletakkan roti dan susu di meja.",
    "vocabulary": [
      [
        "الْفَطُورُ",
        "sarapan"
      ],
      [
        "الْحَلِيبُ",
        "susu"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "story",
    "title": "Cuaca hujan",
    "context": "Cerita aktivitas sehari-hari",
    "audio": "كَانَ الْجَوُّ مُمْطِرًا الْيَوْمَ، لِذَلِكَ بَقِيَ خَالِدٌ فِي الْبَيْتِ وَلَمْ يَخْرُجْ لِلْعِبِ.",
    "question": "Mengapa Khalid tetap berada di rumah?",
    "choices": [
      "Karena sedang hujan",
      "Karena sedang sakit",
      "Karena harus belajar di kampus",
      "Karena rumahnya jauh"
    ],
    "answer": 0,
    "explanation": "Cuaca sedang hujan, sehingga Khalid tidak keluar bermain.",
    "vocabulary": [
      [
        "مُمْطِرٌ",
        "hujan"
      ],
      [
        "بَقِيَ",
        "tetap tinggal"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "story",
    "title": "Kunjungan keluarga",
    "context": "Cerita tentang keluarga",
    "audio": "تَجْتَمِعُ أُسْرَةُ فَاطِمَةَ كُلَّ يَوْمِ أَحَدٍ لِزِيَارَةِ الْجَدِّ فِي بَيْتِهِ.",
    "question": "Kapan keluarga Fatimah mengunjungi kakek?",
    "choices": [
      "Setiap Jumat",
      "Setiap Sabtu",
      "Setiap Minggu",
      "Setiap Senin"
    ],
    "answer": 2,
    "explanation": "يَوْمِ أَحَدٍ berarti hari Minggu.",
    "vocabulary": [
      [
        "تَجْتَمِعُ",
        "berkumpul"
      ],
      [
        "زِيَارَةٌ",
        "kunjungan"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "academic",
    "title": "Meminjam kamus",
    "context": "Situasi belajar di perpustakaan",
    "audio": "طَلَبَ الطَّالِبُ مِنَ الْمُوَظَّفِ أَنْ يُعِيرَهُ مُعْجَمًا عَرَبِيًّا لِيَسْتَعِينَ بِهِ فِي دِرَاسَتِهِ.",
    "question": "Benda apakah yang dipinjam mahasiswa?",
    "choices": [
      "Buku sejarah",
      "Kamus bahasa Arab",
      "Majalah ilmiah",
      "Komputer"
    ],
    "answer": 1,
    "explanation": "Mahasiswa meminjam مُعْجَمًا عَرَبِيًّا, yaitu kamus bahasa Arab.",
    "vocabulary": [
      [
        "مُعْجَمٌ",
        "kamus"
      ],
      [
        "يُعِيرُ",
        "meminjamkan"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "academic",
    "title": "Batas pengumpulan tugas",
    "context": "Instruksi dosen",
    "audio": "طَلَبَ الْمُحَاضِرُ مِنَ الطُّلَّابِ تَسْلِيمَ الْوَاجِبِ قَبْلَ يَوْمِ الْجُمُعَةِ.",
    "question": "Kapan tugas harus dikumpulkan?",
    "choices": [
      "Sebelum hari Jumat",
      "Setelah hari Jumat",
      "Pada hari Minggu",
      "Pada akhir bulan"
    ],
    "answer": 0,
    "explanation": "قَبْلَ يَوْمِ الْجُمُعَةِ berarti sebelum hari Jumat.",
    "vocabulary": [
      [
        "تَسْلِيمٌ",
        "penyerahan"
      ],
      [
        "الْوَاجِبُ",
        "tugas"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "academic",
    "title": "Durasi ujian",
    "context": "Informasi ujian",
    "audio": "يَبْدَأُ الِامْتِحَانُ فِي السَّاعَةِ التَّاسِعَةِ صَبَاحًا وَيَنْتَهِي فِي السَّاعَةِ الْحَادِيَةَ عَشْرَةَ.",
    "question": "Berapa lama ujian berlangsung?",
    "choices": [
      "Satu jam",
      "Dua jam",
      "Tiga jam",
      "Empat jam"
    ],
    "answer": 1,
    "explanation": "Ujian berlangsung dari pukul sembilan hingga sebelas, yaitu dua jam.",
    "vocabulary": [
      [
        "الِامْتِحَانُ",
        "ujian"
      ],
      [
        "يَنْتَهِي",
        "berakhir"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "academic",
    "title": "Topik penelitian kelompok",
    "context": "Diskusi mahasiswa",
    "audio": "يَعْمَلُ الْفَرِيقُ عَلَى بَحْثٍ عَنْ تَعْلِيمِ اللُّغَةِ الْعَرَبِيَّةِ لِلنَّاطِقِينَ بِغَيْرِهَا.",
    "question": "Apa topik penelitian kelompok tersebut?",
    "choices": [
      "Sejarah sastra Arab",
      "Pengajaran bahasa Arab bagi nonpenutur",
      "Ekonomi syariah",
      "Penerjemahan puisi"
    ],
    "answer": 1,
    "explanation": "Topiknya adalah pengajaran bahasa Arab bagi penutur bahasa lain.",
    "vocabulary": [
      [
        "بَحْثٌ",
        "penelitian"
      ],
      [
        "تَعْلِيمٌ",
        "pengajaran"
      ]
    ]
  },
  {
    "difficulty": "mudah",
    "topic": "academic",
    "title": "Menulis laporan",
    "context": "Kegiatan mahasiswa",
    "audio": "اِسْتَخْدَمَتِ الطَّالِبَةُ الْحَاسُوبَ لِكِتَابَةِ تَقْرِيرٍ عَنْ نَتَائِجِ الْمُقَابَلَةِ.",
    "question": "Alat apa yang digunakan mahasiswi untuk menulis laporan?",
    "choices": [
      "Telepon",
      "Kamus",
      "Komputer",
      "Perekam suara"
    ],
    "answer": 2,
    "explanation": "الْحَاسُوبُ berarti komputer.",
    "vocabulary": [
      [
        "الْحَاسُوبُ",
        "komputer"
      ],
      [
        "تَقْرِيرٌ",
        "laporan"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "dialog",
    "title": "Konsultasi judul penelitian",
    "context": "Percakapan mahasiswa dan dosen",
    "audio": "يَا دُكْتُورَةُ، أُرِيدُ مَوْعِدًا لِمُنَاقَشَةِ عُنْوَانِ بَحْثِي. يُمْكِنُنَا اللِّقَاءُ يَوْمَ الثُّلَاثَاءِ بَعْدَ الظُّهْرِ.",
    "question": "Apa tujuan mahasiswa meminta waktu bertemu?",
    "choices": [
      "Membahas judul penelitian",
      "Meminjam ruang kelas",
      "Mengumpulkan biaya kuliah",
      "Membatalkan ujian"
    ],
    "answer": 0,
    "explanation": "Mahasiswa ingin membahas عُنْوَانِ بَحْثِي, judul penelitiannya.",
    "vocabulary": [
      [
        "مَوْعِدٌ",
        "janji/waktu"
      ],
      [
        "عُنْوَانٌ",
        "judul"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "dialog",
    "title": "Meminta penjelasan ulang",
    "context": "Percakapan di kelas",
    "audio": "عَفْوًا يَا أُسْتَاذُ، لَمْ أَفْهَمِ الْجُزْءَ الْأَخِيرَ مِنَ الشَّرْحِ. هَلْ يُمْكِنُكَ إِعَادَتُهُ؟",
    "question": "Mengapa mahasiswa meminta dosen mengulang penjelasan?",
    "choices": [
      "Suara dosen terlalu keras",
      "Ia belum memahami bagian akhir",
      "Ia terlambat masuk kelas",
      "Ia tidak membawa buku"
    ],
    "answer": 1,
    "explanation": "Mahasiswa mengatakan لَمْ أَفْهَمِ, belum memahami bagian terakhir.",
    "vocabulary": [
      [
        "الشَّرْحُ",
        "penjelasan"
      ],
      [
        "إِعَادَةٌ",
        "pengulangan"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "dialog",
    "title": "Menentukan waktu diskusi",
    "context": "Percakapan kelompok penelitian",
    "audio": "مَا رَأْيُكُمْ أَنْ نَلْتَقِيَ يَوْمَ الثُّلَاثَاءِ فِي السَّاعَةِ الْعَاشِرَةِ صَبَاحًا بِالْمَكْتَبَةِ؟ مُنَاسِبٌ، سَأَحْضُرُ فِي الْمَوْعِدِ.",
    "question": "Kapan dan di mana kelompok akan bertemu?",
    "choices": [
      "Senin pukul sembilan di kelas",
      "Selasa pukul sepuluh di perpustakaan",
      "Rabu pukul sepuluh di laboratorium",
      "Kamis pukul sebelas di aula"
    ],
    "answer": 1,
    "explanation": "Pertemuan dijadwalkan hari Selasa pukul sepuluh pagi di perpustakaan.",
    "vocabulary": [
      [
        "مُنَاسِبٌ",
        "sesuai"
      ],
      [
        "أَحْضُرُ",
        "saya hadir"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "dialog",
    "title": "Meminta maaf atas keterlambatan",
    "context": "Percakapan di ruang kelas",
    "audio": "أَعْتَذِرُ عَنِ التَّأَخُّرِ يَا صَدِيقِي، فَقَدْ كَانَ الطَّرِيقُ مُزْدَحِمًا بِالسَّيَّارَاتِ.",
    "question": "Apa penyebab keterlambatan pembicara?",
    "choices": [
      "Kendaraan rusak",
      "Jalanan padat",
      "Hujan deras",
      "Bangun terlambat"
    ],
    "answer": 1,
    "explanation": "Pembicara menyebutkan الطَّرِيقُ مُزْدَحِمًا, jalanan padat.",
    "vocabulary": [
      [
        "التَّأَخُّرُ",
        "keterlambatan"
      ],
      [
        "مُزْدَحِمٌ",
        "padat"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "dialog",
    "title": "Memesan makanan",
    "context": "Percakapan di kantin",
    "audio": "أُرِيدُ شَطِيرَةً وَعَصِيرًا، وَلَكِنْ مِنْ فَضْلِكَ لَا تُضِفْ سُكَّرًا إِلَى الْعَصِيرِ.",
    "question": "Apa permintaan khusus pembeli?",
    "choices": [
      "Menambah es",
      "Tidak menambahkan gula",
      "Mengganti roti",
      "Membawa makanan pulang"
    ],
    "answer": 1,
    "explanation": "Pembeli meminta agar gula tidak ditambahkan ke jus.",
    "vocabulary": [
      [
        "شَطِيرَةٌ",
        "roti lapis"
      ],
      [
        "سُكَّرٌ",
        "gula"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "announcement",
    "title": "Perubahan ruang seminar",
    "context": "Pengumuman akademik",
    "audio": "نُعْلِنُ أَنَّ نَدْوَةَ الْيَوْمِ نُقِلَتْ مِنَ الْقَاعَةِ رَقْمَ مِائَتَيْنِ وَوَاحِدٍ إِلَى الْقَاعَةِ ثَلَاثِمِائَةٍ وَخَمْسَةٍ.",
    "question": "Di ruang nomor berapa seminar sekarang dilaksanakan?",
    "choices": [
      "201",
      "205",
      "301",
      "305"
    ],
    "answer": 3,
    "explanation": "Seminar dipindahkan ke ruang tiga ratus lima.",
    "vocabulary": [
      [
        "نَدْوَةٌ",
        "seminar"
      ],
      [
        "نُقِلَتْ",
        "dipindahkan"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "announcement",
    "title": "Batas pendaftaran",
    "context": "Pengumuman program beasiswa",
    "audio": "يَنْتَهِي التَّسْجِيلُ فِي بَرْنَامَجِ الْمِنْحَةِ يَوْمَ الْخَامِسَ عَشَرَ مِنْ شَعْبَانَ، وَلَنْ تُقْبَلَ الطَّلَبَاتُ بَعْدَ ذَلِكَ.",
    "question": "Kapan pendaftaran program beasiswa berakhir?",
    "choices": [
      "10 Syakban",
      "15 Syakban",
      "20 Syakban",
      "25 Syakban"
    ],
    "answer": 1,
    "explanation": "Batas pendaftaran adalah tanggal lima belas bulan Syakban.",
    "vocabulary": [
      [
        "مِنْحَةٌ",
        "beasiswa"
      ],
      [
        "طَلَبٌ",
        "permohonan"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "announcement",
    "title": "Jadwal setelah istirahat",
    "context": "Pengumuman perkuliahan",
    "audio": "بَعْدَ فَتْرَةِ الِاسْتِرَاحَةِ، سَتُسْتَأْنَفُ الْمُحَاضَرَاتُ فِي السَّاعَةِ الْوَاحِدَةِ وَالنِّصْفِ بَعْدَ الظُّهْرِ.",
    "question": "Pukul berapa perkuliahan dilanjutkan?",
    "choices": [
      "12.30",
      "13.00",
      "13.30",
      "14.30"
    ],
    "answer": 2,
    "explanation": "الْوَاحِدَةِ وَالنِّصْفِ بَعْدَ الظُّهْرِ berarti pukul 13.30.",
    "vocabulary": [
      [
        "فَتْرَةٌ",
        "periode"
      ],
      [
        "تُسْتَأْنَفُ",
        "dilanjutkan kembali"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "announcement",
    "title": "Dokumen beasiswa",
    "context": "Pengumuman administrasi akademik",
    "audio": "عَلَى الْمُتَقَدِّمِينَ لِلْمِنْحَةِ تَقْدِيمُ كَشْفِ الدَّرَجَاتِ وَرِسَالَةِ الدَّافِعِيَّةِ قَبْلَ الْمَوْعِدِ النِّهَائِيِّ.",
    "question": "Dokumen apa yang harus diserahkan pelamar?",
    "choices": [
      "Kartu identitas dan paspor",
      "Transkrip nilai dan surat motivasi",
      "Sertifikat bahasa dan foto",
      "Proposal dan surat rekomendasi saja"
    ],
    "answer": 1,
    "explanation": "Pengumuman menyebut كَشْفِ الدَّرَجَاتِ dan رِسَالَةِ الدَّافِعِيَّةِ.",
    "vocabulary": [
      [
        "كَشْفُ الدَّرَجَاتِ",
        "transkrip nilai"
      ],
      [
        "الدَّافِعِيَّةُ",
        "motivasi"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "announcement",
    "title": "Pemeliharaan jaringan",
    "context": "Pengumuman layanan teknologi",
    "audio": "سَيَتَوَقَّفُ شَبَكَةُ الْإِنْتَرْنِتِ فِي الْحَرَمِ الْجَامِعِيِّ لِلصِّيَانَةِ مِنَ السَّاعَةِ الْحَادِيَةَ عَشْرَةَ لَيْلًا حَتَّى الْوَاحِدَةِ بَعْدَ مُنْتَصَفِ اللَّيْلِ.",
    "question": "Berapa lama jaringan internet dihentikan?",
    "choices": [
      "Satu jam",
      "Dua jam",
      "Tiga jam",
      "Empat jam"
    ],
    "answer": 1,
    "explanation": "Pemeliharaan berlangsung dari pukul 23.00 hingga 01.00, selama dua jam.",
    "vocabulary": [
      [
        "صِيَانَةٌ",
        "pemeliharaan"
      ],
      [
        "مُنْتَصَفُ اللَّيْلِ",
        "tengah malam"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "story",
    "title": "Metode pengumpulan data",
    "context": "Cerita penelitian mahasiswa",
    "audio": "جَمَعَتْ هُدَى الْبَيَانَاتِ مِنْ خِلَالِ الْمُقَابَلَاتِ وَالِاسْتِبَانَاتِ، ثُمَّ قَارَنَتْ بَيْنَ النَّتَائِجِ.",
    "question": "Metode apa yang digunakan Huda untuk mengumpulkan data?",
    "choices": [
      "Observasi dan eksperimen",
      "Wawancara dan kuesioner",
      "Studi pustaka saja",
      "Diskusi kelompok saja"
    ],
    "answer": 1,
    "explanation": "Huda menggunakan الْمُقَابَلَاتِ dan الِاسْتِبَانَاتِ.",
    "vocabulary": [
      [
        "بَيَانَاتٌ",
        "data"
      ],
      [
        "اِسْتِبَانَةٌ",
        "kuesioner"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "story",
    "title": "Kunjungan museum",
    "context": "Cerita kegiatan kelas",
    "audio": "زَارَ الطُّلَّابُ الْمُتْحَفَ التَّارِيخِيَّ، وَشَرَحَ الْمُرْشِدُ لَهُمْ مَخْطُوطَاتٍ عَرَبِيَّةً قَدِيمَةً.",
    "question": "Apa yang dijelaskan pemandu kepada para mahasiswa?",
    "choices": [
      "Peta kota",
      "Manuskrip Arab kuno",
      "Alat musik modern",
      "Koleksi pakaian"
    ],
    "answer": 1,
    "explanation": "Pemandu menjelaskan مَخْطُوطَاتٍ عَرَبِيَّةً قَدِيمَةً.",
    "vocabulary": [
      [
        "مُتْحَفٌ",
        "museum"
      ],
      [
        "مَخْطُوطَةٌ",
        "manuskrip"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "story",
    "title": "Menabung untuk laptop",
    "context": "Cerita kehidupan mahasiswa",
    "audio": "يُوَفِّرُ عَلِيٌّ جُزْءًا مِنْ مَصْرُوفِهِ كُلَّ شَهْرٍ، لِيَشْتَرِيَ حَاسُوبًا مَحْمُولًا يَسْتَخْدِمُهُ فِي الدِّرَاسَةِ.",
    "question": "Mengapa Ali menabung sebagian uang bulanannya?",
    "choices": [
      "Membayar perjalanan",
      "Membeli laptop untuk belajar",
      "Membeli kendaraan",
      "Membayar biaya seminar"
    ],
    "answer": 1,
    "explanation": "Ali menabung untuk membeli حَاسُوبًا مَحْمُولًا.",
    "vocabulary": [
      [
        "يُوَفِّرُ",
        "menabung/menghemat"
      ],
      [
        "مَصْرُوفٌ",
        "uang belanja"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "story",
    "title": "Kereta terlambat",
    "context": "Cerita perjalanan",
    "audio": "تَأَخَّرَ الْقِطَارُ ثَلَاثِينَ دَقِيقَةً بِسَبَبِ مُشْكِلَةٍ فَنِّيَّةٍ فِي الْمُحَرِّكِ.",
    "question": "Berapa lama kereta mengalami keterlambatan?",
    "choices": [
      "15 menit",
      "20 menit",
      "30 menit",
      "45 menit"
    ],
    "answer": 2,
    "explanation": "ثَلَاثِينَ دَقِيقَةً berarti tiga puluh menit.",
    "vocabulary": [
      [
        "تَأَخَّرَ",
        "terlambat"
      ],
      [
        "مُحَرِّكٌ",
        "mesin"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "story",
    "title": "Aksi lingkungan",
    "context": "Cerita kegiatan relawan",
    "audio": "نَظَّفَ أَعْضَاءُ الْفَرِيقِ الشَّاطِئَ مِنَ النُّفَايَاتِ، ثُمَّ غَرَسُوا أَشْجَارًا قَرِيبَةً مِنَ الْبَحْرِ.",
    "question": "Dua kegiatan apa yang dilakukan anggota tim?",
    "choices": [
      "Membersihkan pantai dan menanam pohon",
      "Membangun jembatan dan rumah",
      "Mengecat sekolah dan masjid",
      "Mengumpulkan buku dan pakaian"
    ],
    "answer": 0,
    "explanation": "Mereka membersihkan pantai lalu menanam pohon.",
    "vocabulary": [
      [
        "شَاطِئٌ",
        "pantai"
      ],
      [
        "غَرَسَ",
        "menanam"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "academic",
    "title": "Perbandingan metode pembelajaran",
    "context": "Ringkasan hasil penelitian",
    "audio": "قَارَنَ الْبَاحِثُ بَيْنَ طَرِيقَتَيْنِ فِي التَّعْلِيمِ، وَوَجَدَ أَنَّ الطَّرِيقَةَ التَّوَاصُلِيَّةَ تُحَسِّنُ مَهَارَةَ الْكَلَامِ.",
    "question": "Apa hasil utama penelitian tersebut?",
    "choices": [
      "Metode komunikatif meningkatkan keterampilan berbicara",
      "Kedua metode tidak memiliki perbedaan",
      "Metode penerjemahan meningkatkan hafalan",
      "Pembelajaran harus dihentikan"
    ],
    "answer": 0,
    "explanation": "Penelitian menemukan bahwa metode komunikatif meningkatkan مَهَارَةَ الْكَلَامِ.",
    "vocabulary": [
      [
        "قَارَنَ",
        "membandingkan"
      ],
      [
        "تَوَاصُلِيَّةٌ",
        "komunikatif"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "academic",
    "title": "Masukan dosen pembimbing",
    "context": "Percakapan akademik",
    "audio": "أَشَارَتِ الْمُشْرِفَةُ إِلَى أَنَّ مُرَاجَعَةَ الدِّرَاسَاتِ السَّابِقَةِ تَحْتَاجُ إِلَى تَعْمِيقٍ وَتَوْثِيقٍ أَدَقَّ.",
    "question": "Bagian apa yang perlu diperkuat menurut dosen pembimbing?",
    "choices": [
      "Kesimpulan dan abstrak",
      "Kajian penelitian terdahulu",
      "Daftar hadir mahasiswa",
      "Jadwal wawancara"
    ],
    "answer": 1,
    "explanation": "Pembimbing meminta penguatan مُرَاجَعَةَ الدِّرَاسَاتِ السَّابِقَةِ.",
    "vocabulary": [
      [
        "مُشْرِفَةٌ",
        "dosen pembimbing perempuan"
      ],
      [
        "تَوْثِيقٌ",
        "dokumentasi/sitasi"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "academic",
    "title": "Pembagian tugas kelompok",
    "context": "Diskusi penyusunan presentasi",
    "audio": "سَيَتَوَلَّى أَحْمَدُ مُرَاجَعَةَ الْأَدَبِيَّاتِ، وَتَجْمَعُ مَرْيَمُ الْبَيَانَاتِ، أَمَّا خَالِدٌ فَسَيُعِدُّ الشَّرَائِحَ.",
    "question": "Siapa yang bertugas menyiapkan slide presentasi?",
    "choices": [
      "Ahmad",
      "Maryam",
      "Khalid",
      "Dosen pembimbing"
    ],
    "answer": 2,
    "explanation": "Khalid akan menyiapkan الشَّرَائِحَ.",
    "vocabulary": [
      [
        "يَتَوَلَّى",
        "bertanggung jawab"
      ],
      [
        "شَرَائِحُ",
        "slide"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "academic",
    "title": "Jumlah responden penelitian",
    "context": "Paparan metode penelitian",
    "audio": "اِعْتَمَدَتِ الدِّرَاسَةُ عَلَى اسْتِبَانَةٍ وُزِّعَتْ عَلَى ثَلَاثِينَ مُشَارِكًا مِنَ الْمُسْتَوَى الثَّالِثِ.",
    "question": "Berapa jumlah responden penelitian?",
    "choices": [
      "20 orang",
      "25 orang",
      "30 orang",
      "35 orang"
    ],
    "answer": 2,
    "explanation": "ثَلَاثِينَ مُشَارِكًا berarti tiga puluh partisipan.",
    "vocabulary": [
      [
        "اِعْتَمَدَتْ",
        "bertumpu pada"
      ],
      [
        "مُشَارِكٌ",
        "partisipan"
      ]
    ]
  },
  {
    "difficulty": "sedang",
    "topic": "academic",
    "title": "Lama eksperimen",
    "context": "Penjelasan metode penelitian",
    "audio": "اِسْتَمَرَّ التَّجْرِيبُ أَرْبَعَةَ أَسَابِيعَ، وَقِيسَ أَدَاءُ الطُّلَّابِ فِي بِدَايَةِ الْبَرْنَامَجِ وَنِهَايَتِهِ.",
    "question": "Berapa lama eksperimen berlangsung?",
    "choices": [
      "Dua minggu",
      "Tiga minggu",
      "Empat minggu",
      "Enam minggu"
    ],
    "answer": 2,
    "explanation": "أَرْبَعَةَ أَسَابِيعَ berarti empat minggu.",
    "vocabulary": [
      [
        "تَجْرِيبٌ",
        "eksperimen"
      ],
      [
        "أَدَاءٌ",
        "kinerja"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "dialog",
    "title": "Menanggapi kritik metodologi",
    "context": "Diskusi dengan penguji",
    "audio": "أَتَفَهَّمُ مُلَاحَظَتَكُمْ، وَلَكِنَّنِي اخْتَرْتُ الْمَنْهَجَ النَّوْعِيَّ لِأَنَّ عَيِّنَةَ الدِّرَاسَةِ صَغِيرَةٌ وَالْبَحْثَ يَسْعَى إِلَى فَهْمِ التَّجَارِبِ بِعُمْقٍ.",
    "question": "Apa alasan utama peneliti memilih pendekatan kualitatif?",
    "choices": [
      "Sampel besar dan pengukuran statistik",
      "Sampel kecil dan ingin memahami pengalaman secara mendalam",
      "Tidak tersedia instrumen penelitian",
      "Penelitian hanya berlangsung sehari"
    ],
    "answer": 1,
    "explanation": "Peneliti menyebut عَيِّنَةَ الدِّرَاسَةِ صَغِيرَةٌ dan tujuan memahami pengalaman secara mendalam.",
    "vocabulary": [
      [
        "مَنْهَجٌ نَوْعِيٌّ",
        "metode kualitatif"
      ],
      [
        "بِعُمْقٍ",
        "secara mendalam"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "dialog",
    "title": "Mempertahankan pilihan pendekatan",
    "context": "Percakapan mentor dan mahasiswa",
    "audio": "سَأَلَ الْمُرْشِدُ: لِمَاذَا اعْتَمَدْتَ الْمُقَابَلَةَ نِصْفَ الْمُنَظَّمَةِ؟ فَأَجَابَ الطَّالِبُ: لِأَنَّهَا تَجْمَعُ بَيْنَ الْمَرُونَةِ وَوُضُوحِ الْمَحَاوِرِ.",
    "question": "Apa kelebihan wawancara semi-terstruktur menurut mahasiswa?",
    "choices": [
      "Biaya paling murah",
      "Menggabungkan fleksibilitas dan kejelasan pokok bahasan",
      "Tidak memerlukan responden",
      "Selalu menghasilkan data numerik"
    ],
    "answer": 1,
    "explanation": "Mahasiswa menekankan الْمَرُونَةِ dan وُضُوحِ الْمَحَاوِرِ.",
    "vocabulary": [
      [
        "مُنَظَّمَةٌ",
        "terstruktur"
      ],
      [
        "مَرُونَةٌ",
        "fleksibilitas"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "dialog",
    "title": "Menunda presentasi",
    "context": "Diskusi tim penelitian",
    "audio": "أَقْتَرِحُ تَأْجِيلَ الْعَرْضِ إِلَى الْأُسْبُوعِ الْقَادِمِ، حَتَّى نَتَأَكَّدَ مِنْ صِحَّةِ الْبَيَانَاتِ وَنُرَاجِعَ النَّتَائِجَ.",
    "question": "Mengapa presentasi diusulkan untuk ditunda?",
    "choices": [
      "Agar ruangan lebih besar",
      "Untuk memastikan keakuratan data dan meninjau hasil",
      "Karena pembicara sedang bepergian",
      "Untuk menambah jumlah peserta"
    ],
    "answer": 1,
    "explanation": "Tujuannya memastikan صِحَّةِ الْبَيَانَاتِ dan meninjau hasil.",
    "vocabulary": [
      [
        "تَأْجِيلٌ",
        "penundaan"
      ],
      [
        "صِحَّةٌ",
        "keakuratan/kebenaran"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "dialog",
    "title": "Negosiasi kerja sama",
    "context": "Percakapan antarkelompok riset",
    "audio": "نَقْبَلُ تَبَادُلَ الْمَوَارِدِ وَالْخِبْرَاتِ، شَرِيطَةَ أَنْ يُذْكَرَ جَمِيعُ الْبَاحِثِينَ فِي قَائِمَةِ الْمُؤَلِّفِينَ.",
    "question": "Apa syarat yang diajukan dalam kerja sama?",
    "choices": [
      "Semua data harus dirahasiakan",
      "Semua peneliti dicantumkan sebagai penulis",
      "Hanya satu pihak yang menerima manfaat",
      "Penelitian harus dihentikan"
    ],
    "answer": 1,
    "explanation": "Syaratnya seluruh peneliti dicantumkan dalam daftar penulis.",
    "vocabulary": [
      [
        "تَبَادُلٌ",
        "pertukaran"
      ],
      [
        "الْمُؤَلِّفُونَ",
        "para penulis"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "dialog",
    "title": "Menjawab sanggahan",
    "context": "Diskusi seminar ilmiah",
    "audio": "لَا أَرَى أَنَّ هَذَا الِاسْتِنْتَاجَ مُجَرَّدُ افْتِرَاضٍ؛ فَقَدْ دَعَمْنَاهُ بِأَدِلَّةٍ مِنْ ثَلَاثِ دِرَاسَاتٍ مُسْتَقِلَّةٍ.",
    "question": "Apa dasar yang digunakan pembicara untuk mendukung kesimpulan?",
    "choices": [
      "Pendapat pribadi saja",
      "Tiga penelitian independen",
      "Satu berita daring",
      "Hasil wawancara informal saja"
    ],
    "answer": 1,
    "explanation": "Pembicara merujuk pada bukti dari tiga studi independen.",
    "vocabulary": [
      [
        "اِسْتِنْتَاجٌ",
        "kesimpulan"
      ],
      [
        "مُسْتَقِلَّةٌ",
        "independen"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "announcement",
    "title": "Perubahan pembicara utama",
    "context": "Pengumuman simposium",
    "audio": "نُفِيدُكُمْ بِأَنَّ الْمُتَحَدِّثَ الرَّئِيسِيَّ فِي النَّدْوَةِ سَيَكُونُ الدُّكْتُورَةَ نَبِيلَةَ، بَعْدَ إِلْغَاءِ رِحْلَةِ الْمُتَحَدِّثِ الْأَصْلِيِّ.",
    "question": "Mengapa pembicara utama simposium berubah?",
    "choices": [
      "Pembicara awal membatalkan perjalanan",
      "Pembicara utama sakit",
      "Jadwal seminar dipercepat",
      "Ruangan tidak tersedia"
    ],
    "answer": 0,
    "explanation": "Perubahan terjadi setelah penerbangan pembicara awal dibatalkan.",
    "vocabulary": [
      [
        "مُتَحَدِّثٌ رَئِيسِيٌّ",
        "pembicara utama"
      ],
      [
        "إِلْغَاءٌ",
        "pembatalan"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "announcement",
    "title": "Batas pengumpulan makalah",
    "context": "Pengumuman konferensi ilmiah",
    "audio": "يَجِبُ إِرْسَالُ الْأَوْرَاقِ الْبَحْثِيَّةِ قَبْلَ الْمُؤْتَمَرِ بِعَشَرَةِ أَيَّامٍ عَلَى الْأَقَلِّ، لِإِتَاحَةِ وَقْتٍ كَافٍ لِلْمُرَاجَعَةِ.",
    "question": "Paling lambat kapan makalah harus dikirim?",
    "choices": [
      "Satu hari sebelum konferensi",
      "Lima hari sebelum konferensi",
      "Sepuluh hari sebelum konferensi",
      "Sebulan setelah konferensi"
    ],
    "answer": 2,
    "explanation": "Makalah harus dikirim setidaknya sepuluh hari sebelum konferensi.",
    "vocabulary": [
      [
        "وَرَقَةٌ بَحْثِيَّةٌ",
        "makalah penelitian"
      ],
      [
        "مُرَاجَعَةٌ",
        "penelaahan"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "announcement",
    "title": "Prioritas hibah penelitian",
    "context": "Pengumuman universitas",
    "audio": "تُعْطِي الْجَامِعَةُ الْأَوْلَوِيَّةَ لِلْمَشْرُوعَاتِ الْبَحْثِيَّةِ الْبَيْنِيَّةِ الَّتِي تُقَدِّمُ أَثَرًا وَاضِحًا لِلْمُجْتَمَعِ.",
    "question": "Dua hal apa yang menjadi prioritas hibah?",
    "choices": [
      "Penelitian individual dan publikasi populer",
      "Penelitian lintas disiplin dan dampak bagi masyarakat",
      "Penelitian tanpa mitra dan tanpa luaran",
      "Kegiatan wisata dan olahraga"
    ],
    "answer": 1,
    "explanation": "Prioritasnya penelitian الْبَيْنِيَّةِ dan dampak nyata bagi masyarakat.",
    "vocabulary": [
      [
        "بَيْنِيٌّ",
        "lintas disiplin"
      ],
      [
        "أَثَرٌ",
        "dampak"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "announcement",
    "title": "Penundaan ujian",
    "context": "Pengumuman akademik darurat",
    "audio": "بِسَبَبِ الْفَيَضَانَاتِ، تَقَرَّرَ تَأْجِيلُ الِامْتِحَانِ. وَسَيُنْشَرُ الْجَدْوَلُ الْجَدِيدُ عَلَى الْبَوَّابَةِ الْإِلِكْتُرُونِيَّةِ.",
    "question": "Di mana jadwal ujian yang baru akan diumumkan?",
    "choices": [
      "Papan pengumuman fakultas",
      "Portal elektronik",
      "Grup pesan pribadi",
      "Perpustakaan"
    ],
    "answer": 1,
    "explanation": "Jadwal baru akan dipublikasikan di الْبَوَّابَةِ الْإِلِكْتُرُونِيَّةِ.",
    "vocabulary": [
      [
        "فَيَضَانَاتٌ",
        "banjir"
      ],
      [
        "بَوَّابَةٌ إِلِكْتُرُونِيَّةٌ",
        "portal elektronik"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "announcement",
    "title": "Dokumen akreditasi",
    "context": "Pengumuman persiapan asesmen",
    "audio": "يَجِبُ عَلَى الْبَرْنَامَجِ تَجْهِيزُ وَثَائِقِ الْمُنْهَجِ وَمَخْرَجَاتِ التَّعَلُّمِ وَتَقَارِيرِ التَّقْيِيمِ قَبْلَ زِيَارَةِ فَرِيقِ الِاعْتِمَادِ.",
    "question": "Dokumen apa saja yang perlu disiapkan?",
    "choices": [
      "Kurikulum, capaian pembelajaran, dan laporan evaluasi",
      "Daftar menu kantin dan jadwal bus",
      "Foto kegiatan dan kartu mahasiswa saja",
      "Proposal perjalanan dan kuitansi"
    ],
    "answer": 0,
    "explanation": "Tiga dokumen yang disebut adalah kurikulum, capaian pembelajaran, dan laporan evaluasi.",
    "vocabulary": [
      [
        "مَخْرَجَاتُ التَّعَلُّمِ",
        "capaian pembelajaran"
      ],
      [
        "الِاعْتِمَادُ",
        "akreditasi"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "story",
    "title": "Meninjau data yang bertentangan",
    "context": "Narasi proses penelitian",
    "audio": "عِنْدَمَا ظَهَرَتْ نَتَائِجُ مُتَنَاقِضَةٌ، أَعَادَ الْفَرِيقُ فَحْصَ أَدَاةِ الْبَحْثِ وَرَمَّزَ الْبَيَانَاتِ مِنْ جَدِيدٍ قَبْلَ تَفْسِيرِهَا.",
    "question": "Apa tindakan tim ketika menemukan hasil yang bertentangan?",
    "choices": [
      "Menghapus seluruh data",
      "Memeriksa instrumen dan mengode ulang data",
      "Menghentikan penelitian",
      "Mengganti semua responden"
    ],
    "answer": 1,
    "explanation": "Tim memeriksa kembali instrumen dan melakukan pengodean ulang.",
    "vocabulary": [
      [
        "مُتَنَاقِضَةٌ",
        "bertentangan"
      ],
      [
        "رَمَّزَ",
        "mengodekan"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "story",
    "title": "Mengatasi kesulitan dialek",
    "context": "Cerita mahasiswa pertukaran",
    "audio": "وَاجَهَتِ الطَّالِبَةُ الزَّائِرَةُ صُعُوبَةً فِي فَهْمِ اللَّهْجَةِ الْمَحَلِّيَّةِ، فَانْضَمَّتْ إِلَى مَجْمُوعَةِ نِقَاشٍ وَتَحَسَّنَ فَهْمُهَا لِلْمَسْمُوعِ تَدْرِيجِيًّا.",
    "question": "Strategi apa yang membantu mahasiswi memahami dialek lokal?",
    "choices": [
      "Menghindari percakapan",
      "Bergabung dengan kelompok diskusi",
      "Hanya membaca kamus",
      "Mengganti program pertukaran"
    ],
    "answer": 1,
    "explanation": "Ia bergabung dengan مَجْمُوعَةِ نِقَاشٍ dan pemahamannya meningkat bertahap.",
    "vocabulary": [
      [
        "لَهْجَةٌ",
        "dialek"
      ],
      [
        "تَدْرِيجِيًّا",
        "secara bertahap"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "story",
    "title": "Keberlanjutan program masyarakat",
    "context": "Narasi program pengabdian",
    "audio": "لِضَمَانِ اسْتِمْرَارِ الْمُبَادَرَةِ، وَقَّعَ الْفَرِيقُ اتِّفَاقًا تَعَاوُنِيًّا مَعَ الْجَمْعِيَّةِ الْمَحَلِّيَّةِ لِتَوْفِيرِ مَصَادِرَ تَمْوِيلٍ مُسْتَدَامَةٍ.",
    "question": "Bagaimana tim berusaha menjamin keberlanjutan program?",
    "choices": [
      "Mengandalkan satu relawan",
      "Membuat perjanjian kerja sama dengan organisasi lokal",
      "Mengurangi seluruh kegiatan",
      "Memindahkan program ke kota lain"
    ],
    "answer": 1,
    "explanation": "Tim membuat اتِّفَاقًا تَعَاوُنِيًّا dengan organisasi lokal untuk pendanaan berkelanjutan.",
    "vocabulary": [
      [
        "مُبَادَرَةٌ",
        "inisiatif"
      ],
      [
        "مُسْتَدَامَةٌ",
        "berkelanjutan"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "story",
    "title": "Revisi artikel ilmiah",
    "context": "Narasi publikasi akademik",
    "audio": "عَدَّلَ الْبَاحِثُ مَقَالَتَهُ بَعْدَ تَلَقِّي مَلَاحَظَاتِ الْمُحَكِّمِينَ، وَرَكَّزَ عَلَى تَوْضِيحِ الْمَنْهَجِيَّةِ وَحُدُودِ الدِّرَاسَةِ.",
    "question": "Apa fokus utama revisi artikel?",
    "choices": [
      "Memperpanjang judul",
      "Memperjelas metodologi dan batasan penelitian",
      "Menghapus daftar pustaka",
      "Mengubah nama penulis"
    ],
    "answer": 1,
    "explanation": "Peneliti memperjelas الْمَنْهَجِيَّةِ dan حُدُودِ الدِّرَاسَةِ.",
    "vocabulary": [
      [
        "مُحَكِّمٌ",
        "penelaah"
      ],
      [
        "حُدُودٌ",
        "batasan"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "story",
    "title": "Arsip digital dan hak cipta",
    "context": "Narasi perpustakaan",
    "audio": "يُسَهِّلُ الْأَرْشِيفُ الرَّقْمِيُّ وُصُولَ الْبَاحِثِينَ إِلَى الْمَصَادِرِ عَنْ بُعْدٍ، وَلَكِنْ يَجِبُ مُرَاعَاةُ قَوَاعِدِ حُقُوقِ النَّشْرِ.",
    "question": "Hal apa yang harus diperhatikan saat menggunakan arsip digital?",
    "choices": [
      "Kecepatan mengetik",
      "Aturan hak cipta",
      "Warna tampilan layar",
      "Jumlah komputer"
    ],
    "answer": 1,
    "explanation": "Akses jarak jauh harus tetap memperhatikan حُقُوقِ النَّشْرِ.",
    "vocabulary": [
      [
        "أَرْشِيفٌ",
        "arsip"
      ],
      [
        "حُقُوقُ النَّشْرِ",
        "hak cipta"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "academic",
    "title": "Pendekatan metode campuran",
    "context": "Paparan metodologi penelitian",
    "audio": "جَمَعَتِ الدِّرَاسَةُ بَيْنَ الْمُقَابَلَاتِ النَّوْعِيَّةِ وَبَيَانَاتِ الِاسْتِبَانَةِ الْكَمِّيَّةِ لِتَقْدِيمِ صُورَةٍ أَشْمَلَ عَنِ الظَّاهِرَةِ.",
    "question": "Pendekatan apa yang digunakan dalam penelitian?",
    "choices": [
      "Eksperimen murni",
      "Metode campuran",
      "Studi sejarah saja",
      "Analisis wacana saja"
    ],
    "answer": 1,
    "explanation": "Penelitian menggabungkan data kualitatif dan kuantitatif, yaitu metode campuran.",
    "vocabulary": [
      [
        "نَوْعِيٌّ",
        "kualitatif"
      ],
      [
        "كَمِّيٌّ",
        "kuantitatif"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "academic",
    "title": "Umpan balik dalam menulis",
    "context": "Ringkasan temuan penelitian",
    "audio": "تُشِيرُ النَّتَائِجُ إِلَى أَنَّ التَّغْذِيَةَ الرَّاجِعَةَ تُحَسِّنُ الْكِتَابَةَ عِنْدَمَا تَكُونُ مُحَدَّدَةً وَفِي وَقْتٍ مُنَاسِبٍ.",
    "question": "Dalam kondisi apa umpan balik meningkatkan kemampuan menulis?",
    "choices": [
      "Ketika umum dan terlambat",
      "Ketika spesifik dan diberikan tepat waktu",
      "Ketika hanya berupa angka",
      "Ketika tidak disertai komentar"
    ],
    "answer": 1,
    "explanation": "Dua syaratnya adalah مُحَدَّدَةً dan فِي وَقْتٍ مُنَاسِبٍ.",
    "vocabulary": [
      [
        "تَغْذِيَةٌ رَاجِعَةٌ",
        "umpan balik"
      ],
      [
        "مُحَدَّدٌ",
        "spesifik"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "academic",
    "title": "Korelasi dan kausalitas",
    "context": "Penjelasan dalam kuliah metodologi",
    "audio": "يَجِبُ أَلَّا نَخْلِطَ بَيْنَ الِارْتِبَاطِ وَالسَّبَبِيَّةِ؛ فَوُجُودُ عِلَاقَةٍ إِحْصَائِيَّةٍ لَا يَعْنِي بِالضَّرُورَةِ أَنَّ أَحَدَ الْمُتَغَيِّرَيْنِ يُسَبِّبُ الْآخَرَ.",
    "question": "Apa peringatan utama dalam penjelasan tersebut?",
    "choices": [
      "Korelasi selalu membuktikan sebab-akibat",
      "Hubungan statistik tidak otomatis membuktikan kausalitas",
      "Semua variabel harus dihapus",
      "Statistik tidak dapat digunakan dalam penelitian"
    ],
    "answer": 1,
    "explanation": "Hubungan statistik tidak dengan sendirinya membuktikan hubungan sebab-akibat.",
    "vocabulary": [
      [
        "اِرْتِبَاطٌ",
        "korelasi/hubungan"
      ],
      [
        "سَبَبِيَّةٌ",
        "kausalitas"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "academic",
    "title": "Etika penelitian",
    "context": "Instruksi komite etik",
    "audio": "طَلَبَتْ لَجْنَةُ الْأَخْلَاقِيَّاتِ إِخْفَاءَ هُوِيَّاتِ الْمُشَارِكِينَ وَالْحُصُولَ عَلَى مُوَافَقَتِهِمُ الْمُسْبَقَةِ قَبْلَ جَمْعِ الْبَيَانَاتِ.",
    "question": "Dua tindakan etis apa yang diminta komite?",
    "choices": [
      "Menyembunyikan identitas dan memperoleh persetujuan terlebih dahulu",
      "Membagikan nama dan alamat peserta",
      "Menghapus seluruh hasil wawancara",
      "Mengubah jawaban peserta"
    ],
    "answer": 0,
    "explanation": "Komite meminta anonimitas dan persetujuan sebelum pengumpulan data.",
    "vocabulary": [
      [
        "إِخْفَاءٌ",
        "penyembunyian"
      ],
      [
        "مُوَافَقَةٌ",
        "persetujuan"
      ]
    ]
  },
  {
    "difficulty": "sulit",
    "topic": "academic",
    "title": "Kesimpulan penggunaan AI",
    "context": "Ringkasan diskusi pendidikan",
    "audio": "تَدْعَمُ أَدَوَاتُ الذَّكَاءِ الِاصْطِنَاعِيِّ التَّعَلُّمَ إِذَا وَجَّهَ الْمُحَاضِرُ الطُّلَّابَ إِلَى تَقْيِيمِ الْمَصَادِرِ وَالْتَحَقُّقِ مِنْ دِقَّتِهَا.",
    "question": "Dalam kondisi apa AI dapat mendukung pembelajaran menurut kesimpulan?",
    "choices": [
      "Jika mahasiswa menerima semua jawaban tanpa memeriksa",
      "Jika dosen membimbing evaluasi dan verifikasi sumber",
      "Jika menggantikan seluruh peran dosen",
      "Jika sumber tidak perlu dicantumkan"
    ],
    "answer": 1,
    "explanation": "AI mendukung pembelajaran ketika dosen membimbing evaluasi dan verifikasi sumber.",
    "vocabulary": [
      [
        "ذَكَاءٌ اصْطِنَاعِيٌّ",
        "kecerdasan buatan"
      ],
      [
        "الْتَحَقُّقُ",
        "verifikasi"
      ]
    ]
  }
];
export const listeningItems: ListeningItem[] = raw.map((item,index)=>({...item,id:`istima-${item.difficulty}-${item.topic}-${String(index+1).padStart(2,'0')}`}));
export const listeningTopics: {id:ListeningTopic;label:string;arabic:string;icon:string}[] = [
 {id:'dialog',label:'Dialog',arabic:'حِوَارٌ',icon:'💬'},
 {id:'announcement',label:'Pengumuman',arabic:'إِعْلَانٌ',icon:'📢'},
 {id:'story',label:'Narasi',arabic:'قِصَّةٌ',icon:'📚'},
 {id:'academic',label:'Akademik',arabic:'أَكَادِيمِيٌّ',icon:'🎓'},
];
export function listeningFor(difficulty:ListeningDifficulty, topic:ListeningTopic|'all'='all'){return listeningItems.filter(item=>item.difficulty===difficulty&&(topic==='all'||item.topic===topic));}