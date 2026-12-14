
export const profile = {
  handle: 'jimmyreturnz',
  nickname: 'Jimmy',
  fullName: 'Apiwat Kongsawat',
  role: 'Data Scientist & Developer',
  aspiration: 'on my way to AI Engineer',
  bio: [
    'I turn raw data into tools that real teams use every day, most recently as a data science intern at BMW Group.',
  ],
  study: 'Mahidol University, graduating Oct 2027',
  resume: '/Apiwat_Kongsawat_Resume.pdf',
  location: 'Bangkok, Thailand' as string | null,
  languages: 'TH / EN / JP (ちょっと)',
  openTo: 'Data Scientist / AI + Data Positions' as string | null,
  email: 'apiwatkon.rtz@gmail.com',
  links: {
    github: 'https://github.com/jimmyreturnz',
    linkedin: 'https://www.linkedin.com/in/apiwat-kongsawat-a57805227' as string | null,
    instagram: 'https://www.instagram.com/jimmyreturnz/' as string | null,
    discord: 'https://discord.com/users/240829609879273472' as string | null,
    facebook: 'https://www.facebook.com/jimmyreturnz' as string | null,
    soundcloud: null as string | null,
  },
};

export const github = {
  url: 'https://github.com/jimmyreturnz',
  publicRepos: 8,
  followers: 6,
  commitsThisYear: null as number | null,
};


export type Project = {
  title: string;
  context: string;
  year: string;
  pinned?: boolean;
  tags: ('data' | 'ml' | 'dev' | 'work' | 'open source')[];
  summary: string;
  outcome: { value: string | null; text: string | null };
  stack: string | null;
  role: string | null;
  link: { label: string; href: string } | null;
  note?: string;
  cover: 'sky' | 'mint' | 'pink' | 'lav' | 'butter';
  icon: string;
  logo?: string;
};

export const projects: Project[] = [
  { title: 'Shipment Tracking', context: 'BMW Group', year: '2026', pinned: true, tags: ['data', 'work'], cover: 'sky', icon: 'vh-ship',
    summary: 'Predicts when inbound shipments will arrive, so logistics can act on late parts before they stop the line. Runs daily and emails a report.',
    outcome: { value: '−35%', text: 'chance of a line stop from late parts, and 15% lower airfreight cost' },
    stack: 'Python, pandas, web scraping, Power Automate', role: 'Data Scientist intern, BMW Group', link: null, note: 'code private' },
  { title: 'Production-scale OCR', context: 'BMW Group', year: '2026', pinned: true, tags: ['data', 'work'], cover: 'mint', icon: 'vh-camera',
    summary: 'Checks that hand-stamped transmission indices are complete, using a fine-tuned OCR model wired into the line’s PLCs.',
    outcome: { value: '≥ ฿500k', text: 'saved compared with buying a dedicated vision system' },
    stack: 'Python, PaddleOCR (PP-OCRv6), OPC UA / PLC', role: 'Data Scientist intern, BMW Group', link: null, note: 'code private' },
  { title: 'Production Alerts', context: 'BMW Group', year: '2026', tags: ['data', 'work'], cover: 'butter', icon: 'vh-eq',
    summary: 'Automated alerts for machine downtime, NOK processes and expiring quality alerts, so nobody has to check by hand.',
    outcome: { value: '~4 h', text: 'of manual work saved every week' },
    stack: 'Power Automate', role: 'Data Scientist intern, BMW Group', link: null, note: 'internal' },
  { title: 'Smartphone Addiction Prediction', context: 'Solo project', year: '2026', pinned: true, tags: ['data', 'ml'], cover: 'lav', icon: 'vh-target',
    summary: 'Predicts smartphone addiction from the usage habits of 7,500 users with a kNN, Naive Bayes and CART majority-vote ensemble.',
    outcome: { value: '93%', text: 'accuracy from the majority-vote ensemble' },
    stack: 'R, caret, kNN, Naive Bayes, CART', role: 'Solo', link: { label: 'Kaggle notebook ↗', href: 'https://www.kaggle.com/code/jimmyreturnz/smartphone-addiction-analysis' } },
  { title: 'Breast Cancer Classification', context: 'Solo project', year: '2024', tags: ['data', 'ml'], cover: 'pink', icon: 'vh-heart-target',
    summary: 'Classifies 569 tumours as malignant or benign with a tuned logistic regression on 4 hand-picked features.',
    outcome: { value: '92%', text: 'accuracy using 4 of 30 features' },
    stack: 'Python, scikit-learn, pandas, seaborn', role: 'Solo', link: { label: 'GitHub ↗', href: 'https://github.com/jimmyreturnz/Exploratory-Data-Analysis-of-Breast-Cancer-Wisconsin' } },
  { title: 'KatsuDon Editor', context: 'Open source', year: '2026', tags: ['dev', 'open source'], cover: 'sky', icon: 'vh-chevrons', logo: '/projects/katsudon-logo.svg',
    summary: 'A desktop editor for osu!taiko that arranges notes into shapes and handles complex speed changes for gimmick mappers.',
    outcome: { value: '258', text: 'downloads and 12 stars on GitHub' },
    stack: 'Python, PySide6, PyInstaller', role: 'Solo',
    link: { label: 'GitHub ↗', href: 'https://github.com/jimmyreturnz/KatsuDonEditor' } },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Data & ML', items: ['Python', 'pandas', 'Machine learning (classical)', 'SQL', 'Statistics', 'Exploratory data analysis', 'OCR (fine-tuned PaddleOCR)', 'Web scraping'] },
  { group: 'Apps & tools', items: ['Packaging & releases (PyInstaller)', 'Automation (Python + SMTP)', 'Git / GitHub', 'HTML / CSS'] },
  { group: 'Learning', items: ['Deep learning (PyTorch)', 'LLM APIs & prompting', 'RAG (retrieval-augmented generation)', 'AI agents & tool use', 'LLM evaluation', 'Model deployment & MLOps'] },
];

