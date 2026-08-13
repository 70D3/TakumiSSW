import { CBTExam, Question } from '../types';

export const INITIAL_CBT_EXAM: CBTExam = {
  id: 'cbt-tg2-01',
  title: 'Simulasi Ujian CBT Realistis Tokutei Ginou 2 Manufaktur (特定技能2号)',
  duration_minutes: 60,
  pass_grade_percentage: 65,
  description: 'Ujian simulasi lengkap standar Prometric Jepang. Mencakup K3, Permesinan, Pengelasan, dan Membaca Gambar Teknik pabrik.',
  created_at: new Date().toISOString()
};

export const INITIAL_CBT_QUESTIONS: Question[] = [
  {
    id: 'q-1',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'K3',
    question_text: '作業現場でグラインダー（研削盤）を使用する際、保護具として絶対に着用しなければならないものはどれですか。',
    options: [
      { id: 'A', text: '保護メガネと防塵マスク (Kacamata Pelindung & Masker Debu)' },
      { id: 'B', text: '軍手のみ (Hanya Sarung Tangan Kain)' },
      { id: 'C', text: 'サンダルと帽子 (Sandal dan Topi)' },
      { id: 'D', text: '耳栓のみ (Hanya Sumbat Telinga)' }
    ],
    correct_option_id: 'A',
    explanation: 'Saat menggunakan mesin gerinda (研削盤), serpihan batu gerinda dan tatal logam berisiko mencederai mata dan terhirup pernapasan. Oleh karena itu, wajib menggunakan Kacamata Pelindung (保護メガネ) dan Masker Debu (防塵マスク). Dipertegas: Dilarang memakai sarung tangan kain (軍手) saat menangani benda berputar!',
    explanation_kanji: [
      { kanji: '研削盤', furigana: 'けんさくばん', meaning: 'Mesin Gerinda' },
      { kanji: '防塵マスク', furigana: 'ぼうじんますく', meaning: 'Masker Anti-Debu' }
    ]
  },
  {
    id: 'q-2',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'MACHINING',
    question_text: '旋盤加工において、工作物の外径寸法を0.01mm単位で精密に測定するのに最も cs適した測定工具はどれですか。',
    options: [
      { id: 'A', text: '外径マイクロメータ (Outer Micrometer)' },
      { id: 'B', text: '直尺 (Mistar Baja)' },
      { id: 'C', text: 'コンパス (Jangka)' },
      { id: 'D', text: '巻尺 (Meteran Pita)' }
    ],
    correct_option_id: 'A',
    explanation: 'Untuk mengukur diameter luar (外径) dengan ketelitian hingga 0.01mm pada pemesinan bubut (旋盤), alat ukur presisi yang paling tepat adalah Outer Micrometer (外径マイクロメータ). Jangka sorong biasa (ノギス) umumnya hanya berketelitian 0.05mm atau 0.02mm.',
    explanation_kanji: [
      { kanji: '旋盤加工', furigana: 'せんばんかこう', meaning: 'Pemesinan Bubut' },
      { kanji: '外径', furigana: 'がいけい', meaning: 'Diameter Luar' }
    ]
  },
  {
    id: 'q-3',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'WELDING',
    question_text: 'アーク溶接作業中に発生する溶接欠陥で、溶接金属のふちが母金属に十分になじまずに溝状に凹んだ状態を何と呼びますか。',
    options: [
      { id: 'A', text: 'アンダーカット (Undercut)' },
      { id: 'B', text: 'ブローホール (Blowhole / Porosity)' },
      { id: 'C', text: 'スラグ巻き込み (Slag Inclusion)' },
      { id: 'D', text: 'ひび割れ (Crack / Retak)' }
    ],
    correct_option_id: 'A',
    explanation: 'Undercut (アンダーカット) adalah cacat pengelasan di mana arus las terlalu tinggi atau sudut nosel las tidak tepat, menyebabkan logam induk terkikis membentuk alur lekukan pada tepi manik las.',
    explanation_kanji: [
      { kanji: '溶接欠陥', furigana: 'ようせつけっかん', meaning: 'Cacat Pengelasan' },
      { kanji: '母材', furigana: 'ぼざい', meaning: 'Logam Induk / Base Metal' }
    ]
  },
  {
    id: 'q-4',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'DRAWING',
    question_text: '日本の機械図面で最も一般的に使用される投影法（3D物体を2D平面に描く方法）はどれですか。',
    options: [
      { id: 'A', text: '第三角法 (Proyeksi Sudut Ketiga / Third Angle Projection)' },
      { id: 'B', text: '第一角法 (Proyeksi Sudut Pertama)' },
      { id: 'C', text: '斜投影法 (Proyeksi Oblique)' },
      { id: 'D', text: '透視投影法 (Proyeksi Perspektif)' }
    ],
    correct_option_id: 'A',
    explanation: 'Standar gambar teknik manufaktur di Jepang (JIS - Japan Industrial Standards) secara umum mewajibkan penggunaan Proyeksi Sudut Ketiga (第三角法). Tampak atas ditempatkan di atas, dan tampak samping kanan ditempatkan di samping kanan.',
    explanation_kanji: [
      { kanji: '投影法', furigana: 'とうえいほう', meaning: 'Metode Proyeksi' },
      { kanji: '第三角法', furigana: 'だいさんかくほう', meaning: 'Proyeksi Sudut Ketiga' }
    ]
  },
  {
    id: 'q-5',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'K3',
    question_text: '工場内の安全標識で「感電注意」と書かれている看板の意味として正しいものはどれですか。',
    options: [
      { id: 'A', text: '電気によるショック（感電）の危険があるため触らないこと。 (Peringatan Bahaya Sengatan Listrik)' },
      { id: 'B', text: '高温のため火傷の危険があること。 (Bahaya Panas)' },
      { id: 'C', text: '頭上から物が落ちてくる危険があること。 (Bahaya Benda Jatuh)' },
      { id: 'D', text: '足元が滑りやすいこと。 (Bahaya Licin)' }
    ],
    correct_option_id: 'A',
    explanation: '「感電注意」(Kanden Chuui) berarti Peringatan Bahaya Sengatan Listrik. Kanden (感電) artinya tersengat arus listrik.',
    explanation_kanji: [
      { kanji: '感電注意', furigana: 'かんでんちゅうい', meaning: 'Peringatan Sengatan Listrik' }
    ]
  }
];
