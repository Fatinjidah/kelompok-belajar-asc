export type GrammarWorld='nahwu'|'sharaf';
export type GrammarDifficulty='mudah'|'sedang'|'sulit';
export type GrammarLesson={id:string;world:GrammarWorld;difficulty:GrammarDifficulty;title:string;rule:string};
export type GrammarQuestion={id:string;lessonId:string;world:GrammarWorld;difficulty:GrammarDifficulty;prompt:string;target:string;question:string;choices:string[];answer:number;explanation:string};
export const grammarLevels:Record<GrammarDifficulty,string>={mudah:'Dasar',sedang:'Menengah',sulit:'Lanjutan'};
export const grammarLessons:GrammarLesson[] = [
  {
    "id": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "title": "Isim, fi‘il, dan huruf",
    "rule": "Isim menunjukkan makna tanpa terikat waktu; fi‘il mengandung makna waktu; huruf memberi makna dalam hubungan dengan kata lain."
  },
  {
    "id": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "title": "Mubtada’",
    "rule": "Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "title": "Khabar",
    "rule": "Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "title": "Fa‘il",
    "rule": "Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "title": "Maf‘ul bih",
    "rule": "Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "title": "Idhafah",
    "rule": "Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "title": "Na‘at",
    "rule": "Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "title": "Huruf jar",
    "rule": "Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "title": "Kana wa akhawatuha",
    "rule": "Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "title": "Inna wa akhawatuha",
    "rule": "Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "title": "Hal",
    "rule": "Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "title": "Tamyiz",
    "rule": "Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "title": "Istitsna’",
    "rule": "Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "title": "Na’ibul fa‘il",
    "rule": "Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "title": "Jazm fi‘il mudhari‘",
    "rule": "Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "title": "Fi‘il madhi",
    "rule": "Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "title": "Fi‘il mudhari‘",
    "rule": "Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "title": "Fi‘il amar",
    "rule": "Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "title": "Masdar",
    "rule": "Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "title": "Tashrif lughawi",
    "rule": "Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "title": "Isim fa‘il",
    "rule": "Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "title": "Isim maf‘ul",
    "rule": "Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "title": "Mazid: فَعَّلَ",
    "rule": "Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "title": "Mazid: فَاعَلَ",
    "rule": "Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "title": "Mazid: أَفْعَلَ",
    "rule": "Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "title": "Mazid: تَفَعَّلَ",
    "rule": "Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "title": "Mazid: تَفَاعَلَ",
    "rule": "Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "title": "Mazid: bentuk VII dan VIII",
    "rule": "Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "title": "Mazid: اِسْتَفْعَلَ",
    "rule": "Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "title": "Fi‘il mu‘tal dan i‘lal",
    "rule": "Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  }
];
export const grammarItems:GrammarQuestion[] = [
  {
    "id": "nahwu-ism-01",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "كِتَابٌ",
    "target": "كِتَابٌ",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "فِعْلٌ مُضَارِعٌ",
      "حَرْفٌ",
      "اِسْمٌ",
      "فِعْلٌ مَاضٍ"
    ],
    "answer": 2,
    "explanation": "كِتَابٌ termasuk isim, yaitu kata yang bermakna tanpa terikat waktu."
  },
  {
    "id": "nahwu-ism-02",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْمَكْتَبَةُ",
    "target": "الْمَكْتَبَةُ",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "فِعْلٌ مُضَارِعٌ",
      "حَرْفٌ",
      "اِسْمٌ",
      "فِعْلٌ مَاضٍ"
    ],
    "answer": 2,
    "explanation": "الْمَكْتَبَةُ termasuk isim, yaitu kata yang bermakna tanpa terikat waktu."
  },
  {
    "id": "nahwu-ism-03",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "طَالِبٌ",
    "target": "طَالِبٌ",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "اِسْمٌ",
      "فِعْلٌ مَاضٍ",
      "حَرْفٌ",
      "فِعْلٌ مُضَارِعٌ"
    ],
    "answer": 0,
    "explanation": "طَالِبٌ termasuk isim, yaitu kata yang bermakna tanpa terikat waktu."
  },
  {
    "id": "nahwu-ism-04",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "هَذَا",
    "target": "هَذَا",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "فِعْلٌ مُضَارِعٌ",
      "حَرْفٌ",
      "اِسْمٌ",
      "فِعْلٌ مَاضٍ"
    ],
    "answer": 2,
    "explanation": "هَذَا termasuk isim, yaitu kata yang bermakna tanpa terikat waktu."
  },
  {
    "id": "nahwu-ism-05",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "أَنَا",
    "target": "أَنَا",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "حَرْفٌ",
      "اِسْمٌ",
      "فِعْلٌ مُضَارِعٌ",
      "فِعْلٌ مَاضٍ"
    ],
    "answer": 1,
    "explanation": "أَنَا termasuk isim, yaitu kata yang bermakna tanpa terikat waktu."
  },
  {
    "id": "nahwu-ism-06",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "كَتَبَ",
    "target": "كَتَبَ",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "فِعْلٌ مَاضٍ",
      "اِسْمٌ",
      "حَرْفٌ",
      "فِعْلٌ مُضَارِعٌ"
    ],
    "answer": 0,
    "explanation": "كَتَبَ termasuk فِعْلٌ مَاضٍ. Fi’il madhi menunjukkan peristiwa lampau, mudhari’ menunjukkan sedang/akan, dan huruf bermakna dalam hubungan dengan kata lain."
  },
  {
    "id": "nahwu-ism-07",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "يَدْرُسُ",
    "target": "يَدْرُسُ",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "حَرْفٌ",
      "فِعْلٌ مَاضٍ",
      "اِسْمٌ",
      "فِعْلٌ مُضَارِعٌ"
    ],
    "answer": 3,
    "explanation": "يَدْرُسُ termasuk فِعْلٌ مُضَارِعٌ. Fi’il madhi menunjukkan peristiwa lampau, mudhari’ menunjukkan sedang/akan, dan huruf bermakna dalam hubungan dengan kata lain."
  },
  {
    "id": "nahwu-ism-08",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "فِي",
    "target": "فِي",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "فِعْلٌ مُضَارِعٌ",
      "اِسْمٌ",
      "حَرْفٌ",
      "فِعْلٌ مَاضٍ"
    ],
    "answer": 2,
    "explanation": "فِي termasuk حَرْفٌ. Fi’il madhi menunjukkan peristiwa lampau, mudhari’ menunjukkan sedang/akan, dan huruf bermakna dalam hubungan dengan kata lain."
  },
  {
    "id": "nahwu-ism-09",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "ذَهَبَ",
    "target": "ذَهَبَ",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "فِعْلٌ مَاضٍ",
      "فِعْلٌ مُضَارِعٌ",
      "حَرْفٌ",
      "اِسْمٌ"
    ],
    "answer": 0,
    "explanation": "ذَهَبَ termasuk فِعْلٌ مَاضٍ. Fi’il madhi menunjukkan peristiwa lampau, mudhari’ menunjukkan sedang/akan, dan huruf bermakna dalam hubungan dengan kata lain."
  },
  {
    "id": "nahwu-ism-10",
    "lessonId": "nahwu-ism",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "إِلَى",
    "target": "إِلَى",
    "question": "Manakah klasifikasi kata sasaran?",
    "choices": [
      "حَرْفٌ",
      "اِسْمٌ",
      "فِعْلٌ مَاضٍ",
      "فِعْلٌ مُضَارِعٌ"
    ],
    "answer": 0,
    "explanation": "إِلَى termasuk حَرْفٌ. Fi’il madhi menunjukkan peristiwa lampau, mudhari’ menunjukkan sedang/akan, dan huruf bermakna dalam hubungan dengan kata lain."
  },
  {
    "id": "nahwu-mubtada-01",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الطَّالِبُ مُجْتَهِدٌ.",
    "target": "الطَّالِبُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مُبْتَدَأٌ",
      "فَاعِلٌ",
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ"
    ],
    "answer": 0,
    "explanation": "الطَّالِبُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-02",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْمَكْتَبَةُ وَاسِعَةٌ.",
    "target": "الْمَكْتَبَةُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ"
    ],
    "answer": 1,
    "explanation": "الْمَكْتَبَةُ berstatus مَرْفُوعٌ. الْمَكْتَبَةُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-03",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْبَحْثُ مُهِمٌّ.",
    "target": "الْبَحْثُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ",
      "فَاعِلٌ",
      "مُبْتَدَأٌ"
    ],
    "answer": 3,
    "explanation": "الْبَحْثُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-04",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْوَقْتُ ثَمِينٌ.",
    "target": "الْوَقْتُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ"
    ],
    "answer": 2,
    "explanation": "الْوَقْتُ berstatus مَرْفُوعٌ. الْوَقْتُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-05",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْجَوُّ جَمِيلٌ.",
    "target": "الْجَوُّ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "خَبَرٌ",
      "مُبْتَدَأٌ",
      "مَفْعُولٌ بِهِ"
    ],
    "answer": 2,
    "explanation": "الْجَوُّ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-06",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْقِصَّةُ مُمْتِعَةٌ.",
    "target": "الْقِصَّةُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 3,
    "explanation": "الْقِصَّةُ berstatus مَرْفُوعٌ. الْقِصَّةُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-07",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْمُدَرِّسُ حَاضِرٌ.",
    "target": "الْمُدَرِّسُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "خَبَرٌ",
      "مُبْتَدَأٌ",
      "مَفْعُولٌ بِهِ"
    ],
    "answer": 2,
    "explanation": "الْمُدَرِّسُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-08",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْمُحَاضَرَةُ طَوِيلَةٌ.",
    "target": "الْمُحَاضَرَةُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ"
    ],
    "answer": 1,
    "explanation": "الْمُحَاضَرَةُ berstatus مَرْفُوعٌ. الْمُحَاضَرَةُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-09",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْقَلَمُ جَدِيدٌ.",
    "target": "الْقَلَمُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "فَاعِلٌ",
      "مُبْتَدَأٌ",
      "خَبَرٌ"
    ],
    "answer": 2,
    "explanation": "الْقَلَمُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-mubtada-10",
    "lessonId": "nahwu-mubtada",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْعِلْمُ نَافِعٌ.",
    "target": "الْعِلْمُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ"
    ],
    "answer": 2,
    "explanation": "الْعِلْمُ berstatus مَرْفُوعٌ. الْعِلْمُ — Mubtada’ adalah unsur yang diberi predikat dalam jumlah ismiyah; pada contoh ini berupa isim marfu‘ di awal kalimat."
  },
  {
    "id": "nahwu-khabar-01",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الطَّقْسُ بَارِدٌ.",
    "target": "بَارِدٌ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "مُبْتَدَأٌ",
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ"
    ],
    "answer": 3,
    "explanation": "بَارِدٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-02",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْغُرْفَةُ نَظِيفَةٌ.",
    "target": "نَظِيفَةٌ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 3,
    "explanation": "نَظِيفَةٌ berstatus مَرْفُوعٌ. نَظِيفَةٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-03",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْقِطَارُ سَرِيعٌ.",
    "target": "سَرِيعٌ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ",
      "مُبْتَدَأٌ"
    ],
    "answer": 2,
    "explanation": "سَرِيعٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-04",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْقَرْيَةُ هَادِئَةٌ.",
    "target": "هَادِئَةٌ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ"
    ],
    "answer": 0,
    "explanation": "هَادِئَةٌ berstatus مَرْفُوعٌ. هَادِئَةٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-05",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الدَّرْسُ سَهْلٌ.",
    "target": "سَهْلٌ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "خَبَرٌ",
      "مَفْعُولٌ بِهِ",
      "مُبْتَدَأٌ"
    ],
    "answer": 1,
    "explanation": "سَهْلٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-06",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْمَاءُ بَارِدٌ.",
    "target": "بَارِدٌ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 1,
    "explanation": "بَارِدٌ berstatus مَرْفُوعٌ. بَارِدٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-07",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْحَدِيقَةُ وَاسِعَةٌ.",
    "target": "وَاسِعَةٌ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "خَبَرٌ",
      "مَفْعُولٌ بِهِ",
      "فَاعِلٌ",
      "مُبْتَدَأٌ"
    ],
    "answer": 0,
    "explanation": "وَاسِعَةٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-08",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الطَّرِيقُ طَوِيلٌ.",
    "target": "طَوِيلٌ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ"
    ],
    "answer": 1,
    "explanation": "طَوِيلٌ berstatus مَرْفُوعٌ. طَوِيلٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-09",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْبَابُ مَفْتُوحٌ.",
    "target": "مَفْتُوحٌ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "خَبَرٌ",
      "مَفْعُولٌ بِهِ",
      "مُبْتَدَأٌ"
    ],
    "answer": 1,
    "explanation": "مَفْتُوحٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-khabar-10",
    "lessonId": "nahwu-khabar",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "الْفِكْرَةُ جَدِيدَةٌ.",
    "target": "جَدِيدَةٌ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ"
    ],
    "answer": 1,
    "explanation": "جَدِيدَةٌ berstatus مَرْفُوعٌ. جَدِيدَةٌ — Khabar memberi informasi tentang mubtada’; khabar tunggal pada contoh ini marfu‘."
  },
  {
    "id": "nahwu-fail-01",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "كَتَبَ الطَّالِبُ الرِّسَالَةَ.",
    "target": "الطَّالِبُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "خَبَرٌ",
      "فَاعِلٌ",
      "مَفْعُولٌ بِهِ",
      "مُبْتَدَأٌ"
    ],
    "answer": 1,
    "explanation": "الطَّالِبُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-02",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "شَرَحَ الْمُعَلِّمُ الدَّرْسَ.",
    "target": "الْمُعَلِّمُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 2,
    "explanation": "الْمُعَلِّمُ berstatus مَرْفُوعٌ. الْمُعَلِّمُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-03",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "قَرَأَتِ الطَّالِبَةُ الْقِصَّةَ.",
    "target": "الطَّالِبَةُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ",
      "مُبْتَدَأٌ"
    ],
    "answer": 0,
    "explanation": "الطَّالِبَةُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-04",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "فَتَحَ الْحَارِسُ الْبَابَ.",
    "target": "الْحَارِسُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ"
    ],
    "answer": 2,
    "explanation": "الْحَارِسُ berstatus مَرْفُوعٌ. الْحَارِسُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-05",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "طَبَخَتِ الْأُمُّ الطَّعَامَ.",
    "target": "الْأُمُّ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "خَبَرٌ",
      "فَاعِلٌ",
      "مَفْعُولٌ بِهِ",
      "مُبْتَدَأٌ"
    ],
    "answer": 1,
    "explanation": "الْأُمُّ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-06",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "رَسَمَ الْفَنَّانُ اللَّوْحَةَ.",
    "target": "الْفَنَّانُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 3,
    "explanation": "الْفَنَّانُ berstatus مَرْفُوعٌ. الْفَنَّانُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-07",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "بَاعَ التَّاجِرُ الْبِضَاعَةَ.",
    "target": "التَّاجِرُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "مَفْعُولٌ بِهِ",
      "مُبْتَدَأٌ",
      "خَبَرٌ"
    ],
    "answer": 0,
    "explanation": "التَّاجِرُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-08",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "زَرَعَ الْفَلَّاحُ الشَّجَرَةَ.",
    "target": "الْفَلَّاحُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 0,
    "explanation": "الْفَلَّاحُ berstatus مَرْفُوعٌ. الْفَلَّاحُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-09",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "حَفِظَ الْوَلَدُ الْقَصِيدَةَ.",
    "target": "الْوَلَدُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "مُبْتَدَأٌ",
      "فَاعِلٌ",
      "خَبَرٌ"
    ],
    "answer": 2,
    "explanation": "الْوَلَدُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-fail-10",
    "lessonId": "nahwu-fail",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "أَعَدَّ الْبَاحِثُ التَّقْرِيرَ.",
    "target": "الْبَاحِثُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ"
    ],
    "answer": 2,
    "explanation": "الْبَاحِثُ berstatus مَرْفُوعٌ. الْبَاحِثُ — Fa‘il adalah pelaku fi‘il aktif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-maful-01",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "شَرِبَ الطِّفْلُ الْحَلِيبَ.",
    "target": "الْحَلِيبَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "خَبَرٌ",
      "مُبْتَدَأٌ",
      "مَفْعُولٌ بِهِ"
    ],
    "answer": 3,
    "explanation": "الْحَلِيبَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-02",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "قَرَأَ الْبَاحِثُ الْمَقَالَ.",
    "target": "الْمَقَالَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "الْمَقَالَ berstatus مَنْصُوبٌ. الْمَقَالَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-03",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "سَمِعَتِ الْبِنْتُ الْخَبَرَ.",
    "target": "الْخَبَرَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ",
      "فَاعِلٌ",
      "مُبْتَدَأٌ"
    ],
    "answer": 0,
    "explanation": "الْخَبَرَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-04",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "شَاهَدَ السَّائِحُ الْمَتْحَفَ.",
    "target": "الْمَتْحَفَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "الْمَتْحَفَ berstatus مَنْصُوبٌ. الْمَتْحَفَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-05",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "حَمَلَ الْعَامِلُ الصُّنْدُوقَ.",
    "target": "الصُّنْدُوقَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "مُبْتَدَأٌ",
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ"
    ],
    "answer": 2,
    "explanation": "الصُّنْدُوقَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-06",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "غَسَلَتْ سَلْمَى الثَّوْبَ.",
    "target": "الثَّوْبَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "الثَّوْبَ berstatus مَنْصُوبٌ. الثَّوْبَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-07",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "أَغْلَقَ الْحَارِسُ النَّافِذَةَ.",
    "target": "النَّافِذَةَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "مُبْتَدَأٌ",
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ"
    ],
    "answer": 2,
    "explanation": "النَّافِذَةَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-08",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "حَلَّ الطَّالِبُ الْمَسْأَلَةَ.",
    "target": "الْمَسْأَلَةَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ"
    ],
    "answer": 2,
    "explanation": "الْمَسْأَلَةَ berstatus مَنْصُوبٌ. الْمَسْأَلَةَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-09",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "نَاقَشَ الْأُسْتَاذُ الْفِكْرَةَ.",
    "target": "الْفِكْرَةَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مُبْتَدَأٌ",
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ",
      "فَاعِلٌ"
    ],
    "answer": 1,
    "explanation": "الْفِكْرَةَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-maful-10",
    "lessonId": "nahwu-maful",
    "world": "nahwu",
    "difficulty": "mudah",
    "prompt": "جَمَعَ الْمُتَطَوِّعُ الْكُتُبَ.",
    "target": "الْكُتُبَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "الْكُتُبَ berstatus مَنْصُوبٌ. الْكُتُبَ — Maf‘ul bih adalah objek langsung fi‘il transitif dan berstatus manshub."
  },
  {
    "id": "nahwu-idafa-01",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "كِتَابُ الطَّالِبِ",
    "target": "الطَّالِبِ",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "مُضَافٌ",
      "نَعْتٌ",
      "مُضَافٌ إِلَيْهِ",
      "خَبَرٌ"
    ],
    "answer": 2,
    "explanation": "الطَّالِبِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-02",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "بَابُ الْمَدْرَسَةِ",
    "target": "الْمَدْرَسَةِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 1,
    "explanation": "الْمَدْرَسَةِ berstatus مَجْرُورٌ. الْمَدْرَسَةِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-03",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "مَكْتَبُ الْمُدِيرِ",
    "target": "الْمُدِيرِ",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "نَعْتٌ",
      "مُضَافٌ إِلَيْهِ",
      "خَبَرٌ",
      "مُضَافٌ"
    ],
    "answer": 1,
    "explanation": "الْمُدِيرِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-04",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "نَتَائِجُ الْبَحْثِ",
    "target": "الْبَحْثِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ"
    ],
    "answer": 0,
    "explanation": "الْبَحْثِ berstatus مَجْرُورٌ. الْبَحْثِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-05",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "خُطَّةُ الدَّرْسِ",
    "target": "الدَّرْسِ",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "مُضَافٌ",
      "مُضَافٌ إِلَيْهِ",
      "نَعْتٌ",
      "خَبَرٌ"
    ],
    "answer": 1,
    "explanation": "الدَّرْسِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-06",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "لَوْنُ السَّيَّارَةِ",
    "target": "السَّيَّارَةِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 1,
    "explanation": "السَّيَّارَةِ berstatus مَجْرُورٌ. السَّيَّارَةِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-07",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "مَوْعِدُ الْمُحَاضَرَةِ",
    "target": "الْمُحَاضَرَةِ",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "مُضَافٌ",
      "نَعْتٌ",
      "مُضَافٌ إِلَيْهِ",
      "خَبَرٌ"
    ],
    "answer": 2,
    "explanation": "الْمُحَاضَرَةِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-08",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "مَصَادِرُ الْمَعْلُومَاتِ",
    "target": "الْمَعْلُومَاتِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 2,
    "explanation": "الْمَعْلُومَاتِ berstatus مَجْرُورٌ. الْمَعْلُومَاتِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-09",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "مِفْتَاحُ الْغُرْفَةِ",
    "target": "الْغُرْفَةِ",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "مُضَافٌ إِلَيْهِ",
      "مُضَافٌ",
      "خَبَرٌ",
      "نَعْتٌ"
    ],
    "answer": 0,
    "explanation": "الْغُرْفَةِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-idafa-10",
    "lessonId": "nahwu-idafa",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "جَوَازُ السَّفَرِ",
    "target": "السَّفَرِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 2,
    "explanation": "السَّفَرِ berstatus مَجْرُورٌ. السَّفَرِ — Mudhaf ilaih selalu majrur; ia menjelaskan hubungan kepemilikan atau pengkhususan pada mudhaf."
  },
  {
    "id": "nahwu-naat-01",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "قَرَأْتُ كِتَابًا مُفِيدًا.",
    "target": "مُفِيدًا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "حَالٌ",
      "مُضَافٌ إِلَيْهِ",
      "نَعْتٌ",
      "تَمْيِيزٌ"
    ],
    "answer": 2,
    "explanation": "مُفِيدًا — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-02",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "زُرْتُ مَدِينَةً جَمِيلَةً.",
    "target": "جَمِيلَةً",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "جَمِيلَةً berstatus مَنْصُوبٌ. جَمِيلَةً — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-03",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "جَاءَ طَالِبٌ مُجْتَهِدٌ.",
    "target": "مُجْتَهِدٌ",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "نَعْتٌ",
      "تَمْيِيزٌ",
      "مُضَافٌ إِلَيْهِ",
      "حَالٌ"
    ],
    "answer": 0,
    "explanation": "مُجْتَهِدٌ — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-04",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "مَرَرْتُ بِرَجُلٍ كَرِيمٍ.",
    "target": "كَرِيمٍ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ"
    ],
    "answer": 3,
    "explanation": "كَرِيمٍ berstatus مَجْرُورٌ. كَرِيمٍ — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-05",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "هَذَا بَحْثٌ عِلْمِيٌّ.",
    "target": "عِلْمِيٌّ",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "حَالٌ",
      "مُضَافٌ إِلَيْهِ",
      "نَعْتٌ",
      "تَمْيِيزٌ"
    ],
    "answer": 2,
    "explanation": "عِلْمِيٌّ — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-06",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "اشْتَرَيْتُ سَيَّارَةً جَدِيدَةً.",
    "target": "جَدِيدَةً",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ"
    ],
    "answer": 2,
    "explanation": "جَدِيدَةً berstatus مَنْصُوبٌ. جَدِيدَةً — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-07",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "سَكَنْتُ فِي بَيْتٍ صَغِيرٍ.",
    "target": "صَغِيرٍ",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "تَمْيِيزٌ",
      "مُضَافٌ إِلَيْهِ",
      "حَالٌ",
      "نَعْتٌ"
    ],
    "answer": 3,
    "explanation": "صَغِيرٍ — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-08",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "وَصَلَتْ طَالِبَةٌ نَشِيطَةٌ.",
    "target": "نَشِيطَةٌ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 3,
    "explanation": "نَشِيطَةٌ berstatus مَرْفُوعٌ. نَشِيطَةٌ — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-09",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "سَمِعْتُ خَبَرًا سَارًّا.",
    "target": "سَارًّا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "نَعْتٌ",
      "حَالٌ",
      "تَمْيِيزٌ",
      "مُضَافٌ إِلَيْهِ"
    ],
    "answer": 0,
    "explanation": "سَارًّا — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-naat-10",
    "lessonId": "nahwu-naat",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "نَظَرْتُ إِلَى لَوْحَةٍ رَائِعَةٍ.",
    "target": "رَائِعَةٍ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 2,
    "explanation": "رَائِعَةٍ berstatus مَجْرُورٌ. رَائِعَةٍ — Na‘at mengikuti man‘ut dalam i‘rab, ketakrifan, gender, dan bilangan sesuai kaidah. Pada contoh ini ia menyifati isim sebelumnya."
  },
  {
    "id": "nahwu-jar-01",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "فِي الْمَكْتَبَةِ",
    "target": "الْمَكْتَبَةِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 2,
    "explanation": "الْمَكْتَبَةِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-02",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "إِلَى الْجَامِعَةِ",
    "target": "الْجَامِعَةِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 2,
    "explanation": "الْجَامِعَةِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-03",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "مِنَ السُّوقِ",
    "target": "السُّوقِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 2,
    "explanation": "السُّوقِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-04",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "عَلَى الْمَكْتَبِ",
    "target": "الْمَكْتَبِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ"
    ],
    "answer": 3,
    "explanation": "الْمَكْتَبِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-05",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "عَنِ الْمَوْضُوعِ",
    "target": "الْمَوْضُوعِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ"
    ],
    "answer": 3,
    "explanation": "الْمَوْضُوعِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-06",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "بِالْقَلَمِ",
    "target": "الْقَلَمِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 2,
    "explanation": "الْقَلَمِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-07",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "عَلَى الطَّالِبِ",
    "target": "الطَّالِبِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 1,
    "explanation": "الطَّالِبِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-08",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "كَالْأَسَدِ",
    "target": "الْأَسَدِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ"
    ],
    "answer": 1,
    "explanation": "الْأَسَدِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-09",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "فِي الْمُخْتَبَرِ",
    "target": "الْمُخْتَبَرِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ"
    ],
    "answer": 3,
    "explanation": "الْمُخْتَبَرِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-jar-10",
    "lessonId": "nahwu-jar",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "إِلَى الْمَطَارِ",
    "target": "الْمَطَارِ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ"
    ],
    "answer": 0,
    "explanation": "الْمَطَارِ — Isim yang didahului huruf jar berstatus majrur. Tanda jar pada contoh isim tunggal ini adalah kasrah."
  },
  {
    "id": "nahwu-kana-01",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "كَانَ الْجَوُّ جَمِيلًا.",
    "target": "جَمِيلًا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "فَاعِلٌ",
      "اِسْمُ الْفِعْلِ النَّاسِخِ",
      "خَبَرُ الْفِعْلِ النَّاسِخِ"
    ],
    "answer": 3,
    "explanation": "جَمِيلًا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-02",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "أَصْبَحَ الطَّالِبُ نَشِيطًا.",
    "target": "نَشِيطًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "نَشِيطًا berstatus مَنْصُوبٌ. نَشِيطًا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-03",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "أَمْسَى الطَّرِيقُ هَادِئًا.",
    "target": "هَادِئًا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "خَبَرُ الْفِعْلِ النَّاسِخِ",
      "اِسْمُ الْفِعْلِ النَّاسِخِ",
      "فَاعِلٌ",
      "مَفْعُولٌ بِهِ"
    ],
    "answer": 0,
    "explanation": "هَادِئًا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-04",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "صَارَ الْمَاءُ بَارِدًا.",
    "target": "بَارِدًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ"
    ],
    "answer": 1,
    "explanation": "بَارِدًا berstatus مَنْصُوبٌ. بَارِدًا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-05",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "لَيْسَ الدَّرْسُ صَعْبًا.",
    "target": "صَعْبًا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "خَبَرُ الْفِعْلِ النَّاسِخِ",
      "فَاعِلٌ",
      "اِسْمُ الْفِعْلِ النَّاسِخِ"
    ],
    "answer": 1,
    "explanation": "صَعْبًا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-06",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "ظَلَّ الْبَابُ مَفْتُوحًا.",
    "target": "مَفْتُوحًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "مَفْتُوحًا berstatus مَنْصُوبٌ. مَفْتُوحًا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-07",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "بَاتَ الطِّفْلُ نَائِمًا.",
    "target": "نَائِمًا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "اِسْمُ الْفِعْلِ النَّاسِخِ",
      "مَفْعُولٌ بِهِ",
      "فَاعِلٌ",
      "خَبَرُ الْفِعْلِ النَّاسِخِ"
    ],
    "answer": 3,
    "explanation": "نَائِمًا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-08",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "كَانَتِ الْغُرْفَةُ نَظِيفَةً.",
    "target": "نَظِيفَةً",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ"
    ],
    "answer": 0,
    "explanation": "نَظِيفَةً berstatus مَنْصُوبٌ. نَظِيفَةً — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-09",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "مَا زَالَ الْعَمَلُ مُسْتَمِرًّا.",
    "target": "مُسْتَمِرًّا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "خَبَرُ الْفِعْلِ النَّاسِخِ",
      "مَفْعُولٌ بِهِ",
      "اِسْمُ الْفِعْلِ النَّاسِخِ",
      "فَاعِلٌ"
    ],
    "answer": 0,
    "explanation": "مُسْتَمِرًّا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-kana-10",
    "lessonId": "nahwu-kana",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "أَضْحَى الْمَكَانُ مُزْدَحِمًا.",
    "target": "مُزْدَحِمًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ"
    ],
    "answer": 0,
    "explanation": "مُزْدَحِمًا berstatus مَنْصُوبٌ. مُزْدَحِمًا — Kana dan saudara-saudaranya merafa‘kan isim dan menashabkan khabar. Kata sasaran adalah khabar pada setiap contoh."
  },
  {
    "id": "nahwu-inna-01",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "إِنَّ الْعِلْمَ نَافِعٌ.",
    "target": "الْعِلْمَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "اِسْمُ الْحَرْفِ النَّاسِخِ",
      "نَعْتٌ",
      "فَاعِلٌ",
      "خَبَرُ الْحَرْفِ النَّاسِخِ"
    ],
    "answer": 0,
    "explanation": "الْعِلْمَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-02",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "إِنَّ الطَّالِبَ مُجْتَهِدٌ.",
    "target": "الطَّالِبَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ"
    ],
    "answer": 2,
    "explanation": "الطَّالِبَ berstatus مَنْصُوبٌ. الطَّالِبَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-03",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "لَعَلَّ الْغَائِبَ حَاضِرٌ.",
    "target": "الْغَائِبَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "اِسْمُ الْحَرْفِ النَّاسِخِ",
      "خَبَرُ الْحَرْفِ النَّاسِخِ",
      "نَعْتٌ"
    ],
    "answer": 1,
    "explanation": "الْغَائِبَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-04",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "لَيْتَ الْوَقْتَ طَوِيلٌ.",
    "target": "الْوَقْتَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ"
    ],
    "answer": 0,
    "explanation": "الْوَقْتَ berstatus مَنْصُوبٌ. الْوَقْتَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-05",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "كَأَنَّ الْقَمَرَ مِصْبَاحٌ.",
    "target": "الْقَمَرَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "اِسْمُ الْحَرْفِ النَّاسِخِ",
      "نَعْتٌ",
      "خَبَرُ الْحَرْفِ النَّاسِخِ",
      "فَاعِلٌ"
    ],
    "answer": 0,
    "explanation": "الْقَمَرَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-06",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "إِنَّ الْمَكْتَبَةَ وَاسِعَةٌ.",
    "target": "الْمَكْتَبَةَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "الْمَكْتَبَةَ berstatus مَنْصُوبٌ. الْمَكْتَبَةَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-07",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "عَلِمْتُ أَنَّ الْخَبَرَ صَحِيحٌ.",
    "target": "الْخَبَرَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "فَاعِلٌ",
      "نَعْتٌ",
      "خَبَرُ الْحَرْفِ النَّاسِخِ",
      "اِسْمُ الْحَرْفِ النَّاسِخِ"
    ],
    "answer": 3,
    "explanation": "الْخَبَرَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-08",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "إِنَّ النَّجَاحَ مُمْكِنٌ.",
    "target": "النَّجَاحَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 2,
    "explanation": "النَّجَاحَ berstatus مَنْصُوبٌ. النَّجَاحَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-09",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "لَعَلَّ السَّفَرَ قَرِيبٌ.",
    "target": "السَّفَرَ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "اِسْمُ الْحَرْفِ النَّاسِخِ",
      "خَبَرُ الْحَرْفِ النَّاسِخِ",
      "فَاعِلٌ",
      "نَعْتٌ"
    ],
    "answer": 0,
    "explanation": "السَّفَرَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-inna-10",
    "lessonId": "nahwu-inna",
    "world": "nahwu",
    "difficulty": "sedang",
    "prompt": "لَيْتَ السَّلَامَ دَائِمٌ.",
    "target": "السَّلَامَ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 2,
    "explanation": "السَّلَامَ berstatus مَنْصُوبٌ. السَّلَامَ — Inna dan saudara-saudaranya menashabkan isim dan merafa‘kan khabar. Kata sasaran adalah isim huruf nasikh."
  },
  {
    "id": "nahwu-hal-01",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "عَادَ الْمُسَافِرُ مُتْعَبًا.",
    "target": "مُتْعَبًا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "نَعْتٌ",
      "حَالٌ",
      "تَمْيِيزٌ",
      "مَفْعُولٌ بِهِ"
    ],
    "answer": 1,
    "explanation": "مُتْعَبًا — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-02",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "دَخَلَ الطَّالِبُ مُبْتَسِمًا.",
    "target": "مُبْتَسِمًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "مُبْتَسِمًا berstatus مَنْصُوبٌ. مُبْتَسِمًا — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-03",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "خَرَجَتِ الطَّالِبَةُ فَرِحَةً.",
    "target": "فَرِحَةً",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "حَالٌ",
      "تَمْيِيزٌ",
      "مَفْعُولٌ بِهِ",
      "نَعْتٌ"
    ],
    "answer": 0,
    "explanation": "فَرِحَةً — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-04",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "وَصَلَ الْقِطَارُ مُتَأَخِّرًا.",
    "target": "مُتَأَخِّرًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "مُتَأَخِّرًا berstatus مَنْصُوبٌ. مُتَأَخِّرًا — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-05",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "وَقَفَ الْمُعَلِّمُ صَامِتًا.",
    "target": "صَامِتًا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "تَمْيِيزٌ",
      "حَالٌ",
      "مَفْعُولٌ بِهِ",
      "نَعْتٌ"
    ],
    "answer": 1,
    "explanation": "صَامِتًا — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-06",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "جَاءَ الطِّفْلُ بَاكِيًا.",
    "target": "بَاكِيًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ"
    ],
    "answer": 0,
    "explanation": "بَاكِيًا berstatus مَنْصُوبٌ. بَاكِيًا — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-07",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "رَجَعَ الْفَرِيقُ مُنْتَصِرًا.",
    "target": "مُنْتَصِرًا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "تَمْيِيزٌ",
      "مَفْعُولٌ بِهِ",
      "نَعْتٌ",
      "حَالٌ"
    ],
    "answer": 3,
    "explanation": "مُنْتَصِرًا — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-08",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "جَلَسَ الضَّيْفُ مُطْمَئِنًّا.",
    "target": "مُطْمَئِنًّا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ"
    ],
    "answer": 1,
    "explanation": "مُطْمَئِنًّا berstatus مَنْصُوبٌ. مُطْمَئِنًّا — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-09",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "سَارَ الرَّجُلُ مُسْرِعًا.",
    "target": "مُسْرِعًا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "حَالٌ",
      "نَعْتٌ",
      "تَمْيِيزٌ",
      "مَفْعُولٌ بِهِ"
    ],
    "answer": 0,
    "explanation": "مُسْرِعًا — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-hal-10",
    "lessonId": "nahwu-hal",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "عَادَتِ الْبَاحِثَةُ مُتَفَائِلَةً.",
    "target": "مُتَفَائِلَةً",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ"
    ],
    "answer": 0,
    "explanation": "مُتَفَائِلَةً berstatus مَنْصُوبٌ. مُتَفَائِلَةً — Hal menerangkan keadaan pemilik hal pada saat terjadinya perbuatan. Hal tunggal pada contoh ini manshub."
  },
  {
    "id": "nahwu-tamyiz-01",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "اشْتَرَيْتُ عِشْرِينَ كِتَابًا.",
    "target": "كِتَابًا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "مَفْعُولٌ مُطْلَقٌ",
      "تَمْيِيزٌ",
      "حَالٌ",
      "نَعْتٌ"
    ],
    "answer": 1,
    "explanation": "كِتَابًا — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-02",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "فِي الْقَاعَةِ ثَلَاثُونَ طَالِبًا.",
    "target": "طَالِبًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ"
    ],
    "answer": 0,
    "explanation": "طَالِبًا berstatus مَنْصُوبٌ. طَالِبًا — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-03",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "ازْدَادَ الطَّالِبُ عِلْمًا.",
    "target": "عِلْمًا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "تَمْيِيزٌ",
      "مَفْعُولٌ مُطْلَقٌ",
      "نَعْتٌ",
      "حَالٌ"
    ],
    "answer": 0,
    "explanation": "عِلْمًا — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-04",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "امْتَلَأَ الْقَلْبُ فَرَحًا.",
    "target": "فَرَحًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 1,
    "explanation": "فَرَحًا berstatus مَنْصُوبٌ. فَرَحًا — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-05",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "طَابَ الْمَكَانُ هَوَاءً.",
    "target": "هَوَاءً",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "نَعْتٌ",
      "حَالٌ",
      "تَمْيِيزٌ",
      "مَفْعُولٌ مُطْلَقٌ"
    ],
    "answer": 2,
    "explanation": "هَوَاءً — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-06",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "اشْتَرَيْتُ خَمْسِينَ قَلَمًا.",
    "target": "قَلَمًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "قَلَمًا berstatus مَنْصُوبٌ. قَلَمًا — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-07",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "هُوَ أَكْثَرُ مِنِّي خِبْرَةً.",
    "target": "خِبْرَةً",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "نَعْتٌ",
      "حَالٌ",
      "مَفْعُولٌ مُطْلَقٌ",
      "تَمْيِيزٌ"
    ],
    "answer": 3,
    "explanation": "خِبْرَةً — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-08",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "ازْدَادَ الْبَحْثُ وُضُوحًا.",
    "target": "وُضُوحًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "وُضُوحًا berstatus مَنْصُوبٌ. وُضُوحًا — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-09",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "عِنْدِي أَرْبَعُونَ دِرْهَمًا.",
    "target": "دِرْهَمًا",
    "question": "Apa fungsi kata sasaran?",
    "choices": [
      "نَعْتٌ",
      "مَفْعُولٌ مُطْلَقٌ",
      "حَالٌ",
      "تَمْيِيزٌ"
    ],
    "answer": 3,
    "explanation": "دِرْهَمًا — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-tamyiz-10",
    "lessonId": "nahwu-tamyiz",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "هِيَ أَحْسَنُ خُلُقًا.",
    "target": "خُلُقًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "خُلُقًا berstatus مَنْصُوبٌ. خُلُقًا — Tamyiz menjelaskan makna yang masih samar, seperti ukuran, bilangan, atau nisbah. Pada contoh ini ia manshub."
  },
  {
    "id": "nahwu-istithna-01",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "حَضَرَ الطُّلَّابُ إِلَّا طَالِبًا.",
    "target": "طَالِبًا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "حَالٌ",
      "مُسْتَثْنًى",
      "مُسْتَثْنًى مِنْهُ",
      "بَدَلٌ"
    ],
    "answer": 1,
    "explanation": "طَالِبًا — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-02",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "قَرَأْتُ الْكُتُبَ إِلَّا كِتَابًا.",
    "target": "كِتَابًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ"
    ],
    "answer": 2,
    "explanation": "كِتَابًا berstatus مَنْصُوبٌ. كِتَابًا — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-03",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "وَصَلَ الْمُسَافِرُونَ إِلَّا مُسَافِرًا.",
    "target": "مُسَافِرًا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مُسْتَثْنًى",
      "بَدَلٌ",
      "حَالٌ",
      "مُسْتَثْنًى مِنْهُ"
    ],
    "answer": 0,
    "explanation": "مُسَافِرًا — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-04",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "أَكَلْتُ الْفَوَاكِهَ إِلَّا تُفَّاحَةً.",
    "target": "تُفَّاحَةً",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ"
    ],
    "answer": 1,
    "explanation": "تُفَّاحَةً berstatus مَنْصُوبٌ. تُفَّاحَةً — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-05",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "نَجَحَ الْمُتَسَابِقُونَ إِلَّا مُتَسَابِقًا.",
    "target": "مُتَسَابِقًا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مُسْتَثْنًى",
      "حَالٌ",
      "مُسْتَثْنًى مِنْهُ",
      "بَدَلٌ"
    ],
    "answer": 0,
    "explanation": "مُتَسَابِقًا — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-06",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "فَتَحْتُ الْأَبْوَابَ إِلَّا بَابًا.",
    "target": "بَابًا",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَرْفُوعٌ",
      "مَجْرُورٌ"
    ],
    "answer": 1,
    "explanation": "بَابًا berstatus مَنْصُوبٌ. بَابًا — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-07",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "زُرْتُ الْمُدُنَ إِلَّا مَدِينَةً.",
    "target": "مَدِينَةً",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مُسْتَثْنًى",
      "حَالٌ",
      "بَدَلٌ",
      "مُسْتَثْنًى مِنْهُ"
    ],
    "answer": 0,
    "explanation": "مَدِينَةً — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-08",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "حَفِظْتُ الْقَصَائِدَ إِلَّا قَصِيدَةً.",
    "target": "قَصِيدَةً",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ",
      "مَجْزُومٌ"
    ],
    "answer": 1,
    "explanation": "قَصِيدَةً berstatus مَنْصُوبٌ. قَصِيدَةً — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-09",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "شَارَكَ الْأَعْضَاءُ إِلَّا عُضْوًا.",
    "target": "عُضْوًا",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مُسْتَثْنًى",
      "حَالٌ",
      "بَدَلٌ",
      "مُسْتَثْنًى مِنْهُ"
    ],
    "answer": 0,
    "explanation": "عُضْوًا — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-istithna-10",
    "lessonId": "nahwu-istithna",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "جَمَعْتُ الْأَوْرَاقَ إِلَّا وَرَقَةً.",
    "target": "وَرَقَةً",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْرُورٌ",
      "مَجْزُومٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 3,
    "explanation": "وَرَقَةً berstatus مَنْصُوبٌ. وَرَقَةً — Dalam istitsna’ sempurna positif dengan إِلَّا, mustatsna wajib manshub."
  },
  {
    "id": "nahwu-naib-01",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "كُتِبَ التَّقْرِيرُ.",
    "target": "التَّقْرِيرُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ",
      "فَاعِلٌ",
      "نَائِبُ فَاعِلٍ"
    ],
    "answer": 3,
    "explanation": "التَّقْرِيرُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-02",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "فُتِحَ الْبَابُ.",
    "target": "الْبَابُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْرُورٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ"
    ],
    "answer": 0,
    "explanation": "الْبَابُ berstatus مَرْفُوعٌ. الْبَابُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-03",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "قُرِئَ الْمَقَالُ.",
    "target": "الْمَقَالُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "خَبَرٌ",
      "نَائِبُ فَاعِلٍ",
      "فَاعِلٌ",
      "مَفْعُولٌ بِهِ"
    ],
    "answer": 1,
    "explanation": "الْمَقَالُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-04",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "شُرِحَ الدَّرْسُ.",
    "target": "الدَّرْسُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَجْزُومٌ",
      "مَجْرُورٌ",
      "مَرْفُوعٌ",
      "مَنْصُوبٌ"
    ],
    "answer": 2,
    "explanation": "الدَّرْسُ berstatus مَرْفُوعٌ. الدَّرْسُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-05",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "جُمِعَتِ الْبَيَانَاتُ.",
    "target": "الْبَيَانَاتُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ",
      "نَائِبُ فَاعِلٍ",
      "فَاعِلٌ"
    ],
    "answer": 2,
    "explanation": "الْبَيَانَاتُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-06",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "نُشِرَ الْبَحْثُ.",
    "target": "الْبَحْثُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَجْزُومٌ",
      "مَنْصُوبٌ",
      "مَجْرُورٌ"
    ],
    "answer": 0,
    "explanation": "الْبَحْثُ berstatus مَرْفُوعٌ. الْبَحْثُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-07",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "حُلَّتِ الْمَسْأَلَةُ.",
    "target": "الْمَسْأَلَةُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "مَفْعُولٌ بِهِ",
      "خَبَرٌ",
      "فَاعِلٌ",
      "نَائِبُ فَاعِلٍ"
    ],
    "answer": 3,
    "explanation": "الْمَسْأَلَةُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-08",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "كُرِّمَ الْفَائِزُ.",
    "target": "الْفَائِزُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ"
    ],
    "answer": 0,
    "explanation": "الْفَائِزُ berstatus مَرْفُوعٌ. الْفَائِزُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-09",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "أُعْلِنَتِ النَّتِيجَةُ.",
    "target": "النَّتِيجَةُ",
    "question": "Apa kedudukan kata sasaran?",
    "choices": [
      "نَائِبُ فَاعِلٍ",
      "خَبَرٌ",
      "مَفْعُولٌ بِهِ",
      "فَاعِلٌ"
    ],
    "answer": 0,
    "explanation": "النَّتِيجَةُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-naib-10",
    "lessonId": "nahwu-naib",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "رُسِمَتِ الْخَرِيطَةُ.",
    "target": "الْخَرِيطَةُ",
    "question": "Apa status i‘rab kata sasaran?",
    "choices": [
      "مَرْفُوعٌ",
      "مَنْصُوبٌ",
      "مَجْزُومٌ",
      "مَجْرُورٌ"
    ],
    "answer": 0,
    "explanation": "الْخَرِيطَةُ berstatus مَرْفُوعٌ. الْخَرِيطَةُ — Na’ibul fa‘il menggantikan fa‘il pada konstruksi pasif dan berstatus marfu‘."
  },
  {
    "id": "nahwu-jazm-01",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَمْ يَكْتُبْ.",
    "target": "يَكْتُبْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "الضَّمَّةُ",
      "الْفَتْحَةُ",
      "الْكَسْرَةُ",
      "السُّكُونُ"
    ],
    "answer": 3,
    "explanation": "يَكْتُبْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-02",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَمْ يَذْهَبْ.",
    "target": "يَذْهَبْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "الضَّمَّةُ",
      "الْكَسْرَةُ",
      "الْفَتْحَةُ",
      "السُّكُونُ"
    ],
    "answer": 3,
    "explanation": "يَذْهَبْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-03",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَمْ يَفْهَمْ.",
    "target": "يَفْهَمْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "الْفَتْحَةُ",
      "الضَّمَّةُ",
      "السُّكُونُ",
      "الْكَسْرَةُ"
    ],
    "answer": 2,
    "explanation": "يَفْهَمْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-04",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَمْ يَجْلِسْ.",
    "target": "يَجْلِسْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "الْكَسْرَةُ",
      "السُّكُونُ",
      "الضَّمَّةُ",
      "الْفَتْحَةُ"
    ],
    "answer": 1,
    "explanation": "يَجْلِسْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-05",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَمْ يَسْمَعْ.",
    "target": "يَسْمَعْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "السُّكُونُ",
      "الْكَسْرَةُ",
      "الْفَتْحَةُ",
      "الضَّمَّةُ"
    ],
    "answer": 0,
    "explanation": "يَسْمَعْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-06",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَا تَكْذِبْ.",
    "target": "تَكْذِبْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "الضَّمَّةُ",
      "الْفَتْحَةُ",
      "الْكَسْرَةُ",
      "السُّكُونُ"
    ],
    "answer": 3,
    "explanation": "تَكْذِبْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-07",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَا تَغْضَبْ.",
    "target": "تَغْضَبْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "الْكَسْرَةُ",
      "الْفَتْحَةُ",
      "الضَّمَّةُ",
      "السُّكُونُ"
    ],
    "answer": 3,
    "explanation": "تَغْضَبْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-08",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَا تَلْعَبْ.",
    "target": "تَلْعَبْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "السُّكُونُ",
      "الْفَتْحَةُ",
      "الضَّمَّةُ",
      "الْكَسْرَةُ"
    ],
    "answer": 0,
    "explanation": "تَلْعَبْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-09",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَا تَفْتَحْ.",
    "target": "تَفْتَحْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "الضَّمَّةُ",
      "الْفَتْحَةُ",
      "الْكَسْرَةُ",
      "السُّكُونُ"
    ],
    "answer": 3,
    "explanation": "تَفْتَحْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "nahwu-jazm-10",
    "lessonId": "nahwu-jazm",
    "world": "nahwu",
    "difficulty": "sulit",
    "prompt": "لَا تَتْرُكْ.",
    "target": "تَتْرُكْ",
    "question": "Apa tanda i‘rab kata sasaran?",
    "choices": [
      "الْفَتْحَةُ",
      "الضَّمَّةُ",
      "السُّكُونُ",
      "الْكَسْرَةُ"
    ],
    "answer": 2,
    "explanation": "تَتْرُكْ — Fi‘il mudhari‘ setelah لَمْ atau لَا النَّاهِيَةُ menjadi majzum. Pada fi‘il shahih akhir di contoh ini, tandanya sukun."
  },
  {
    "id": "sharaf-madhi-01",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَكْتُبُ",
    "target": "يَكْتُبُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "كَتَبَ",
      "كَاتِبٌ",
      "اُكْتُبْ",
      "كِتَابَةٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: كَتَبَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-02",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَنْصُرُ",
    "target": "يَنْصُرُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "نَاصِرٌ",
      "نَصْرٌ",
      "نَصَرَ",
      "اُنْصُرْ"
    ],
    "answer": 2,
    "explanation": "Jawaban: نَصَرَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-03",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَفْتَحُ",
    "target": "يَفْتَحُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "فَاتِحٌ",
      "اِفْتَحْ",
      "فَتْحٌ",
      "فَتَحَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: فَتَحَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-04",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَضْرِبُ",
    "target": "يَضْرِبُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "ضَارِبٌ",
      "اِضْرِبْ",
      "ضَرْبٌ",
      "ضَرَبَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: ضَرَبَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-05",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَجْمَعُ",
    "target": "يَجْمَعُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "جَمْعٌ",
      "جَامِعٌ",
      "جَمَعَ",
      "اِجْمَعْ"
    ],
    "answer": 2,
    "explanation": "Jawaban: جَمَعَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-06",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَحْفَظُ",
    "target": "يَحْفَظُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "حِفْظٌ",
      "اِحْفَظْ",
      "حَفِظَ",
      "حَافِظٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: حَفِظَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-07",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَسْمَعُ",
    "target": "يَسْمَعُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "سَمِعَ",
      "اِسْمَعْ",
      "سَامِعٌ",
      "سَمَاعٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: سَمِعَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-08",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَشْرَبُ",
    "target": "يَشْرَبُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "شُرْبٌ",
      "اِشْرَبْ",
      "شَرِبَ",
      "شَارِبٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: شَرِبَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-09",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَرْسُمُ",
    "target": "يَرْسُمُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "رَسْمٌ",
      "اُرْسُمْ",
      "رَسَمَ",
      "رَاسِمٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: رَسَمَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-madhi-10",
    "lessonId": "sharaf-madhi",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "يَغْسِلُ",
    "target": "يَغْسِلُ",
    "question": "Pilih bentuk fi‘il madhi (هُوَ) dari kata ini.",
    "choices": [
      "غَاسِلٌ",
      "اِغْسِلْ",
      "غَسَلَ",
      "غَسْلٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: غَسَلَ. Fi‘il madhi bentuk dasar orang ketiga laki-laki tunggal menunjukkan perbuatan lampau."
  },
  {
    "id": "sharaf-mudhari-01",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "كَتَبَ",
    "target": "كَتَبَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "اُكْتُبْ",
      "يَكْتُبُ",
      "كِتَابَةٌ",
      "كَاتِبٌ"
    ],
    "answer": 1,
    "explanation": "Jawaban: يَكْتُبُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-02",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "نَصَرَ",
    "target": "نَصَرَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "نَصْرٌ",
      "يَنْصُرُ",
      "نَاصِرٌ",
      "اُنْصُرْ"
    ],
    "answer": 1,
    "explanation": "Jawaban: يَنْصُرُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-03",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "فَتَحَ",
    "target": "فَتَحَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "يَفْتَحُ",
      "اِفْتَحْ",
      "فَاتِحٌ",
      "فَتْحٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: يَفْتَحُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-04",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "ضَرَبَ",
    "target": "ضَرَبَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "ضَارِبٌ",
      "ضَرْبٌ",
      "يَضْرِبُ",
      "اِضْرِبْ"
    ],
    "answer": 2,
    "explanation": "Jawaban: يَضْرِبُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-05",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "جَمَعَ",
    "target": "جَمَعَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "جَامِعٌ",
      "يَجْمَعُ",
      "اِجْمَعْ",
      "جَمْعٌ"
    ],
    "answer": 1,
    "explanation": "Jawaban: يَجْمَعُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-06",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "حَفِظَ",
    "target": "حَفِظَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "حِفْظٌ",
      "اِحْفَظْ",
      "حَافِظٌ",
      "يَحْفَظُ"
    ],
    "answer": 3,
    "explanation": "Jawaban: يَحْفَظُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-07",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "سَمِعَ",
    "target": "سَمِعَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "يَسْمَعُ",
      "سَامِعٌ",
      "اِسْمَعْ",
      "سَمَاعٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: يَسْمَعُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-08",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "شَرِبَ",
    "target": "شَرِبَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "اِشْرَبْ",
      "شُرْبٌ",
      "شَارِبٌ",
      "يَشْرَبُ"
    ],
    "answer": 3,
    "explanation": "Jawaban: يَشْرَبُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-09",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "رَسَمَ",
    "target": "رَسَمَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "اُرْسُمْ",
      "رَاسِمٌ",
      "يَرْسُمُ",
      "رَسْمٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: يَرْسُمُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-mudhari-10",
    "lessonId": "sharaf-mudhari",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "غَسَلَ",
    "target": "غَسَلَ",
    "question": "Pilih bentuk fi‘il mudhari‘ (هُوَ).",
    "choices": [
      "غَاسِلٌ",
      "اِغْسِلْ",
      "يَغْسِلُ",
      "غَسْلٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: يَغْسِلُ. Fi‘il mudhari‘ untuk هُوَ memiliki awalan يَـ pada fi‘il tsulatsi mujarrad; vokal ‘ain mengikuti bab kata."
  },
  {
    "id": "sharaf-amar-01",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "كَتَبَ",
    "target": "كَتَبَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "اُكْتُبْ",
      "كِتَابَةٌ",
      "يَكْتُبُ",
      "كَاتِبٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اُكْتُبْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-02",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "نَصَرَ",
    "target": "نَصَرَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "نَاصِرٌ",
      "يَنْصُرُ",
      "نَصْرٌ",
      "اُنْصُرْ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اُنْصُرْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-03",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "فَتَحَ",
    "target": "فَتَحَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "اِفْتَحْ",
      "فَتْحٌ",
      "فَاتِحٌ",
      "يَفْتَحُ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِفْتَحْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-04",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "ضَرَبَ",
    "target": "ضَرَبَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "يَضْرِبُ",
      "ضَرْبٌ",
      "ضَارِبٌ",
      "اِضْرِبْ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اِضْرِبْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-05",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "جَمَعَ",
    "target": "جَمَعَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "اِجْمَعْ",
      "جَمْعٌ",
      "جَامِعٌ",
      "يَجْمَعُ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِجْمَعْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-06",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "حَفِظَ",
    "target": "حَفِظَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "يَحْفَظُ",
      "حِفْظٌ",
      "حَافِظٌ",
      "اِحْفَظْ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اِحْفَظْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-07",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "سَمِعَ",
    "target": "سَمِعَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "سَمَاعٌ",
      "يَسْمَعُ",
      "اِسْمَعْ",
      "سَامِعٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: اِسْمَعْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-08",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "شَرِبَ",
    "target": "شَرِبَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "شَارِبٌ",
      "اِشْرَبْ",
      "شُرْبٌ",
      "يَشْرَبُ"
    ],
    "answer": 1,
    "explanation": "Jawaban: اِشْرَبْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-09",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "رَسَمَ",
    "target": "رَسَمَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "يَرْسُمُ",
      "رَسْمٌ",
      "اُرْسُمْ",
      "رَاسِمٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: اُرْسُمْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-amar-10",
    "lessonId": "sharaf-amar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "غَسَلَ",
    "target": "غَسَلَ",
    "question": "Pilih bentuk perintah untuk أَنْتَ.",
    "choices": [
      "غَسْلٌ",
      "غَاسِلٌ",
      "يَغْسِلُ",
      "اِغْسِلْ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اِغْسِلْ. Fi‘il amar untuk أَنْتَ dibentuk dari mudhari‘ mukhathab majzum dengan menghilangkan huruf mudhara‘ah dan menambah hamzat washl bila diperlukan."
  },
  {
    "id": "sharaf-masdar-01",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "كَتَبَ",
    "target": "كَتَبَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "اُكْتُبْ",
      "كِتَابَةٌ",
      "يَكْتُبُ",
      "كَاتِبٌ"
    ],
    "answer": 1,
    "explanation": "Jawaban: كِتَابَةٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-02",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "نَصَرَ",
    "target": "نَصَرَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "اُنْصُرْ",
      "نَصْرٌ",
      "يَنْصُرُ",
      "نَاصِرٌ"
    ],
    "answer": 1,
    "explanation": "Jawaban: نَصْرٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-03",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "فَتَحَ",
    "target": "فَتَحَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "فَاتِحٌ",
      "فَتْحٌ",
      "يَفْتَحُ",
      "اِفْتَحْ"
    ],
    "answer": 1,
    "explanation": "Jawaban: فَتْحٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-04",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "ضَرَبَ",
    "target": "ضَرَبَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "ضَارِبٌ",
      "اِضْرِبْ",
      "ضَرْبٌ",
      "يَضْرِبُ"
    ],
    "answer": 2,
    "explanation": "Jawaban: ضَرْبٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-05",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "جَمَعَ",
    "target": "جَمَعَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "اِجْمَعْ",
      "جَامِعٌ",
      "يَجْمَعُ",
      "جَمْعٌ"
    ],
    "answer": 3,
    "explanation": "Jawaban: جَمْعٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-06",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "حَفِظَ",
    "target": "حَفِظَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "حَافِظٌ",
      "يَحْفَظُ",
      "حِفْظٌ",
      "اِحْفَظْ"
    ],
    "answer": 2,
    "explanation": "Jawaban: حِفْظٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-07",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "سَمِعَ",
    "target": "سَمِعَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "سَمَاعٌ",
      "يَسْمَعُ",
      "اِسْمَعْ",
      "سَامِعٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: سَمَاعٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-08",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "شَرِبَ",
    "target": "شَرِبَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "شُرْبٌ",
      "اِشْرَبْ",
      "شَارِبٌ",
      "يَشْرَبُ"
    ],
    "answer": 0,
    "explanation": "Jawaban: شُرْبٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-09",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "رَسَمَ",
    "target": "رَسَمَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "رَاسِمٌ",
      "رَسْمٌ",
      "اُرْسُمْ",
      "يَرْسُمُ"
    ],
    "answer": 1,
    "explanation": "Jawaban: رَسْمٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-masdar-10",
    "lessonId": "sharaf-masdar",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "غَسَلَ",
    "target": "غَسَلَ",
    "question": "Pilih salah satu bentuk masdar kata ini.",
    "choices": [
      "غَسْلٌ",
      "غَاسِلٌ",
      "يَغْسِلُ",
      "اِغْسِلْ"
    ],
    "answer": 0,
    "explanation": "Jawaban: غَسْلٌ. Masdar menunjukkan perbuatan tanpa waktu. Masdar fi‘il tsulatsi mujarrad umumnya mengikuti penggunaan yang diriwayatkan dalam bahasa."
  },
  {
    "id": "sharaf-dhamir-01",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "كَتَبَ · هُمْ",
    "target": "هُمْ",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "كَتَبَا",
      "كَتَبْنَ",
      "كَتَبُوا",
      "كَتَبْتُمْ"
    ],
    "answer": 2,
    "explanation": "Jawaban: كَتَبُوا. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-02",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "نَصَرَ · هُنَّ",
    "target": "هُنَّ",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "نَصَرَا",
      "نَصَرْتُ",
      "نَصَرُوا",
      "نَصَرْنَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: نَصَرْنَ. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-03",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "فَتَحَ · أَنْتِ",
    "target": "أَنْتِ",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "فَتَحْتُ",
      "فَتَحَتْ",
      "فَتَحْتَ",
      "فَتَحْتِ"
    ],
    "answer": 3,
    "explanation": "Jawaban: فَتَحْتِ. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-04",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "ضَرَبَ · نَحْنُ",
    "target": "نَحْنُ",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "ضَرَبْتُمْ",
      "ضَرَبُوا",
      "ضَرَبْنَ",
      "ضَرَبْنَا"
    ],
    "answer": 3,
    "explanation": "Jawaban: ضَرَبْنَا. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-05",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "جَمَعَ · أَنَا",
    "target": "أَنَا",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "جَمَعَتْ",
      "جَمَعْنَا",
      "جَمَعْتُ",
      "جَمَعْتَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: جَمَعْتُ. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-06",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "حَفِظَ · هُمَا (مُذَكَّرٌ)",
    "target": "هُمَا (مُذَكَّرٌ)",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "حَفِظَتَا",
      "حَفِظَا",
      "حَفِظْنَ",
      "حَفِظُوا"
    ],
    "answer": 1,
    "explanation": "Jawaban: حَفِظَا. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-07",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "سَمِعَ · هِيَ",
    "target": "هِيَ",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "سَمِعُوا",
      "سَمِعْتُ",
      "سَمِعْتِ",
      "سَمِعَتْ"
    ],
    "answer": 3,
    "explanation": "Jawaban: سَمِعَتْ. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-08",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "شَرِبَ · أَنْتُمْ",
    "target": "أَنْتُمْ",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "شَرِبْتُنَّ",
      "شَرِبْنَا",
      "شَرِبُوا",
      "شَرِبْتُمْ"
    ],
    "answer": 3,
    "explanation": "Jawaban: شَرِبْتُمْ. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-09",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "رَسَمَ · أَنْتُنَّ",
    "target": "أَنْتُنَّ",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "رَسَمُوا",
      "رَسَمْنَ",
      "رَسَمْتُمْ",
      "رَسَمْتُنَّ"
    ],
    "answer": 3,
    "explanation": "Jawaban: رَسَمْتُنَّ. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-dhamir-10",
    "lessonId": "sharaf-dhamir",
    "world": "sharaf",
    "difficulty": "mudah",
    "prompt": "غَسَلَ · أَنْتُمَا",
    "target": "أَنْتُمَا",
    "question": "Pilih bentuk madhi yang sesuai dengan dhamir sasaran.",
    "choices": [
      "غَسَلَا",
      "غَسَلْتُمَا",
      "غَسَلْتُمْ",
      "غَسَلَتَا"
    ],
    "answer": 1,
    "explanation": "Jawaban: غَسَلْتُمَا. Pada fi‘il madhi shahih, akhiran menandai dhamir: misalnya ـتُ untuk أَنَا, ـنَا untuk نَحْنُ, dan ـُوا untuk هُمْ."
  },
  {
    "id": "sharaf-isimfail-01",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "كَتَبَ",
    "target": "كَتَبَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "يَكْتُبُ",
      "اُكْتُبْ",
      "كَاتِبٌ",
      "كِتَابَةٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: كَاتِبٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-02",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "نَصَرَ",
    "target": "نَصَرَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "اُنْصُرْ",
      "يَنْصُرُ",
      "نَاصِرٌ",
      "نَصْرٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: نَاصِرٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-03",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "فَتَحَ",
    "target": "فَتَحَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "اِفْتَحْ",
      "فَاتِحٌ",
      "يَفْتَحُ",
      "فَتْحٌ"
    ],
    "answer": 1,
    "explanation": "Jawaban: فَاتِحٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-04",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "ضَرَبَ",
    "target": "ضَرَبَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "اِضْرِبْ",
      "يَضْرِبُ",
      "ضَارِبٌ",
      "ضَرْبٌ"
    ],
    "answer": 2,
    "explanation": "Jawaban: ضَارِبٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-05",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "جَمَعَ",
    "target": "جَمَعَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "جَامِعٌ",
      "اِجْمَعْ",
      "يَجْمَعُ",
      "جَمْعٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: جَامِعٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-06",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "حَفِظَ",
    "target": "حَفِظَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "حِفْظٌ",
      "يَحْفَظُ",
      "اِحْفَظْ",
      "حَافِظٌ"
    ],
    "answer": 3,
    "explanation": "Jawaban: حَافِظٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-07",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "سَمِعَ",
    "target": "سَمِعَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "يَسْمَعُ",
      "سَامِعٌ",
      "سَمَاعٌ",
      "اِسْمَعْ"
    ],
    "answer": 1,
    "explanation": "Jawaban: سَامِعٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-08",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "شَرِبَ",
    "target": "شَرِبَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "اِشْرَبْ",
      "شَارِبٌ",
      "شُرْبٌ",
      "يَشْرَبُ"
    ],
    "answer": 1,
    "explanation": "Jawaban: شَارِبٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-09",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "رَسَمَ",
    "target": "رَسَمَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "يَرْسُمُ",
      "رَسْمٌ",
      "اُرْسُمْ",
      "رَاسِمٌ"
    ],
    "answer": 3,
    "explanation": "Jawaban: رَاسِمٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimfail-10",
    "lessonId": "sharaf-isimfail",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "غَسَلَ",
    "target": "غَسَلَ",
    "question": "Pilih bentuk isim fa‘il.",
    "choices": [
      "غَاسِلٌ",
      "يَغْسِلُ",
      "غَسْلٌ",
      "اِغْسِلْ"
    ],
    "answer": 0,
    "explanation": "Jawaban: غَاسِلٌ. Isim fa‘il dari fi‘il tsulatsi mujarrad shahih dibentuk pada pola فَاعِلٌ."
  },
  {
    "id": "sharaf-isimmaful-01",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "كَتَبَ",
    "target": "كَتَبَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "مَكْتُوبٌ",
      "يَكْتُبُ",
      "اُكْتُبْ",
      "كِتَابَةٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: مَكْتُوبٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-02",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "نَصَرَ",
    "target": "نَصَرَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "يَنْصُرُ",
      "نَصْرٌ",
      "مَنْصُورٌ",
      "اُنْصُرْ"
    ],
    "answer": 2,
    "explanation": "Jawaban: مَنْصُورٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-03",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "فَتَحَ",
    "target": "فَتَحَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "يَفْتَحُ",
      "اِفْتَحْ",
      "فَتْحٌ",
      "مَفْتُوحٌ"
    ],
    "answer": 3,
    "explanation": "Jawaban: مَفْتُوحٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-04",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "ضَرَبَ",
    "target": "ضَرَبَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "مَضْرُوبٌ",
      "اِضْرِبْ",
      "ضَرْبٌ",
      "يَضْرِبُ"
    ],
    "answer": 0,
    "explanation": "Jawaban: مَضْرُوبٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-05",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "جَمَعَ",
    "target": "جَمَعَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "اِجْمَعْ",
      "يَجْمَعُ",
      "جَمْعٌ",
      "مَجْمُوعٌ"
    ],
    "answer": 3,
    "explanation": "Jawaban: مَجْمُوعٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-06",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "حَفِظَ",
    "target": "حَفِظَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "اِحْفَظْ",
      "مَحْفُوظٌ",
      "يَحْفَظُ",
      "حِفْظٌ"
    ],
    "answer": 1,
    "explanation": "Jawaban: مَحْفُوظٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-07",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "سَمِعَ",
    "target": "سَمِعَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "مَسْمُوعٌ",
      "يَسْمَعُ",
      "اِسْمَعْ",
      "سَمَاعٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: مَسْمُوعٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-08",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "شَرِبَ",
    "target": "شَرِبَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "مَشْرُوبٌ",
      "اِشْرَبْ",
      "يَشْرَبُ",
      "شُرْبٌ"
    ],
    "answer": 0,
    "explanation": "Jawaban: مَشْرُوبٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-09",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "رَسَمَ",
    "target": "رَسَمَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "رَسْمٌ",
      "يَرْسُمُ",
      "مَرْسُومٌ",
      "اُرْسُمْ"
    ],
    "answer": 2,
    "explanation": "Jawaban: مَرْسُومٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-isimmaful-10",
    "lessonId": "sharaf-isimmaful",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "غَسَلَ",
    "target": "غَسَلَ",
    "question": "Pilih bentuk isim maf‘ul.",
    "choices": [
      "غَسْلٌ",
      "مَغْسُولٌ",
      "يَغْسِلُ",
      "اِغْسِلْ"
    ],
    "answer": 1,
    "explanation": "Jawaban: مَغْسُولٌ. Isim maf‘ul dari fi‘il tsulatsi mujarrad shahih transitif dibentuk pada pola مَفْعُولٌ."
  },
  {
    "id": "sharaf-form2-01",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "عَلَّمَ",
    "target": "عَلَّمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "اِسْتَفْعَلَ",
      "اِنْفَعَلَ",
      "فَعَّلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-02",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "دَرَّسَ",
    "target": "دَرَّسَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "اِفْتَعَلَ",
      "فَعَّلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-03",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "كَرَّمَ",
    "target": "كَرَّمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَعَّلَ",
      "فَعَّلَ",
      "أَفْعَلَ",
      "فَاعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-04",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "نَظَّمَ",
    "target": "نَظَّمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِفْتَعَلَ",
      "فَعَّلَ",
      "فَاعَلَ",
      "تَفَاعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-05",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "رَتَّبَ",
    "target": "رَتَّبَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "فَعَّلَ",
      "اِفْتَعَلَ",
      "فَاعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-06",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "فَسَّرَ",
    "target": "فَسَّرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِنْفَعَلَ",
      "فَعَّلَ",
      "اِفْتَعَلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-07",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "قَدَّمَ",
    "target": "قَدَّمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَعَّلَ",
      "فَاعَلَ",
      "اِسْتَفْعَلَ",
      "فَعَّلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-08",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "صَحَّحَ",
    "target": "صَحَّحَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَعَّلَ",
      "فَاعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَاعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-09",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "حَدَّدَ",
    "target": "حَدَّدَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِفْتَعَلَ",
      "فَاعَلَ",
      "فَعَّلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form2-10",
    "lessonId": "sharaf-form2",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "طَوَّرَ",
    "target": "طَوَّرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَعَّلَ",
      "اِسْتَفْعَلَ",
      "أَفْعَلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: فَعَّلَ. Bentuk II menambahkan tasydid pada huruf kedua akar kata (فَعَّلَ)."
  },
  {
    "id": "sharaf-form3-01",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "شَارَكَ",
    "target": "شَارَكَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "فَعَّلَ",
      "اِفْتَعَلَ",
      "تَفَعَّلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-02",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "نَاقَشَ",
    "target": "نَاقَشَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "اِفْتَعَلَ",
      "فَعَّلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-03",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "سَاعَدَ",
    "target": "سَاعَدَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَعَّلَ",
      "اِنْفَعَلَ",
      "فَاعَلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-04",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "جَاهَدَ",
    "target": "جَاهَدَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "اِفْتَعَلَ",
      "فَعَّلَ",
      "تَفَاعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-05",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "قَابَلَ",
    "target": "قَابَلَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَعَّلَ",
      "فَاعَلَ",
      "اِفْتَعَلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-06",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "رَافَقَ",
    "target": "رَافَقَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَاعَلَ",
      "تَفَعَّلَ",
      "أَفْعَلَ",
      "فَاعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-07",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "سَابَقَ",
    "target": "سَابَقَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَعَّلَ",
      "أَفْعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-08",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "كَافَحَ",
    "target": "كَافَحَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَعَّلَ",
      "فَاعَلَ",
      "اِنْفَعَلَ",
      "أَفْعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-09",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "شَاوَرَ",
    "target": "شَاوَرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَاعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form3-10",
    "lessonId": "sharaf-form3",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "خَاطَبَ",
    "target": "خَاطَبَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَاعَلَ",
      "اِنْفَعَلَ",
      "تَفَعَّلَ",
      "فَاعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: فَاعَلَ. Bentuk III menambahkan alif setelah huruf pertama akar (فَاعَلَ)."
  },
  {
    "id": "sharaf-form4-01",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَكْرَمَ",
    "target": "أَكْرَمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَاعَلَ",
      "اِفْتَعَلَ",
      "اِنْفَعَلَ",
      "أَفْعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-02",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَسْلَمَ",
    "target": "أَسْلَمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "أَفْعَلَ",
      "تَفَعَّلَ",
      "تَفَاعَلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-03",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَخْرَجَ",
    "target": "أَخْرَجَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِفْتَعَلَ",
      "اِسْتَفْعَلَ",
      "فَاعَلَ",
      "أَفْعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-04",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَدْخَلَ",
    "target": "أَدْخَلَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِنْفَعَلَ",
      "اِفْتَعَلَ",
      "تَفَاعَلَ",
      "أَفْعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-05",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَحْسَنَ",
    "target": "أَحْسَنَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَعَّلَ",
      "اِنْفَعَلَ",
      "اِفْتَعَلَ",
      "أَفْعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-06",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَرْسَلَ",
    "target": "أَرْسَلَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "أَفْعَلَ",
      "اِفْتَعَلَ",
      "تَفَعَّلَ",
      "تَفَاعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-07",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَجْلَسَ",
    "target": "أَجْلَسَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِفْتَعَلَ",
      "أَفْعَلَ",
      "فَعَّلَ",
      "تَفَاعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-08",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَسْعَدَ",
    "target": "أَسْعَدَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَعَّلَ",
      "فَاعَلَ",
      "أَفْعَلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-09",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَظْهَرَ",
    "target": "أَظْهَرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ",
      "أَفْعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form4-10",
    "lessonId": "sharaf-form4",
    "world": "sharaf",
    "difficulty": "sedang",
    "prompt": "أَنْجَحَ",
    "target": "أَنْجَحَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَعَّلَ",
      "أَفْعَلَ",
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: أَفْعَلَ. Bentuk IV menambahkan hamzah qath‘ di awal kata (أَفْعَلَ)."
  },
  {
    "id": "sharaf-form5-01",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَعَلَّمَ",
    "target": "تَعَلَّمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "أَفْعَلَ",
      "اِنْفَعَلَ",
      "فَعَّلَ",
      "تَفَعَّلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-02",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَذَكَّرَ",
    "target": "تَذَكَّرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِنْفَعَلَ",
      "فَعَّلَ",
      "تَفَعَّلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-03",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَحَسَّنَ",
    "target": "تَحَسَّنَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَعَّلَ",
      "اِفْتَعَلَ",
      "فَاعَلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-04",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَقَدَّمَ",
    "target": "تَقَدَّمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "اِنْفَعَلَ",
      "فَعَّلَ",
      "تَفَعَّلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-05",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَطَوَّرَ",
    "target": "تَطَوَّرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "تَفَاعَلَ",
      "أَفْعَلَ",
      "تَفَعَّلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-06",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَأَخَّرَ",
    "target": "تَأَخَّرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "أَفْعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَعَّلَ",
      "اِفْتَعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-07",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَجَمَّعَ",
    "target": "تَجَمَّعَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَعَّلَ",
      "تَفَاعَلَ",
      "اِنْفَعَلَ",
      "فَاعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-08",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَحَدَّثَ",
    "target": "تَحَدَّثَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِفْتَعَلَ",
      "تَفَاعَلَ",
      "تَفَعَّلَ",
      "فَعَّلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-09",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَرَتَّبَ",
    "target": "تَرَتَّبَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَعَّلَ",
      "فَاعَلَ",
      "اِسْتَفْعَلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form5-10",
    "lessonId": "sharaf-form5",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَخَرَّجَ",
    "target": "تَخَرَّجَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِفْتَعَلَ",
      "فَعَّلَ",
      "تَفَعَّلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: تَفَعَّلَ. Bentuk V memiliki tambahan ta di awal serta tasydid pada huruf kedua akar (تَفَعَّلَ)."
  },
  {
    "id": "sharaf-form6-01",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَعَاوَنَ",
    "target": "تَعَاوَنَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَاعَلَ",
      "تَفَعَّلَ",
      "أَفْعَلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-02",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَنَاقَشَ",
    "target": "تَنَاقَشَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "اِفْتَعَلَ",
      "تَفَاعَلَ",
      "أَفْعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-03",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَبَادَلَ",
    "target": "تَبَادَلَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَاعَلَ",
      "اِنْفَعَلَ",
      "أَفْعَلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-04",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَشَارَكَ",
    "target": "تَشَارَكَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِفْتَعَلَ",
      "اِنْفَعَلَ",
      "تَفَعَّلَ",
      "تَفَاعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-05",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَسَابَقَ",
    "target": "تَسَابَقَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَاعَلَ",
      "اِنْفَعَلَ",
      "اِفْتَعَلَ",
      "فَعَّلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-06",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَقَابَلَ",
    "target": "تَقَابَلَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِنْفَعَلَ",
      "تَفَاعَلَ",
      "تَفَعَّلَ",
      "فَعَّلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-07",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَخَاطَبَ",
    "target": "تَخَاطَبَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَاعَلَ",
      "اِسْتَفْعَلَ",
      "اِفْتَعَلَ",
      "فَعَّلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-08",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَشَاوَرَ",
    "target": "تَشَاوَرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَاعَلَ",
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَاعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-09",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَقَاتَلَ",
    "target": "تَقَاتَلَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ",
      "أَفْعَلَ",
      "تَفَاعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form6-10",
    "lessonId": "sharaf-form6",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "تَنَافَسَ",
    "target": "تَنَافَسَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "تَفَاعَلَ",
      "اِسْتَفْعَلَ",
      "اِفْتَعَلَ",
      "تَفَعَّلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: تَفَاعَلَ. Bentuk VI memiliki tambahan ta di awal dan alif sesudah huruf pertama akar (تَفَاعَلَ)."
  },
  {
    "id": "sharaf-form78-01",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِنْكَسَرَ",
    "target": "اِنْكَسَرَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "تَفَعَّلَ",
      "اِنْفَعَلَ",
      "اِفْتَعَلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: اِنْفَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-02",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِنْفَتَحَ",
    "target": "اِنْفَتَحَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "اِسْتَفْعَلَ",
      "اِفْتَعَلَ",
      "اِنْفَعَلَ",
      "تَفَعَّلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: اِنْفَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-03",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِنْقَطَعَ",
    "target": "اِنْقَطَعَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "اِفْتَعَلَ",
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَعَّلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: اِنْفَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-04",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِنْصَرَفَ",
    "target": "اِنْصَرَفَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "اِفْتَعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَعَّلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اِنْفَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-05",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِنْقَلَبَ",
    "target": "اِنْقَلَبَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "اِسْتَفْعَلَ",
      "تَفَعَّلَ",
      "اِنْفَعَلَ",
      "اِفْتَعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: اِنْفَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-06",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِجْتَمَعَ",
    "target": "اِجْتَمَعَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "اِفْتَعَلَ",
      "تَفَعَّلَ",
      "اِسْتَفْعَلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِفْتَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-07",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِقْتَرَبَ",
    "target": "اِقْتَرَبَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "تَفَعَّلَ",
      "اِسْتَفْعَلَ",
      "اِنْفَعَلَ",
      "اِفْتَعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اِفْتَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-08",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِخْتَلَفَ",
    "target": "اِخْتَلَفَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "تَفَعَّلَ",
      "اِسْتَفْعَلَ",
      "اِفْتَعَلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: اِفْتَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-09",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِحْتَمَلَ",
    "target": "اِحْتَمَلَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "تَفَعَّلَ",
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ",
      "اِفْتَعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اِفْتَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form78-10",
    "lessonId": "sharaf-form78",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِكْتَسَبَ",
    "target": "اِكْتَسَبَ",
    "question": "Bedakan wazan bentuk VII dan VIII.",
    "choices": [
      "اِفْتَعَلَ",
      "اِسْتَفْعَلَ",
      "اِنْفَعَلَ",
      "تَفَعَّلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِفْتَعَلَ. Bentuk VII berpola اِنْفَعَلَ (tambahan alif-nun), sedangkan VIII berpola اِفْتَعَلَ (tambahan alif dan ta setelah fa’ fi‘il)."
  },
  {
    "id": "sharaf-form10-01",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَغْفَرَ",
    "target": "اِسْتَغْفَرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَعَّلَ",
      "أَفْعَلَ"
    ],
    "answer": 1,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-02",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَخْرَجَ",
    "target": "اِسْتَخْرَجَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "فَعَّلَ",
      "اِنْفَعَلَ",
      "تَفَعَّلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-03",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَعْمَلَ",
    "target": "اِسْتَعْمَلَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "تَفَعَّلَ",
      "تَفَاعَلَ",
      "فَاعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-04",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَقْبَلَ",
    "target": "اِسْتَقْبَلَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "أَفْعَلَ",
      "اِفْتَعَلَ",
      "تَفَاعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-05",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَفْهَمَ",
    "target": "اِسْتَفْهَمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "أَفْعَلَ",
      "فَاعَلَ",
      "تَفَعَّلَ",
      "اِسْتَفْعَلَ"
    ],
    "answer": 3,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-06",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَحْسَنَ",
    "target": "اِسْتَحْسَنَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِفْتَعَلَ",
      "اِنْفَعَلَ",
      "اِسْتَفْعَلَ",
      "تَفَاعَلَ"
    ],
    "answer": 2,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-07",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَنْتَجَ",
    "target": "اِسْتَنْتَجَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "فَاعَلَ",
      "تَفَاعَلَ",
      "اِنْفَعَلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-08",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَكْشَفَ",
    "target": "اِسْتَكْشَفَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "فَعَّلَ",
      "فَاعَلَ",
      "تَفَعَّلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-09",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَسْلَمَ",
    "target": "اِسْتَسْلَمَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "اِنْفَعَلَ",
      "اِفْتَعَلَ",
      "تَفَعَّلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-form10-10",
    "lessonId": "sharaf-form10",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "اِسْتَبْشَرَ",
    "target": "اِسْتَبْشَرَ",
    "question": "Pilih wazan fi‘il madhi yang sesuai.",
    "choices": [
      "اِسْتَفْعَلَ",
      "أَفْعَلَ",
      "فَعَّلَ",
      "تَفَعَّلَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: اِسْتَفْعَلَ. Bentuk X menambahkan alif, sin, dan ta sebelum akar kata (اِسْتَفْعَلَ)."
  },
  {
    "id": "sharaf-weak-01",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "وَعَدَ",
    "target": "وَعَدَ",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَوْعِدُ",
      "يُعِدُّ",
      "يَعُدُ",
      "يَعِدُ"
    ],
    "answer": 3,
    "explanation": "Jawaban: يَعِدُ. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-02",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "وَجَدَ",
    "target": "وَجَدَ",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَوْجِدُ",
      "يُجِدُّ",
      "يَجِدُ",
      "يَجُدُ"
    ],
    "answer": 2,
    "explanation": "Jawaban: يَجِدُ. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-03",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "وَصَلَ",
    "target": "وَصَلَ",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَوْصِلُ",
      "يَصِلُ",
      "يُصِلُ",
      "يَصُلُ"
    ],
    "answer": 1,
    "explanation": "Jawaban: يَصِلُ. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-04",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "قَالَ",
    "target": "قَالَ",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَقِيلُ",
      "يَقُولُ",
      "يُقَالُ",
      "يَقْوَلُ"
    ],
    "answer": 1,
    "explanation": "Jawaban: يَقُولُ. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-05",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "بَاعَ",
    "target": "بَاعَ",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَبُوعُ",
      "يُبَاعُ",
      "يَبْيَعُ",
      "يَبِيعُ"
    ],
    "answer": 3,
    "explanation": "Jawaban: يَبِيعُ. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-06",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "نَامَ",
    "target": "نَامَ",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَنُومُ",
      "يَنِيمُ",
      "يَنَامُ",
      "يُنَامُ"
    ],
    "answer": 2,
    "explanation": "Jawaban: يَنَامُ. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-07",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "دَعَا",
    "target": "دَعَا",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَدْعِي",
      "يَدْعَ",
      "يُدْعَى",
      "يَدْعُو"
    ],
    "answer": 3,
    "explanation": "Jawaban: يَدْعُو. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-08",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "رَمَى",
    "target": "رَمَى",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَرْمِي",
      "يُرْمَى",
      "يَرْمُو",
      "يَرْمَ"
    ],
    "answer": 0,
    "explanation": "Jawaban: يَرْمِي. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-09",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "سَعَى",
    "target": "سَعَى",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يَسْعِي",
      "يَسْعُو",
      "يُسْعَى",
      "يَسْعَى"
    ],
    "answer": 3,
    "explanation": "Jawaban: يَسْعَى. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  },
  {
    "id": "sharaf-weak-10",
    "lessonId": "sharaf-weak",
    "world": "sharaf",
    "difficulty": "sulit",
    "prompt": "مَشَى",
    "target": "مَشَى",
    "question": "Pilih mudhari‘ aktif (هُوَ) yang sesuai.",
    "choices": [
      "يُمْشَى",
      "يَمْشَ",
      "يَمْشِي",
      "يَمْشُو"
    ],
    "answer": 2,
    "explanation": "Jawaban: يَمْشِي. Fi‘il mu‘tal memiliki huruf ‘illat pada akar. Bentuk mudhari‘ dapat mengalami penghilangan atau perubahan huruf ‘illat sesuai bab dan jenisnya (mitsal, ajwaf, naqish)."
  }
];
export function lessonsFor(world:GrammarWorld,difficulty:GrammarDifficulty){return grammarLessons.filter(l=>l.world===world&&l.difficulty===difficulty);}
export function grammarFor(world:GrammarWorld,difficulty:GrammarDifficulty,lessonId:string='all'){return grammarItems.filter(q=>q.world===world&&q.difficulty===difficulty&&(lessonId==='all'||q.lessonId===lessonId));}
export function grammarReward(difficulty:GrammarDifficulty,correct:boolean,alreadyMastered:boolean){return correct&&!alreadyMastered?({mudah:10,sedang:15,sulit:20}[difficulty]):0;}