export const MANIA_MAX_TIME_RANGE = 11485;
export const maniaScrollSpeed = { '4k': 29, '7k': 32 } as const;
export const maniaScrollTimeMs = (speed: number) => Math.round(MANIA_MAX_TIME_RANGE / speed);

export const camelliaUrl = 'https://cametek.jp/';

export const bgm = {
  file: '/audio/ZUN-Pure_Furies.m4a', lufs: -14.2,
  artist: 'ZUN', title: 'Pure Furies ~ Whereabouts of the Heart', game: 'Touhou 15: Legacy of Lunatic Kingdom',
  arranger: 'Nnwt', arrangementUrl: 'https://www.youtube.com/watch?v=dSnTgNsFi1I',
  note: 'piano arrangement, shared by the arranger with the MP3 download',
};

export type Chart = {
  id: string;
  mode: 'taiko' | 'mania';
  keyMode?: '4k' | '7k';
  artist: string; artistLatin: string; title: string; album: string | null;
  mapper: string; ownMap: boolean; permission: string | null;
  songUrl?: string;
  beatmapUrl: string; difficulty: string; stars: number; bpm: number; lengthSec: number;
  keys: string; scrollSpeed?: number;
  audio: string;
  lufs: number;
  osu: string;
};

export const charts: Record<'taiko' | 'mania4k' | 'mania7k', Chart> = {
  taiko: {
    id: 'circles-of-death', mode: 'taiko',
    artist: 'Camellia', artistLatin: 'Camellia', title: 'Circles of Death', album: null,
    mapper: 'jimmyreturnz', ownMap: true, permission: null,
    songUrl: 'https://cametek.bandcamp.com/track/circles-of-death',
    beatmapUrl: 'https://osu.ppy.sh/beatmapsets/2404655#taiko/5216517',
    difficulty: 'Planet of Death', stars: 9.57, bpm: 200, lengthSec: 204,
    keys: 'C V , .', audio: 'Camellia-Circles_of_Death', lufs: -4.1, osu: 'circles-of-death-taiko.osu',
  },
  mania4k: {
    id: 'quaoar', mode: 'mania', keyMode: '4k',
    artist: 'かめりあ', artistLatin: 'Camellia', title: 'Quaoar', album: null,
    mapper: 'jimmyreturnz', ownMap: true, permission: null,
    songUrl: 'https://www.youtube.com/watch?v=yjQmZBvi3WE',
    beatmapUrl: 'https://osu.ppy.sh/beatmapsets/1203155#mania/2857557',
    difficulty: '[4K] To the star', stars: 5.43, bpm: 174, lengthSec: 275,
    keys: 'C V , .', scrollSpeed: maniaScrollSpeed['4k'], audio: 'Camellia-Quaoar', lufs: -8.2, osu: 'quaoar-4k.osu',
  },
  mania7k: {
    id: 'under-construction', mode: 'mania', keyMode: '7k',
    artist: 'Camellia', artistLatin: 'Camellia', title: '// Under Construction //', album: 'Blackmagik Blazing',
    mapper: 'LostCool', ownMap: false, permission: 'used with permission',
    songUrl: 'https://cametek.bandcamp.com/track/under-construxion',
    beatmapUrl: 'https://osu.ppy.sh/beatmapsets/1122675#mania/2346118',
    difficulty: '[7K] incompleteness', stars: 11.41, bpm: 157.5, lengthSec: 280,
    keys: 'S D F Space J K L', scrollSpeed: maniaScrollSpeed['7k'], audio: 'Camellia-Under_Construction', lufs: -3.6, osu: 'under-construction-7k.osu',
  },
};

