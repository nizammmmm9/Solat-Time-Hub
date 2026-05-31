import React, { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { AppHeader } from "@/components/AppHeader";
import { PageNav } from "@/components/PageNav";

type MathuratiSection = "pagi" | "petang";
type HubTab = "mathurat" | "asmaul";

interface ZikirItem {
  id: string;
  arabic: string;
  trans: string;
  malay: string;
  count?: string;
  source?: string;
}

interface AsmaulItem {
  num: number;
  arabic: string;
  trans: string;
  malay: string;
}

const MATHURAT_PAGI: ZikirItem[] = [
  { id: "p1", arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", trans: "A'ūdzu billāhi minas syaithānir rajīm", malay: "Aku berlindung dengan Allah dari syaitan yang direjam.", source: "Sebelum membaca Al-Quran" },
  { id: "p2", arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ", trans: "Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa ana 'abduk", malay: "Ya Allah, Engkau adalah Tuhanku, tiada tuhan selain Engkau, Engkau menciptakanku dan aku adalah hamba-Mu.", count: "1x", source: "HR Bukhari" },
  { id: "p3", arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", trans: "Subḥānallāhi wa biḥamdih", malay: "Maha Suci Allah dan segala puji bagi-Nya.", count: "100x", source: "HR Muslim" },
  { id: "p4", arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", trans: "Lā ilāha illallāhu waḥdahu lā syarīka lahu, lahul mulku wa lahul ḥamdu wa huwa 'alā kulli syay'in qadīr", malay: "Tiada tuhan selain Allah, Maha Esa, tiada sekutu bagi-Nya, bagi-Nya kerajaan dan bagi-Nya segala pujian, dan Dia Maha Kuasa atas segala sesuatu.", count: "10x", source: "HR Bukhari" },
  { id: "p5", arabic: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ", trans: "Allāhumma ajir-nī minan nār", malay: "Ya Allah, selamatkanlah aku dari api neraka.", count: "7x", source: "HR Abu Dawud" },
  { id: "p6", arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", trans: "Bismillāhil ladzī lā yaḍurru ma'asmihi syay'un fil arḍi wa lā fis samā'i wa huwas samī'ul 'alīm", malay: "Dengan nama Allah yang tiada sesuatu pun di bumi mahupun di langit dapat memberi mudarat bersama nama-Nya, dan Dia Maha Mendengar lagi Maha Mengetahui.", count: "3x", source: "HR Abu Dawud, Tirmidzi" },
  { id: "p7", arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ", trans: "Aṣbaḥnā wa aṣbaḥal mulku lillāh, walḥamdu lillāh, lā ilāha illallāhu waḥdahu lā syarīka lah", malay: "Kami memasuki pagi dan kerajaan milik Allah, segala pujian bagi Allah, tiada tuhan selain Allah, Maha Esa, tiada sekutu bagi-Nya.", count: "1x", source: "HR Muslim" },
  { id: "p8", arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", trans: "Allāhumma bika aṣbaḥnā wa bika amsaynā wa bika naḥyā wa bika namūtu wa ilaikan nusyūr", malay: "Ya Allah, dengan-Mu kami memasuki pagi, dengan-Mu kami memasuki petang, dengan-Mu kami hidup dan mati, dan kepada-Mu kami dibangkitkan.", count: "1x", source: "HR Abu Dawud, Tirmidzi" },
  { id: "p9", arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ", trans: "Subḥānallāhi wa biḥamdihi 'adada khalqih, wa riḍā nafsih, wa zinata 'arsyih wa midāda kalimātih", malay: "Maha Suci Allah dan segala puji bagi-Nya sebanyak makhluk-Nya, sesuai keredhaan-Nya, seberat Arasy-Nya dan setinta kalimat-kalimat-Nya.", count: "3x", source: "HR Muslim" },
  { id: "p10", arabic: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي", trans: "Allāhumma 'āfinī fī badanī, Allāhumma 'āfinī fī sam'ī, Allāhumma 'āfinī fī baṣarī", malay: "Ya Allah, sihatkanlah tubuh badanku, Ya Allah, sihatkanlah pendengaranku, Ya Allah, sihatkanlah penglihatanku.", count: "3x", source: "HR Abu Dawud" },
];

const MATHURAT_PETANG: ZikirItem[] = [
  { id: "e1", arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ", trans: "Amsaynā wa amsal mulku lillāh, walḥamdu lillāh, lā ilāha illallāhu waḥdahu lā syarīka lah", malay: "Kami memasuki petang dan kerajaan milik Allah, segala pujian bagi Allah, tiada tuhan selain Allah, Maha Esa, tiada sekutu bagi-Nya.", count: "1x", source: "HR Muslim" },
  { id: "e2", arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", trans: "Allāhumma bika amsaynā wa bika aṣbaḥnā wa bika naḥyā wa bika namūtu wa ilaikal maṣīr", malay: "Ya Allah, dengan-Mu kami memasuki petang, dengan-Mu kami memasuki pagi, dengan-Mu kami hidup dan mati, dan kepada-Mu tempat kembali.", count: "1x", source: "HR Abu Dawud, Tirmidzi" },
  { id: "e3", arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", trans: "A'ūdzu bikalimātillāhit tāmmāti min syarri mā khalaq", malay: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan apa yang telah diciptakan-Nya.", count: "3x", source: "HR Muslim" },
  { id: "e4", arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", trans: "Bismillāhil ladzī lā yaḍurru ma'asmihi syay'un fil arḍi wa lā fis samā'i wa huwas samī'ul 'alīm", malay: "Dengan nama Allah yang tiada sesuatu pun dapat memberi mudarat bersama nama-Nya, dan Dia Maha Mendengar lagi Maha Mengetahui.", count: "3x", source: "HR Abu Dawud, Tirmidzi" },
  { id: "e5", arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ", trans: "Allāhumma innī as'alukal 'afwa wal 'āfiyata fid dunyā wal ākhirah", malay: "Ya Allah, aku memohon kepada-Mu keampunan dan keselamatan di dunia dan akhirat.", count: "1x", source: "HR Abu Dawud, Ibnu Majah" },
  { id: "e6", arabic: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ", trans: "Allāhumma ajir-nī minan nār", malay: "Ya Allah, selamatkanlah aku dari api neraka.", count: "7x", source: "HR Abu Dawud" },
  { id: "e7", arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", trans: "Ḥasbiyallāhu lā ilāha illā huwa 'alayhi tawakkaltu wa huwa rabbul 'arsyil 'aẓīm", malay: "Cukuplah Allah bagiku, tiada tuhan selain Dia, kepada-Nya aku bertawakal, dan Dia adalah Tuhan Arasy yang Agung.", count: "7x", source: "HR Abu Dawud" },
  { id: "e8", arabic: "اللَّهُمَّ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ", trans: "Allāhumma fāṭiras samāwāti wal arḍi 'ālimal ghaybi wasy syahādah, rabba kulli syay'in wa malīkah", malay: "Ya Allah, Pencipta langit dan bumi, Yang Mengetahui yang ghaib dan yang nyata, Tuhan segala sesuatu dan Penguasanya.", count: "1x", source: "HR Abu Dawud" },
];

const ASMAUL_HUSNA: AsmaulItem[] = [
  { num: 1, arabic: "اللَّهُ", trans: "Allah", malay: "Yang Memiliki Nama Ini" },
  { num: 2, arabic: "الرَّحْمَنُ", trans: "Ar-Rahmān", malay: "Yang Maha Pemurah" },
  { num: 3, arabic: "الرَّحِيمُ", trans: "Ar-Rahīm", malay: "Yang Maha Penyayang" },
  { num: 4, arabic: "الْمَلِكُ", trans: "Al-Malik", malay: "Yang Maha Raja" },
  { num: 5, arabic: "الْقُدُّوسُ", trans: "Al-Quddūs", malay: "Yang Maha Suci" },
  { num: 6, arabic: "السَّلَامُ", trans: "As-Salām", malay: "Yang Memberi Keselamatan" },
  { num: 7, arabic: "الْمُؤْمِنُ", trans: "Al-Mu'min", malay: "Yang Memberi Keamanan" },
  { num: 8, arabic: "الْمُهَيْمِنُ", trans: "Al-Muhaimin", malay: "Yang Memelihara" },
  { num: 9, arabic: "الْعَزِيزُ", trans: "Al-'Azīz", malay: "Yang Maha Perkasa" },
  { num: 10, arabic: "الْجَبَّارُ", trans: "Al-Jabbār", malay: "Yang Maha Kuasa" },
  { num: 11, arabic: "الْمُتَكَبِّرُ", trans: "Al-Mutakabbir", malay: "Yang Maha Megah" },
  { num: 12, arabic: "الْخَالِقُ", trans: "Al-Khāliq", malay: "Yang Maha Pencipta" },
  { num: 13, arabic: "الْبَارِئُ", trans: "Al-Bāri'", malay: "Yang Menciptakan dari Tiada" },
  { num: 14, arabic: "الْمُصَوِّرُ", trans: "Al-Muṣawwir", malay: "Yang Membentuk Rupa" },
  { num: 15, arabic: "الْغَفَّارُ", trans: "Al-Ghaffār", malay: "Yang Maha Pengampun" },
  { num: 16, arabic: "الْقَهَّارُ", trans: "Al-Qahhār", malay: "Yang Maha Menundukkan" },
  { num: 17, arabic: "الْوَهَّابُ", trans: "Al-Wahhāb", malay: "Yang Maha Pemberi" },
  { num: 18, arabic: "الرَّزَّاقُ", trans: "Ar-Razzāq", malay: "Yang Maha Pemberi Rezeki" },
  { num: 19, arabic: "الْفَتَّاحُ", trans: "Al-Fattāh", malay: "Yang Maha Membuka" },
  { num: 20, arabic: "الْعَلِيمُ", trans: "Al-'Alīm", malay: "Yang Maha Mengetahui" },
  { num: 21, arabic: "الْقَابِضُ", trans: "Al-Qābiḍ", malay: "Yang Maha Menyempitkan" },
  { num: 22, arabic: "الْبَاسِطُ", trans: "Al-Bāsiṭ", malay: "Yang Maha Melapangkan" },
  { num: 23, arabic: "الْخَافِضُ", trans: "Al-Khāfiḍ", malay: "Yang Merendahkan" },
  { num: 24, arabic: "الرَّافِعُ", trans: "Ar-Rāfi'", malay: "Yang Meninggikan" },
  { num: 25, arabic: "الْمُعِزُّ", trans: "Al-Mu'izz", malay: "Yang Memberi Kemuliaan" },
  { num: 26, arabic: "الْمُذِلُّ", trans: "Al-Mudzill", malay: "Yang Menghinakan" },
  { num: 27, arabic: "السَّمِيعُ", trans: "As-Samī'", malay: "Yang Maha Mendengar" },
  { num: 28, arabic: "الْبَصِيرُ", trans: "Al-Baṣīr", malay: "Yang Maha Melihat" },
  { num: 29, arabic: "الْحَكَمُ", trans: "Al-Ḥakam", malay: "Yang Maha Memutuskan" },
  { num: 30, arabic: "الْعَدْلُ", trans: "Al-'Adl", malay: "Yang Maha Adil" },
  { num: 31, arabic: "اللَّطِيفُ", trans: "Al-Laṭīf", malay: "Yang Maha Halus" },
  { num: 32, arabic: "الْخَبِيرُ", trans: "Al-Khabīr", malay: "Yang Maha Mengetahui Batin" },
  { num: 33, arabic: "الْحَلِيمُ", trans: "Al-Ḥalīm", malay: "Yang Maha Penyantun" },
  { num: 34, arabic: "الْعَظِيمُ", trans: "Al-'Aẓīm", malay: "Yang Maha Agung" },
  { num: 35, arabic: "الْغَفُورُ", trans: "Al-Ghafūr", malay: "Yang Maha Pengampun" },
  { num: 36, arabic: "الشَّكُورُ", trans: "Asy-Syakūr", malay: "Yang Maha Mensyukuri" },
  { num: 37, arabic: "الْعَلِيُّ", trans: "Al-'Alī", malay: "Yang Maha Tinggi" },
  { num: 38, arabic: "الْكَبِيرُ", trans: "Al-Kabīr", malay: "Yang Maha Besar" },
  { num: 39, arabic: "الْحَفِيظُ", trans: "Al-Ḥafīẓ", malay: "Yang Maha Memelihara" },
  { num: 40, arabic: "الْمُقِيتُ", trans: "Al-Muqīt", malay: "Yang Memberi Kekuatan" },
  { num: 41, arabic: "الْحَسِيبُ", trans: "Al-Ḥasīb", malay: "Yang Maha Penghisab" },
  { num: 42, arabic: "الْجَلِيلُ", trans: "Al-Jalīl", malay: "Yang Maha Mulia" },
  { num: 43, arabic: "الْكَرِيمُ", trans: "Al-Karīm", malay: "Yang Maha Murah Hati" },
  { num: 44, arabic: "الرَّقِيبُ", trans: "Ar-Raqīb", malay: "Yang Maha Mengawasi" },
  { num: 45, arabic: "الْمُجِيبُ", trans: "Al-Mujīb", malay: "Yang Maha Mengabulkan" },
  { num: 46, arabic: "الْوَاسِعُ", trans: "Al-Wāsi'", malay: "Yang Maha Luas" },
  { num: 47, arabic: "الْحَكِيمُ", trans: "Al-Ḥakīm", malay: "Yang Maha Bijaksana" },
  { num: 48, arabic: "الْوَدُودُ", trans: "Al-Wadūd", malay: "Yang Maha Mencintai" },
  { num: 49, arabic: "الْمَجِيدُ", trans: "Al-Majīd", malay: "Yang Maha Mulia" },
  { num: 50, arabic: "الْبَاعِثُ", trans: "Al-Bā'its", malay: "Yang Membangkitkan" },
  { num: 51, arabic: "الشَّهِيدُ", trans: "Asy-Syahīd", malay: "Yang Maha Menyaksikan" },
  { num: 52, arabic: "الْحَقُّ", trans: "Al-Ḥaqq", malay: "Yang Maha Benar" },
  { num: 53, arabic: "الْوَكِيلُ", trans: "Al-Wakīl", malay: "Yang Maha Mewakili" },
  { num: 54, arabic: "الْقَوِيُّ", trans: "Al-Qawī", malay: "Yang Maha Kuat" },
  { num: 55, arabic: "الْمَتِينُ", trans: "Al-Matīn", malay: "Yang Maha Teguh" },
  { num: 56, arabic: "الْوَلِيُّ", trans: "Al-Walī", malay: "Yang Maha Melindungi" },
  { num: 57, arabic: "الْحَمِيدُ", trans: "Al-Ḥamīd", malay: "Yang Maha Terpuji" },
  { num: 58, arabic: "الْمُحْصِي", trans: "Al-Muḥṣī", malay: "Yang Maha Menghitung" },
  { num: 59, arabic: "الْمُبْدِئُ", trans: "Al-Mubdi'", malay: "Yang Memulai Penciptaan" },
  { num: 60, arabic: "الْمُعِيدُ", trans: "Al-Mu'īd", malay: "Yang Mengembalikan" },
  { num: 61, arabic: "الْمُحْيِي", trans: "Al-Muḥyī", malay: "Yang Menghidupkan" },
  { num: 62, arabic: "الْمُمِيتُ", trans: "Al-Mumīt", malay: "Yang Mematikan" },
  { num: 63, arabic: "الْحَيُّ", trans: "Al-Ḥayy", malay: "Yang Maha Hidup" },
  { num: 64, arabic: "الْقَيُّومُ", trans: "Al-Qayyūm", malay: "Yang Maha Berdiri Sendiri" },
  { num: 65, arabic: "الْوَاجِدُ", trans: "Al-Wājid", malay: "Yang Maha Menemukan" },
  { num: 66, arabic: "الْمَاجِدُ", trans: "Al-Mājid", malay: "Yang Maha Mulia" },
  { num: 67, arabic: "الْوَاحِدُ", trans: "Al-Wāḥid", malay: "Yang Maha Esa" },
  { num: 68, arabic: "الْأَحَدُ", trans: "Al-Aḥad", malay: "Yang Maha Tunggal" },
  { num: 69, arabic: "الصَّمَدُ", trans: "Aṣ-Ṣamad", malay: "Yang Maha Dibutuhkan" },
  { num: 70, arabic: "الْقَادِرُ", trans: "Al-Qādir", malay: "Yang Maha Berkuasa" },
  { num: 71, arabic: "الْمُقْتَدِرُ", trans: "Al-Muqtadir", malay: "Yang Maha Menentukan" },
  { num: 72, arabic: "الْمُقَدِّمُ", trans: "Al-Muqaddim", malay: "Yang Mendahulukan" },
  { num: 73, arabic: "الْمُؤَخِّرُ", trans: "Al-Mu'akhkhir", malay: "Yang Mengakhirkan" },
  { num: 74, arabic: "الْأَوَّلُ", trans: "Al-Awwal", malay: "Yang Maha Pertama" },
  { num: 75, arabic: "الْآخِرُ", trans: "Al-Ākhir", malay: "Yang Maha Akhir" },
  { num: 76, arabic: "الظَّاهِرُ", trans: "Aẓ-Ẓāhir", malay: "Yang Maha Nyata" },
  { num: 77, arabic: "الْبَاطِنُ", trans: "Al-Bāṭin", malay: "Yang Maha Tersembunyi" },
  { num: 78, arabic: "الْوَالِي", trans: "Al-Wālī", malay: "Yang Maha Memerintah" },
  { num: 79, arabic: "الْمُتَعَالِي", trans: "Al-Muta'ālī", malay: "Yang Maha Tinggi" },
  { num: 80, arabic: "الْبَرُّ", trans: "Al-Barr", malay: "Yang Maha Dermawan" },
  { num: 81, arabic: "التَّوَّابُ", trans: "At-Tawwāb", malay: "Yang Maha Penerima Taubat" },
  { num: 82, arabic: "الْمُنْتَقِمُ", trans: "Al-Muntaqim", malay: "Yang Maha Pemberi Balasan" },
  { num: 83, arabic: "الْعَفُوُّ", trans: "Al-'Afuww", malay: "Yang Maha Pemaaf" },
  { num: 84, arabic: "الرَّءُوفُ", trans: "Ar-Ra'ūf", malay: "Yang Maha Pengasih" },
  { num: 85, arabic: "مَالِكُ الْمُلْكِ", trans: "Mālikul Mulk", malay: "Yang Menguasai Kerajaan" },
  { num: 86, arabic: "ذُو الْجَلَالِ وَالْإِكْرَامِ", trans: "Dzul Jalāli wal Ikrām", malay: "Yang Memiliki Kebesaran dan Kemuliaan" },
  { num: 87, arabic: "الْمُقْسِطُ", trans: "Al-Muqsiṭ", malay: "Yang Maha Adil" },
  { num: 88, arabic: "الْجَامِعُ", trans: "Al-Jāmi'", malay: "Yang Maha Mengumpulkan" },
  { num: 89, arabic: "الْغَنِيُّ", trans: "Al-Ghanī", malay: "Yang Maha Kaya" },
  { num: 90, arabic: "الْمُغْنِي", trans: "Al-Mughnī", malay: "Yang Maha Pemberi Kekayaan" },
  { num: 91, arabic: "الْمَانِعُ", trans: "Al-Māni'", malay: "Yang Maha Mencegah" },
  { num: 92, arabic: "الضَّارُّ", trans: "Aḍ-Ḍārr", malay: "Yang Mendatangkan Mudharat" },
  { num: 93, arabic: "النَّافِعُ", trans: "An-Nāfi'", malay: "Yang Memberi Manfaat" },
  { num: 94, arabic: "النُّورُ", trans: "An-Nūr", malay: "Yang Maha Bercahaya" },
  { num: 95, arabic: "الْهَادِي", trans: "Al-Hādī", malay: "Yang Maha Pemberi Petunjuk" },
  { num: 96, arabic: "الْبَدِيعُ", trans: "Al-Badī'", malay: "Yang Maha Pencipta Keindahan" },
  { num: 97, arabic: "الْبَاقِي", trans: "Al-Bāqī", malay: "Yang Maha Kekal" },
  { num: 98, arabic: "الْوَارِثُ", trans: "Al-Wārith", malay: "Yang Maha Mewarisi" },
  { num: 99, arabic: "الرَّشِيدُ", trans: "Ar-Rasyīd", malay: "Yang Maha Cerdik" },
];

export function MathuratiPage() {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<HubTab>("mathurat");
  const [section, setSection] = useState<MathuratiSection>("pagi");

  const items = section === "pagi" ? MATHURAT_PAGI : MATHURAT_PETANG;

  return (
    <div className="app-container">
      <AppHeader
        isDark={isDark}
        onToggleTheme={toggleTheme}
        soundEnabled={false}
        onToggleSound={() => {}}
        onOpenZoneModal={() => {}}
        isDoaPage
      />
      <PageNav />

      <section className="sahabat-hero mathurat-hero">
        <div className="sahabat-hero-content">
          <div className="sahabat-hero-badge">Zikir & Nama Allah</div>
          <h2>Zikir & Asmaul Husna</h2>
          <p>Al-Mathurat pagi &amp; petang serta 99 Nama Allah yang indah untuk diamalkan setiap hari.</p>
        </div>
      </section>

      {/* Hub Tabs */}
      <div className="mathurat-hub-tabs">
        <button
          className={`hub-tab${activeTab === "mathurat" ? " hub-tab-active" : ""}`}
          onClick={() => setActiveTab("mathurat")}
        >
          <span>📿</span> Al-Mathurat
        </button>
        <button
          className={`hub-tab${activeTab === "asmaul" ? " hub-tab-active" : ""}`}
          onClick={() => setActiveTab("asmaul")}
        >
          <span>✨</span> Asmaul Husna
        </button>
      </div>

      {activeTab === "mathurat" && (
        <div className="mathurat-wrapper">
          {/* Pagi / Petang toggle */}
          <div className="mathurat-section-toggle">
            <button
              className={`section-toggle-btn${section === "pagi" ? " toggle-active" : ""}`}
              onClick={() => setSection("pagi")}
            >
              🌅 Zikir Pagi
            </button>
            <button
              className={`section-toggle-btn${section === "petang" ? " toggle-active" : ""}`}
              onClick={() => setSection("petang")}
            >
              🌙 Zikir Petang
            </button>
          </div>

          <div className="mathurat-list">
            {items.map((item, idx) => (
              <div key={item.id} className="mathurat-item">
                <div className="mathurat-item-header">
                  <span className="mathurat-num">{idx + 1}</span>
                  {item.count && <span className="mathurat-count-badge">{item.count}</span>}
                  {item.source && <span className="mathurat-source">{item.source}</span>}
                </div>
                <p className="mathurat-arabic" lang="ar">{item.arabic}</p>
                <p className="mathurat-trans">{item.trans}</p>
                <p className="mathurat-malay">"{item.malay}"</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "asmaul" && (
        <div className="asmaul-wrapper">
          <div className="asmaul-intro">
            <p className="asmaul-intro-arabic" lang="ar">وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا</p>
            <p className="asmaul-intro-text">"Dan Allah mempunyai nama-nama yang paling baik (al-Asma' al-Husna), maka serulah Dia dengannya."</p>
            <p className="asmaul-intro-source">— Surah Al-A'raf (7:180)</p>
          </div>
          <div className="asmaul-grid">
            {ASMAUL_HUSNA.map(name => (
              <div key={name.num} className="asmaul-card">
                <span className="asmaul-num">{name.num}</span>
                <p className="asmaul-arabic" lang="ar">{name.arabic}</p>
                <p className="asmaul-trans">{name.trans}</p>
                <p className="asmaul-malay">{name.malay}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <footer className="app-footer">
        <p>Zikir ini bersumberkan hadith-hadith sahih yang diriwayatkan oleh para imam muktabar.</p>
        <p className="copyright">&copy; 2026 Aplikasi Waktu Solat Moden.</p>
      </footer>
    </div>
  );
}
