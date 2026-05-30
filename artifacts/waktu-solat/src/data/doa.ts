export interface Doa {
  id: number;
  category: "Pagi & Petang" | "Perlindungan" | "Rezeki";
  title: string;
  arabic: string;
  trans: string;
  meaning: string;
}

export const DOA_DB: Doa[] = [
  {
    id: 1, category: "Pagi & Petang",
    title: "Doa Bangun Tidur",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    trans: "Alhamdulillahil-lazi ahyaanaa ba'da maa amaatanaa wa ilayhin-nushuur",
    meaning: "Segala puji bagi Allah yang menghidupkan kami setelah Dia mematikan kami (menidurkan kami), dan kepada-Nya kami akan dibangkitkan.",
  },
  {
    id: 2, category: "Pagi & Petang",
    title: "Doa Masuk Bilik Air",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    trans: "Allahumma innii a'uudzubika minal khubutsi wal khabaa-its",
    meaning: "Ya Allah, sesungguhnya aku berlindung kepada-Mu daripada syaitan jantan dan syaitan betina.",
  },
  {
    id: 3, category: "Pagi & Petang",
    title: "Doa Keluar Bilik Air",
    arabic: "غُفْرَانَكَ",
    trans: "Ghufraanaka",
    meaning: "Aku memohon keampunan-Mu, Ya Allah.",
  },
  {
    id: 4, category: "Pagi & Petang",
    title: "Doa Keluar Rumah",
    arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    trans: "Bismillaahi tawakkaltu 'alallahi laa hawla wa laa quwwata illaa billaah",
    meaning: "Dengan nama Allah, aku bertawakkal kepada Allah. Tiada daya dan kekuatan melainkan dengan pertolongan Allah.",
  },
  {
    id: 5, category: "Pagi & Petang",
    title: "Doa Masuk Rumah",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ، بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
    trans: "Allahumma innii as-aluka khayral mawliji wa khayral makhraj. Bismillaahi walajnaa, wa bismillaahi kharajnaa, wa 'alallahi rabbinaa tawakkalnaa",
    meaning: "Ya Allah, aku memohon kepada-Mu kebaikan tempat masuk dan kebaikan tempat keluar. Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Allah Tuhan kami kami bertawakkal.",
  },
  {
    id: 6, category: "Pagi & Petang",
    title: "Doa Sebelum Makan",
    arabic: "بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ",
    trans: "Bismillaahi wa 'alaa barakatillaah",
    meaning: "Dengan nama Allah dan atas keberkatan Allah kami makan ini.",
  },
  {
    id: 7, category: "Pagi & Petang",
    title: "Doa Selepas Makan",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    trans: "Alhamdulillahil-lazi at'amanaa wa saqaanaa wa ja'alanaa muslimiin",
    meaning: "Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami orang Islam.",
  },
  {
    id: 8, category: "Pagi & Petang",
    title: "Wirid Pagi",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    trans: "Asbahnaa wa asbahal mulku lillaah, walhamdulillaah, laa ilaaha illallaahu wahdahu laa syariika lah",
    meaning: "Kami memasuki pagi dan seluruh kerajaan milik Allah. Segala puji bagi Allah. Tiada tuhan melainkan Allah Yang Maha Esa, tiada sekutu bagi-Nya.",
  },
  {
    id: 9, category: "Pagi & Petang",
    title: "Wirid Petang",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    trans: "Amsaynaa wa amsal mulku lillaah, walhamdulillaah, laa ilaaha illallaahu wahdahu laa syariika lah",
    meaning: "Kami memasuki petang dan seluruh kerajaan milik Allah. Segala puji bagi Allah. Tiada tuhan melainkan Allah Yang Maha Esa, tiada sekutu bagi-Nya.",
  },
  {
    id: 10, category: "Perlindungan",
    title: "Ayat Kursi",
    arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ",
    trans: "Allaahu laa ilaaha illaa huwal hayyul qayyuum, laa ta'khuzhuhu sinatuw wa laa nawm, lahuu maa fis-samaawaati wa maa fil-ardh",
    meaning: "Allah, tiada tuhan melainkan Dia. Yang Maha Hidup dan terus-menerus mengurus makhluk-Nya. Tidak mengantuk dan tidak tidur. Milik-Nya semua yang ada di langit dan di bumi. (Al-Baqarah: 255)",
  },
  {
    id: 11, category: "Perlindungan",
    title: "Doa Sebelum Tidur",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    trans: "Bismikallahumma amuutu wa ahyaa",
    meaning: "Dengan nama-Mu ya Allah, aku mati (tidur) dan aku hidup (bangun).",
  },
  {
    id: 12, category: "Perlindungan",
    title: "Doa Perlindungan Menyeluruh",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ وَالْبُخْلِ وَالْجُبْنِ وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    trans: "Allahumma innii a'uudzubika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-bukhli wal-jubn, wa dhala'id-dayni wa ghalabatir-rijaal",
    meaning: "Ya Allah, aku berlindung kepada-Mu daripada kesedihan dan dukacita, kelemahan dan kemalasan, sifat kikir dan penakut, serta tekanan hutang dan penindasan manusia.",
  },
  {
    id: 13, category: "Perlindungan",
    title: "Doa Perlindungan dari Syaitan",
    arabic: "أَعُوذُ بِاللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    trans: "A'uudzubillaahis-samii'il 'aliimi minasy-syaythaanir rajiim",
    meaning: "Aku berlindung dengan Allah Yang Maha Mendengar lagi Maha Mengetahui daripada syaitan yang direjam.",
  },
  {
    id: 14, category: "Perlindungan",
    title: "Doa Perlindungan Anak-anak",
    arabic: "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    trans: "U'iidzukumaa bikalimaatillaahit-taammati min kulli syaythaanin wa haammah, wa min kulli 'aynin laammah",
    meaning: "Aku memohon perlindungan untuk kamu berdua dengan kalimat-kalimat Allah yang sempurna, daripada setiap syaitan, haiwan berbisa, dan setiap mata yang menyebabkan penyakit (hasad dengki).",
  },
  {
    id: 15, category: "Perlindungan",
    title: "Doa Nabi Yunus (Ketika Kesusahan)",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    trans: "Laa ilaaha illaa anta subhaanaka innii kuntu minaz-zhaalimiin",
    meaning: "Tiada Tuhan selain Engkau. Maha Suci Engkau. Sesungguhnya aku termasuk dalam kalangan orang yang zalim. (Al-Anbiya: 87 — Doa Nabi Yunus AS di dalam perut ikan nun.)",
  },
  {
    id: 16, category: "Perlindungan",
    title: "Doa Ketika Rasa Takut",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    trans: "Hasbunallaahu wa ni'mal wakiil",
    meaning: "Cukuplah Allah bagi kami sebagai penolong, dan Dia adalah sebaik-baik pengurus (pelindung). (Al-Imran: 173)",
  },
  {
    id: 17, category: "Rezeki",
    title: "Doa Mohon Rezeki Halal",
    arabic: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    trans: "Allahummak-finii bihalaalika 'an haraamika, wa aghnini bifadhlika 'amman siwaak",
    meaning: "Ya Allah, cukupkanlah aku dengan rezeki halal-Mu jauh daripada yang haram, dan kayakanlah aku dengan kemurahan-Mu sehingga tidak memerlukan sesiapapun selain-Mu.",
  },
  {
    id: 18, category: "Rezeki",
    title: "Doa Nabi Musa (Mohon Kemurahan)",
    arabic: "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
    trans: "Rabbi innii limaa anzalta ilayya min khayrin faqiir",
    meaning: "Wahai Tuhanku, sesungguhnya aku amat berhajat kepada sebarang kebaikan yang Engkau turunkan kepadaku. (Al-Qasas: 24)",
  },
  {
    id: 19, category: "Rezeki",
    title: "Doa Perlindungan dari Kemiskinan",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ",
    trans: "Allahumma innii a'uudzubika minal kufri wal faqr, wa a'uudzubika min 'azaabil qabr",
    meaning: "Ya Allah, aku berlindung kepada-Mu daripada kekufuran dan kemiskinan, dan aku berlindung kepada-Mu daripada azab kubur.",
  },
  {
    id: 20, category: "Rezeki",
    title: "Doa Syukur atas Nikmat",
    arabic: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ",
    trans: "Rabbi awzi'nii an asykura ni'matakal-latii an'amta 'alayya wa 'alaa waalidayya wa an a'mala saalihan tardhhaah",
    meaning: "Wahai Tuhanku, ilhamkanlah aku untuk mensyukuri nikmat-Mu yang Engkau kurniakan kepadaku dan kepada ibu bapaku, dan agar aku dapat beramal soleh yang Engkau redhai. (Al-Ahqaf: 15)",
  },
  {
    id: 21, category: "Rezeki",
    title: "Doa Bebas dari Bebanan Hutang",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ",
    trans: "Allahumma innii a'uudzubika minal ma'tsami wal maghram",
    meaning: "Ya Allah, aku berlindung kepada-Mu daripada perbuatan dosa dan bebanan hutang.",
  },
  {
    id: 22, category: "Rezeki",
    title: "Doa Kelapangan Urusan",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي",
    trans: "Rabbisy-rah lii sadrii, wa yassir lii amrii, wahlul 'uqdatam mil-lisaanii, yafqahuu qawlii",
    meaning: "Wahai Tuhanku, lapangkanlah dadaku, mudahkanlah urusanku, dan lancarkanlah lidahku supaya mereka dapat memahami perkataanku. (Toha: 25-28)",
  },
];