export const setups: { group: string; items: { label: string; value: string | null }[] }[] = [
  { group: 'osu!taiko', items: [{ label: 'Keys', value: 'C V , .' }, { label: 'Keyboard', value: 'Keychron K10' }] },
  { group: 'osu!mania', items: [{ label: 'Keys (4K)', value: 'C V , .' }, { label: 'Keys (7K)', value: 'S D F Space J K L' }, { label: 'Keyboard', value: 'Keychron K10' }, { label: 'Scroll speed', value: '29 (4K), 32 (7K)' }] },
  { group: 'TETR.IO', items: [{ label: 'Handling', value: 'DAS 4.2, ARR 0, DCD 0.1, SDF ∞' }] },
];

export type Moment = { what: string; short: string; where: string; blurb?: string; from: string; to: string | null; expected?: boolean; lane: 0 | 1 | 2; highlight?: boolean };
export const timeline: Moment[] = [
  { what: 'Triam Udom Suksa Pattanakarn School', short: 'Triam Udom Suksa Pattanakarn', where: 'High school, Intensive English + Science and Mathematics Program', from: '2017-05', to: '2023-02', lane: 0 },
  { what: 'Mahidol University', short: 'Mahidol University', where: 'Bachelor’s degree, Industrial Mathematics and Data Science', from: '2023-08', to: '2027-10', expected: true, lane: 0 },
  { what: 'MU Mental Math Competition', short: 'MU Mental Math Competition', where: 'Founder & Project Manager, Mahidol University', highlight: true, lane: 1, from: '2024-04', to: null,
    blurb: 'A nationwide mental math competition for lower and upper secondary students, first held on 17 August 2024 at Mahidol University, Phaya Thai campus, run with the Department of Mathematics (Industrial Mathematics and Data Science). 700+ participants from 100+ schools. Python and Google Sheets workflows cut manual processing time by 67%.' },
  { what: 'Data Scientist (Internship)', short: 'BMW Group', where: 'BMW Group, Rayong, Thailand, Production team of BMW Parts Manufacturing', from: '2026-06', to: '2026-11', lane: 2 },
];

type Person = { name: string; link: string | null; tint?: string };
const az = (list: Person[]) => list.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base', numeric: true }));
const osu = (name: string): Person => ({ name, link: `https://osu.ppy.sh/users/${encodeURIComponent(name)}` });
const tetrio = (name: string, id = name.toLowerCase()): Person => ({ name, link: `https://ch.tetr.io/u/${encodeURIComponent(id)}` });
export const shoutouts: { group: string; tint: 'sky' | 'pink' | 'lav'; people: Person[]; note?: string }[] = [
  { group: 'My mentors at BMW Parts Manufacturing', tint: 'sky', people: [{ name: 'K. Surachai', link: null }, { name: 'K. Nerannit', link: null }],
    note: 'They always helped and supported me during my 6-month internship, and I learned a lot from them.' },
  { group: 'Friends', tint: 'sky', people: az([{ name: 'penumbra', link: null, tint: '#ff7eb6' }, ...['SakuraSK', 'Suthep', 'banktammatorn', 'Deadman033', 'U2', 'JameZK', 'Mayo', 'Acetyline', 'uoioza.123', 'Malika', 'Pheehandy'].map((name) => ({ name, link: null }))]) },
  { group: 'osu!', tint: 'pink', people: az([...['riunosk', 'HowToPlayLN', 'Ph0eNiiXZ', 'niboshii', 'Edge2q', 'shiffon2q', 'nisio', 'marusuke75', 'KGYMN2q', 'maruaki101', 'suthepzaza', 'KenZ', 'LostCool', 'haru', 'banan'].map(osu), { name: 'Raytoly', link: null }]) },
  { group: 'TETR.IO', tint: 'lav', people: az([...['Nakamura', 'Mickeyzch', 'Realohmkung', 'Noelthewitch', 'Xylizca', '13asuu', 'efu', 'Yuya_', 'Takaboutfruit', 'Junseokyee', 'xx_rufisback_xx', 'Opico_123_JP'].map((n) => tetrio(n)), tetrio('Xen1al', 'xen1el'), tetrio('Khetsophon', 'khetsopon')]) },
];
