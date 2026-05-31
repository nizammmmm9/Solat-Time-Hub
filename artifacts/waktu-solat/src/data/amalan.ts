export interface AmalanItem {
  id: string;
  icon: string;
  label: string;
  arabicLabel: string;
  description: string;
  target?: string;
}

export const AMALAN_LIST: AmalanItem[] = [
  {
    id: "dhuha",
    icon: "🌞",
    label: "Solat Dhuha",
    arabicLabel: "صَلَاة الضُّحَى",
    description: "Sekurang-kurangnya 2 rakaat selepas matahari terbit hingga sebelum gelincir.",
    target: "2+ rakaat",
  },
  {
    id: "tahajjud",
    icon: "🌙",
    label: "Solat Tahajjud",
    arabicLabel: "صَلَاة التَّهَجُّد",
    description: "Solat malam selepas tidur, sebaik-baiknya di sepertiga malam terakhir.",
    target: "2+ rakaat",
  },
  {
    id: "quran",
    icon: "📖",
    label: "Baca Al-Quran",
    arabicLabel: "تِلَاوَة الْقُرْآن",
    description: "Baca sekurang-kurangnya 1 muka surat Al-Quran setiap hari.",
    target: "1 muka surat",
  },
  {
    id: "sedekah",
    icon: "🤲",
    label: "Sedekah Subuh",
    arabicLabel: "الصَّدَقَة",
    description: "Keluarkan sedekah pada setiap pagi — walaupun sedikit, ia penuh berkat.",
    target: "Setiap pagi",
  },
  {
    id: "selawat",
    icon: "💫",
    label: "Selawat 100x",
    arabicLabel: "الصَّلَاة عَلَى النَّبِيّ",
    description: "Ucapkan selawat ke atas Nabi Muhammad SAW sebanyak 100 kali.",
    target: "100 kali",
  },
  {
    id: "wirid",
    icon: "📿",
    label: "Wirid Pagi & Petang",
    arabicLabel: "الْأَذْكَار",
    description: "Baca zikir-zikir pagi dan petang yang disunahkan.",
    target: "Pagi & Petang",
  },
  {
    id: "puasa",
    icon: "🌿",
    label: "Puasa Sunat",
    arabicLabel: "الصِّيَام الْمُسْتَحَبّ",
    description: "Berpuasa pada hari Isnin & Khamis, atau puasa Ayyam al-Bid (13, 14, 15 haribulan).",
    target: "Pilihan",
  },
];
