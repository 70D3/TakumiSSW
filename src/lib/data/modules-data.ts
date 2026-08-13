import { CourseModule, Flashcard } from '../types';

export interface ModuleDetail extends CourseModule {
  contentSections: {
    sectionTitle: string;
    paragraphs: {
      text: string;
      interactiveKanji?: {
        kanji: string;
        furigana: string;
        meaning: string;
        sampleJP: string;
        sampleID: string;
      }[];
    }[];
  }[];
  keyVocabularies: Flashcard[];
}

export const INITIAL_MODULES: ModuleDetail[] = [
  {
    id: 'mod-k3',
    title: 'Keselamatan & Kesehatan Kerja (安全衛生 & 5S)',
    category: 'K3',
    description: 'Prinsip dasar keselamatan kerja pabrik Jepang, penggunaan APD (Alat Pelindung Diri), bahaya listrik, dan budaya 5S (Seiri, Seiton, Seiso, Seiketsu, Shitsuke).',
    level: 'Sangat Penting (Wajib TG2)',
    order_index: 1,
    icon: 'ShieldCheck',
    created_at: new Date().toISOString(),
    contentSections: [
      {
        sectionTitle: '1. Penggunaan Alat Pelindung Diri (保護具 - Hokogu)',
        paragraphs: [
          {
            text: 'Dalam lingkungan pabrik manufaktur di Jepang, aspek keselamatan kerja adalah prioritas nomor satu. Setiap pekerja wajib mengenakan 保護具 (APD) yang sesuai sebelum memasuki area produksi.',
            interactiveKanji: [
              {
                kanji: '保護具',
                furigana: 'ほごぐ (Hokogu)',
                meaning: 'Alat Pelindung Diri (APD)',
                sampleJP: '作業前に必ず保護具を着用してください。',
                sampleID: 'Harap selalu gunakan APD sebelum memulai pekerjaan.'
              },
              {
                kanji: '安全靴',
                furigana: 'あんぜんぐつ (Anzengutsu)',
                meaning: 'Sepatu Keselamatan (Safety Shoes)',
                sampleJP: '重い材料を落としても安全靴が足を守ります。',
                sampleID: 'Sepatu safety melindungi kaki bahkan jika material berat terjatuh.'
              }
            ]
          },
          {
            text: 'Saat melakukan pekerjaan yang menghasilkan benda terbang seperti tatal geram mesin bubut atau percikan las, wajib menggunakan 保護メガネ (Kacamata Pelindung) dan 安全帽 (Helm Safety).',
            interactiveKanji: [
              {
                kanji: '保護メガネ',
                furigana: 'ほごめがね (Hogo Megane)',
                meaning: 'Kacamata Pelindung / Safety Glasses',
                sampleJP: '切削作業中は保護メガネを外さないでください。',
                sampleID: 'Jangan melepas kacamata pelindung selama pemotongan metal.'
              },
              {
                kanji: '安全帽',
                furigana: 'あんぜんぼう (Anzenbou)',
                meaning: 'Helm Keselamatan / Safety Helmet',
                sampleJP: '頭部を保護するために安全帽のあご紐をしっかり締めます。',
                sampleID: 'Kencangkan tali dagu helm safety untuk melindungi kepala.'
              }
            ]
          }
        ]
      },
      {
        sectionTitle: '2. Penerapan Budaya 5S di Area Kerja (作業現場)',
        paragraphs: [
          {
            text: 'Budaya 5S terdiri dari 整理 (Seiri - Pemilahan), 整頓 (Seiton - Penataan), 清掃 (Seiso - Pembersihan), 清潔 (Seiketsu - Pemantapan), dan 習慣 (Shitsuke - Pembiasaan/Kedisiplinan).',
            interactiveKanji: [
              {
                kanji: '整理',
                furigana: 'せいり (Seiri)',
                meaning: 'Pemilahan (Memisahkan barang perlu dan tidak perlu)',
                sampleJP: '不要なものを処分して整理を行います。',
                sampleID: 'Lakukan pemilahan dengan membuang barang yang tidak diperlukan.'
              },
              {
                kanji: '整頓',
                furigana: 'せいとん (Seiton)',
                meaning: 'Penataan (Menaruh barang pada tempatnya dengan label)',
                sampleJP: '工具は使ったら元の場所に整頓します。',
                sampleID: 'Rapikan alat ke tempat semula setelah digunakan.'
              }
            ]
          }
        ]
      }
    ],
    keyVocabularies: [
      {
        id: 'fc-1',
        module_id: 'mod-k3',
        kanji: '保護具',
        furigana: 'ほごぐ',
        indonesian_meaning: 'Alat Pelindung Diri (APD)',
        sample_sentence_jp: '作業前に必ず保護具を着用してください。',
        sample_sentence_id: 'Gunakan APD sebelum bekerja.'
      },
      {
        id: 'fc-2',
        module_id: 'mod-k3',
        kanji: '安全靴',
        furigana: 'あんぜんぐつ',
        indonesian_meaning: 'Sepatu Safety',
        sample_sentence_jp: '安全靴を履いて工場に入ります。',
        sample_sentence_id: 'Masuk pabrik memakai sepatu safety.'
      },
      {
        id: 'fc-3',
        module_id: 'mod-k3',
        kanji: '整理整頓',
        furigana: 'せいりせいとん',
        indonesian_meaning: 'Pemilahan dan Penataan Barang',
        sample_sentence_jp: '作業場所の整理整頓を徹底しましょう。',
        sample_sentence_id: 'Mari terapkan pemilahan dan penataan area kerja.'
      }
    ]
  },
  {
    id: 'mod-machining',
    title: 'Sub-Sektor Permesinan & Perkakas (機械加工)',
    category: 'MACHINING',
    description: 'Pengoperasian Mesin Bubut (旋盤 - Senban), Mesin Frais (フライス盤), penggunaan alat ukur presisi Jangka Sorong (ノギス), dan Micrometer.',
    level: 'Tingkat Mahir (TG2)',
    order_index: 2,
    icon: 'Wrench',
    created_at: new Date().toISOString(),
    contentSections: [
      {
        sectionTitle: '1. Pengoperasian Mesin Bubut (旋盤 - Senban)',
        paragraphs: [
          {
            text: 'Mesin bubut (旋盤) digunakan untuk memotong benda kerja silinder dengan cara memutar benda kerja dan menyayatnya menggunakan pahat (バイト). Pemotongan menghasilkan 切り屑 (geram/tatal logam).',
            interactiveKanji: [
              {
                kanji: '旋盤',
                furigana: 'せんばん (Senban)',
                meaning: 'Mesin Bubut (Lathe Machine)',
                sampleJP: '旋盤を使ってシャフトの外径を削ります。',
                sampleID: 'Mengikis diameter luar shaft menggunakan mesin bubut.'
              },
              {
                kanji: '切削',
                furigana: 'せっさく (Sessaku)',
                meaning: 'Pemesinan / Menyayat Logam (Cutting)',
                sampleJP: '切削油をかけながら加工を行います。',
                sampleID: 'Lakukan pemotongan sambil menyiramkan oli pemotong.'
              }
            ]
          }
        ]
      },
      {
        sectionTitle: '2. Membaca Alat Ukur Presisi (測定工具)',
        paragraphs: [
          {
            text: 'Alat ukur utama yang wajib dikuasai adalah ノギス (Jangka Sorong) dan マイクロメータ (Micrometer) untuk mengukur 外径 (Diameter Luar) dan 内径 (Diameter Dalam).',
            interactiveKanji: [
              {
                kanji: '外径',
                furigana: 'がいけい (Gaikei)',
                meaning: 'Diameter Luar (Outer Diameter)',
                sampleJP: '外径マイクロメータで正確に寸法を測ります。',
                sampleID: 'Ukur dimensi dengan tepat menggunakan micrometer luar.'
              },
              {
                kanji: '寸法',
                furigana: 'すんぽう (Sunpou)',
                meaning: 'Dimensi / Ukuran (Dimension)',
                sampleJP: '図面どおりの寸法に仕上げてください。',
                sampleID: 'Selesaikan pekerjaan sesuai dimensi pada gambar teknik.'
              }
            ]
          }
        ]
      }
    ],
    keyVocabularies: [
      {
        id: 'fc-4',
        module_id: 'mod-machining',
        kanji: '旋盤',
        furigana: 'せんばん',
        indonesian_meaning: 'Mesin Bubut',
        sample_sentence_jp: '旋盤で金属を削ります。',
        sample_sentence_id: 'Mengikis logam dengan mesin bubut.'
      },
      {
        id: 'fc-5',
        module_id: 'mod-machining',
        kanji: '寸法',
        furigana: 'すんぽう',
        indonesian_meaning: 'Ukuran / Dimensi',
        sample_sentence_jp: '寸法を確認してください。',
        sample_sentence_id: 'Harap periksa dimensinya.'
      }
    ]
  },
  {
    id: 'mod-welding',
    title: 'Sub-Sektor Pengelasan Metal (溶接加工)',
    category: 'WELDING',
    description: 'Teknik Pengelasan Busur (アーク溶接), Pengelasan TIG/MIG, inspeksi cacat las (Undercut, Porosity), dan keselamatan sinar radiasi las.',
    level: 'Tingkat Mahir (TG2)',
    order_index: 3,
    icon: 'Flame',
    created_at: new Date().toISOString(),
    contentSections: [
      {
        sectionTitle: '1. Dasar-Dasar Pengelasan Busur (アーク溶接)',
        paragraphs: [
          {
            text: 'Pengelasan (溶接) adalah proses menyambung dua bagian logam menggunakan panas tinggi. Selama proses pengelasan, terbentuk ビード (Manik Las) yang harus diperiksa kerapihannya.',
            interactiveKanji: [
              {
                kanji: '溶接',
                furigana: 'ようせつ (Yousetsu)',
                meaning: 'Pengelasan / Welding',
                sampleJP: 'アーク溶接には遮光面が必要です。',
                sampleID: 'Pengelasan arc membutuhkan topeng pelindung cahaya.'
              },
              {
                kanji: '欠陥',
                furigana: 'けっかん (Kekkan)',
                meaning: 'Cacat / Kerusakan (Defect)',
                sampleJP: '溶接部に欠陥がないか目視検査します。',
                sampleID: 'Periksa secara visual apakah ada cacat pada bagian pengelasan.'
              }
            ]
          }
        ]
      }
    ],
    keyVocabularies: [
      {
        id: 'fc-6',
        module_id: 'mod-welding',
        kanji: '溶接',
        furigana: 'ようせつ',
        indonesian_meaning: 'Pengelasan',
        sample_sentence_jp: '溶接作業を始めます。',
        sample_sentence_id: 'Memulai pekerjaan pengelasan.'
      }
    ]
  }
];
