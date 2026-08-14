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
    question_text: '作業[さぎょう]現場[げんば]でグラインダー（研削盤[けんさくばん]）を使用[しよう]する際[さい]、保護具[ほごぐ]として絶対[ぜったい]に着用[ちゃくよう]しなければならないものはどれですか。',
    options: [
      { id: 'A', text: '保護[ほご]メガネと防塵[ぼうじん]マスク (Kacamata Pelindung & Masker Debu)' },
      { id: 'B', text: '軍手[ぐんて]のみ (Hanya Sarung Tangan Kain)' },
      { id: 'C', text: 'サンダルと帽子[ぼうし] (Sandal dan Topi)' },
      { id: 'D', text: '耳栓[みみせん]のみ (Hanya Sumbat Telinga)' }
    ],
    correct_option_id: 'A',
    explanation: 'Saat menggunakan mesin gerinda (研削盤[けんさくばん]), serpihan batu gerinda dan tatal logam berisiko mencederai mata dan terhirup pernapasan. Oleh karena itu, wajib menggunakan Kacamata Pelindung (保護[ほご]メガネ) dan Masker Debu (防塵[ぼうじん]マスク). Dipertegas: Dilarang memakai sarung tangan kain (軍手[ぐんて]) saat menangani benda berputar!',
    explanation_kanji: [
      { kanji: '研削盤', furigana: 'けんさくばん', meaning: 'Mesin Gerinda' },
      { kanji: '防塵マスク', furigana: 'ぼうじんますく', meaning: 'Masker Anti-Debu' }
    ]
  },
  {
    id: 'q-2',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'MACHINING',
    question_text: '旋盤[せんばん]加工[かこう]において、工作物[こうさくぶつ]の外径[がいけい]寸法[すんぽう]を0.01mm単位[たんい]で精密[せいみつ]に測定[そくてい]するのに最も適[てき]した測定[そくてい]工具[こうぐ]はどれですか。',
    options: [
      { id: 'A', text: '外径[がいけい]マイクロメータ (Outer Micrometer)' },
      { id: 'B', text: '直尺[ちょくしゃく] (Mistar Baja)' },
      { id: 'C', text: 'コンパス (Jangka)' },
      { id: 'D', text: '巻尺[まきじゃく] (Meteran Pita)' }
    ],
    correct_option_id: 'A',
    explanation: 'Untuk mengukur diameter luar (外径[がいけい]) dengan ketelitian hingga 0.01mm pada pemesinan bubut (旋盤[せんばん]), alat ukur presisi yang paling tepat adalah Outer Micrometer (外径[がいけい]マイクロメータ). Jangka sorong biasa (ノギス) umumnya hanya berketelitian 0.05mm atau 0.02mm.',
    explanation_kanji: [
      { kanji: '旋盤加工', furigana: 'せんばんかこう', meaning: 'Pemesinan Bubut' },
      { kanji: '外径', furigana: 'がいけい', meaning: 'Diameter Luar' }
    ]
  },
  {
    id: 'q-3',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'WELDING',
    question_text: 'アーク溶接[ようせつ]作業[さぎょう]中[ちゅう]に発生[はっせい]する溶接[ようせつ]欠陥[けっかん]で、溶接[ようせつ]金属[きんぞく]のふちが母金属[ぼきんぞく]に十分[じゅうぶん]になじまずに溝状[みぞじょう]に凹[へこ]んだ状態[じょうたい]を何[なに]と呼[よ]びますか。',
    options: [
      { id: 'A', text: 'アンダーカット (Undercut)' },
      { id: 'B', text: 'ブローホール (Blowhole / Porosity)' },
      { id: 'C', text: 'スラグ巻き込み (Slag Inclusion)' },
      { id: 'D', text: 'ひび割[わ]れ (Crack / Retak)' }
    ],
    correct_option_id: 'A',
    explanation: 'Undercut (アンダーカット) adalah cacat pengelasan di mana arus las terlalu tinggi atau sudut nosel las tidak tepat, menyebabkan logam induk (母材[ぼざい]) terkikis membentuk alur lekukan pada tepi manik las.',
    explanation_kanji: [
      { kanji: '溶接欠陥', furigana: 'ようせつけっかん', meaning: 'Cacat Pengelasan' },
      { kanji: '母材', furigana: 'ぼざい', meaning: 'Logam Induk / Base Metal' }
    ]
  },
  {
    id: 'q-4',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'DRAWING',
    question_text: '日本[にほん]の機械[きかい]図面[ずめん]で最も一般[いっぱん]的[てき]に使用[しよう]される投影[とうえい]法[ほう]（3D物体[ぶったい]を2D平面[へいめん]に描[えが]く方法[ほうほう]）はどれですか。',
    options: [
      { id: 'A', text: '第三[だいさん]角[かく]法[ほう] (Proyeksi Sudut Ketiga / Third Angle Projection)' },
      { id: 'B', text: '第一[だいいち]角[かく]法[ほう] (Proyeksi Sudut Pertama)' },
      { id: 'C', text: '斜[しゃ]投影[とうえい]法[ほう] (Proyeksi Oblique)' },
      { id: 'D', text: '透視[とうし]投影[とうえい]法[ほう] (Proyeksi Perspektif)' }
    ],
    correct_option_id: 'A',
    explanation: 'Standar gambar teknik manufaktur di Jepang (JIS - Japan Industrial Standards) secara umum mewajibkan penggunaan Proyeksi Sudut Ketiga (第三[だいさん]角[かく]法[ほう]). Tampak atas ditempatkan di atas, dan tampak samping kanan ditempatkan di samping kanan.',
    explanation_kanji: [
      { kanji: '投影法', furigana: 'とうえいほう', meaning: 'Metode Proyeksi' },
      { kanji: '第三角法', furigana: 'だいさんかくほう', meaning: 'Proyeksi Sudut Ketiga' }
    ]
  },
  {
    id: 'q-5',
    cbt_exam_id: 'cbt-tg2-01',
    module_category: 'K3',
    question_text: '工場[こうじょう]内[ない]の安全[あんぜん]標識[ひょうしき]で「感電[かんでん]注意[ちゅうい]」と書[か]かれている看板[かんばん]の意味[いみ]として正[ただ]しいものはどれですか。',
    options: [
      { id: 'A', text: '電気[でんき]によるショック（感電[かんでん]）の危険[きけん]があるため触[ふ]れないこと。 (Peringatan Bahaya Sengatan Listrik)' },
      { id: 'B', text: '高温[こうおん]のため火傷[やけど]の危険[きけん]があること。 (Bahaya Panas)' },
      { id: 'C', text: '頭上[ずじょう]から物[もの]が落[お]ちてくる危険[きけん]があること。 (Bahaya Benda Jatuh)' },
      { id: 'D', text: '足元[あしもと]が滑[すべ]りやすいこと。 (Bahaya Licin)' }
    ],
    correct_option_id: 'A',
    explanation: '「感電[かんでん]注意[ちゅうい]」(Kanden Chuui) berarti Peringatan Bahaya Sengatan Listrik. Kanden (感電[かんでん]) artinya tersengat arus listrik.',
    explanation_kanji: [
      { kanji: '感電注意', furigana: 'かんでんちゅうい', meaning: 'Peringatan Sengatan Listrik' }
    ]
  }
];
