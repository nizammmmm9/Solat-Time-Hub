export interface Sahabat {
  id: number;
  name: string;
  arabicName: string;
  title: string;
  category: "Khulafa' Ar-Rasyidin" | "Sahabat Mulia";
  summary: string;
  story: string[];
  virtue: string;
  icon: string;
}

export const SAHABAT_DB: Sahabat[] = [
  {
    id: 1,
    name: "Abu Bakar Al-Siddiq",
    arabicName: "أبو بكر الصديق",
    title: "Al-Siddiq (Yang Membenarkan)",
    category: "Khulafa' Ar-Rasyidin",
    summary: "Sahabat paling setia Rasulullah SAW, khalifah Islam pertama, dan orang pertama yang membenarkan Isra' Mikraj. Kisahnya penuh dengan pengorbanan, kesetiaan, dan cinta yang tiada tandingannya kepada Allah dan Rasul-Nya.",
    story: [
      "Abdullah bin Abi Quhafah — yang lebih dikenali dunia sebagai Abu Bakar Al-Siddiq — adalah manusia pertama dari kalangan lelaki dewasa yang memeluk Islam. Persahabatannya dengan Nabi Muhammad SAW bermula jauh sebelum wahyu turun, ketika mereka berdua masih remaja di Makkah. Kejujuran dan keluhuran budi pekertinya menjadikannya peniaga yang paling dipercayai di seluruh Jazirah Arab.",
      "Ketika Nabi Muhammad SAW mengkhabarkan peristiwa Isra' Mikraj — perjalanan malam yang ajaib dari Makkah ke Baitul Maqdis dan kemudian naik ke langit — ramai orang Quraisy yang mengejek dan tidak mempercayainya. Mereka berlari menemui Abu Bakar, berharap dia turut mendustakan sahabatnya. Namun jawapan Abu Bakar mengejutkan mereka semua: 'Jika memang itulah yang dikatakannya, maka sudah pasti ia benar!' Sejak itulah Rasulullah SAW menganugerahkan gelaran 'Al-Siddiq' — Yang Membenarkan — kepadanya.",
      "Pada malam Hijrah yang penuh bahaya, Abu Bakar adalah satu-satunya teman yang menemani Nabi SAW meninggalkan Makkah. Mereka berdua bersembunyi di Gua Thur selama tiga malam, sementara tentera Quraisy mencari mereka. Ketika musuh hampir menemui gua tersebut, Abu Bakar berbisik dengan bimbang, 'Wahai Rasulullah, jika mereka melihat ke bawah kaki mereka, nescaya mereka akan melihat kita!' Namun Nabi SAW menenangkannya dengan ayat yang kemudiannya dirakamkan dalam Al-Quran: 'Jangan bersedih, sesungguhnya Allah bersama kita.' (At-Taubah: 40)",
      "Sebagai Khalifah pertama selepas kewafatan Rasulullah SAW, Abu Bakar menghadapi cabaran yang sangat besar — termasuk perang melawan nabi-nabi palsu dan golongan yang murtad. Salah satu keputusan terpentingnya ialah menghimpun ayat-ayat Al-Quran ke dalam satu mushaf, yang kemudiannya menjadi asas kepada kodifikasi Al-Quran yang kita miliki hari ini. Pemerintahannya yang singkat — hanya dua tahun — namun penuh dengan keteguhan iman dan keadilan yang menjadi contoh terbaik seorang pemimpin Islam.",
    ],
    virtue: "Pelajaran: Kesetiaan kepada kebenaran tidak berganjak walaupun semua orang menentang. Seorang yang benar itu tidak takut untuk berdiri bersendirian kerana dia tahu Allah bersamanya.",
    icon: "👑",
  },
  {
    id: 2,
    name: "Umar bin Al-Khattab",
    arabicName: "عمر بن الخطاب",
    title: "Al-Faruq (Pembeza Antara Hak dan Batil)",
    category: "Khulafa' Ar-Rasyidin",
    summary: "Lelaki yang paling ditakuti Quraisy sebelum Islam, kemudian menjadi pembela Islam yang paling gagah. Pemerintahannya sebagai khalifah kedua menjadi zaman keemasan keadilan dan ekspansi Islam yang luar biasa.",
    story: [
      "Pada suatu hari di Makkah, Umar bin Al-Khattab keluar dari rumahnya dengan pedang terhunus, bertekad untuk membunuh Muhammad SAW dan mengakhiri apa yang disangkanya sebagai fitnah yang memecah-belahkan masyarakat Arab. Di tengah perjalanan, seorang lelaki memaklumkan bahawa adik perempuannya sendiri, Fatimah, telah memeluk Islam. Umar terus menuju ke rumah adiknya dengan kemarahan yang membuak-buak.",
      "Setibanya di rumah Fatimah, Umar mendengar suara bacaan yang merdu dari dalam. Apabila pintu dibuka, dia melihat adiknya dan suaminya sedang memegang lembaran yang tertulis ayat-ayat Al-Quran. Dalam kemarahannya, Umar menampar adiknya sehingga berdarah. Namun adiknya berkata dengan tenang dan berani: 'Wahai Umar, lakukanlah apa yang kamu mahu. Kami tidak akan meninggalkan Islam!' Melihat keteguhan adiknya dan darah yang mengalir di wajahnya, sesuatu mencucuk hati Umar.",
      "Dia meminta untuk membaca lembaran itu. Ayat-ayat Surah Taha yang dibacanya meresap ke dalam jiwa yang selama ini keras seperti batu. 'Alangkah indah dan mulianya kata-kata ini!' bisiknya. Umar segera menuju ke rumah Rasulullah SAW. Apabila pintu dibuka dan para sahabat melihat Umar dengan pedang tergantung di pinggangnya, mereka semua bimbang. Namun Rasulullah SAW maju ke hadapan dan bertanya, 'Wahai Umar, apa tujuanmu datang ke sini?' Umar menjawab dengan lembut: 'Aku datang untuk bersaksi bahawa tiada Tuhan melainkan Allah dan Muhammad adalah Rasul-Nya.'",
      "Sebagai Khalifah kedua, Umar terkenal dengan keadilannya yang tiada tolok bandingnya. Dia sering menyamar pada waktu malam untuk memastikan rakyatnya tidak kelaparan. Dalam satu kisah yang terkenal, dia sendiri mengangkat bekalan makanan ke atas bahunya untuk dibawa kepada seorang ibu yang kesusahan, walaupun pembantunya menawarkan diri untuk membawanya. 'Siapakah yang akan menanggung bebanku di akhirat kelak?' jawab Umar. Ketika beliau wafat, pakaiannya mempunyai lapan belas tampalan — itulah pakaian seorang pemimpin empayar yang luasnya dari Parsi hingga ke Afrika Utara.",
    ],
    virtue: "Pelajaran: Hati yang keras sekalipun boleh dilunakkan oleh kebenaran. Keadilan sejati bermula dari dalam diri — pemimpin yang adil adalah yang paling berat merasai tanggungjawabnya.",
    icon: "⚔️",
  },
  {
    id: 3,
    name: "Uthman bin Affan",
    arabicName: "عثمان بن عفان",
    title: "Dzun Nurain (Pemilik Dua Cahaya)",
    category: "Khulafa' Ar-Rasyidin",
    summary: "Sahabat yang dianugerahkan gelaran 'Pemilik Dua Cahaya' kerana berkahwin dengan dua puteri Rasulullah SAW. Dermawannya yang luar biasa dan kerendahan hatinya menjadikannya sebagai model seorang Muslim yang kaya namun zuhud.",
    story: [
      "Uthman bin Affan adalah seorang peniaga kaya di Makkah yang terkenal dengan akhlaknya yang halus dan kemuliaan peribadinya. Tatkala Abu Bakar Al-Siddiq mengajaknya untuk menemui Rasulullah SAW, Uthman langsung mengucap syahadah tanpa sebarang keraguan. Keislamannya yang tulus menyebabkan Rasulullah SAW berkenan mengahwinkan dua puterinya kepadanya — Ruqayyah, dan setelah Ruqayyah wafat, Ummu Kultsum. Kerana itulah beliau digelar 'Dzun Nurain' — Pemilik Dua Cahaya.",
      "Kedermawanan Uthman merupakan sesuatu yang luar biasa dalam sejarah. Apabila kaum Muslimin tiba di Madinah dan menghadapi kekurangan air minuman yang bersih, Rasulullah SAW mengumumkan: 'Sesiapa yang membeli telaga Raumah dan menjadikannya milik kaum Muslimin, nescaya dia akan mendapat balasan syurga.' Uthman segera membeli telaga itu dengan hartanya sendiri dan mewakafkannya untuk seluruh penduduk Madinah. Telaga itu masih wujud sehingga hari ini.",
      "Sumbangan terbesarnya kepada Islam ialah jasanya dalam pengumpulan dan penyeragaman Al-Quran. Sebagai Khalifah ketiga, Uthman mengambil inisiatif untuk menyalin mushaf Al-Quran ke dalam satu versi standard dan menghantar salinannya ke seluruh wilayah Islam untuk mengelakkan perbezaan bacaan. Inilah Mushaf Uthmani yang menjadi asas kepada cetakan Al-Quran seluruh dunia sehingga hari ini.",
      "Pada hujung hayatnya, ketika pemberontakan mengganas dan para pengepung mengancam untuk membunuhnya, Uthman menolak untuk menggunakan kekuatan bersenjata untuk mempertahankan diri walaupun dia mampu berbuat demikian. Katanya: 'Aku tidak mahu menjadi orang pertama yang menumpahkan darah dalam kalangan umat Muhammad.' Ketika para pengepung menerobos masuk, beliau didapati sedang membaca Al-Quran. Darah syahidnya menitis ke atas ayat: 'Maka Allah akan memelihara kamu daripada mereka.' Itulah akhir hayat seorang yang hidupnya penuh dengan kemuliaan.",
    ],
    virtue: "Pelajaran: Harta yang digunakan di jalan Allah adalah pelaburan terbaik. Seorang yang benar-benar kaya adalah yang hatinya tidak diperintah oleh hartanya.",
    icon: "📖",
  },
  {
    id: 4,
    name: "Ali bin Abi Talib",
    arabicName: "علي بن أبي طالب",
    title: "Babu 'Ilm (Pintu Ilmu)",
    category: "Khulafa' Ar-Rasyidin",
    summary: "Sepupu dan menantu Rasulullah SAW, lelaki pertama dari kalangan kanak-kanak yang memeluk Islam. Dikenali dengan kecerdasan ilmunya yang luar biasa, keberanian di medan perang, dan keadilannya sebagai hakim.",
    story: [
      "Ali bin Abi Talib membesar di bawah asuhan langsung Rasulullah SAW sejak kecil. Ketika wahyu pertama turun dan Nabi SAW mengajak keluarga terdekatnya memeluk Islam, Ali yang ketika itu baru berusia sepuluh tahun terus menyahut seruan itu tanpa ragu. Rasulullah SAW kemudiannya mengahwinkannya dengan puteri kesayangannya, Fatimah Az-Zahra, menjadikannya menantu yang sangat istimewa.",
      "Keberanian Ali di medan perang adalah legenda dalam sejarah Islam. Di Perang Badar, Uhud, Khandaq, dan Khaibar, Ali sentiasa berada di barisan hadapan. Dalam Perang Khaibar, apabila panji Islam diserahkan kepada Ali, beliau meneruskan penyerangan walaupun matanya sakit teruk. Pada hari itu, pintu benteng Khaibar yang berat — menurut riwayat memerlukan empat puluh orang untuk mengangkatnya — diangkat Ali seorang diri dan digunakan sebagai perisai.",
      "Rasulullah SAW pernah bersabda: 'Aku adalah bandar ilmu dan Ali adalah pintunya.' Keilmuan Ali memang sangat menakjubkan — beliau adalah seorang pakar dalam bidang tafsir Al-Quran, hadis, fiqh, dan juga ilmu batin. Apabila para sahabat berhadapan dengan kes-kes yang rumit, mereka sering merujuk kepada Ali untuk penghakiman. Bahkan Umar Al-Khattab sendiri sering berkata: 'Kalau bukan kerana Ali, Umar sudah binasa.'",
      "Sebagai Khalifah keempat, Ali mewarisi sebuah empayar yang sedang bergolak dengan fitnah dan perpecahan. Namun keadilannya tidak pernah tergoyah. Dalam satu kisah yang terkenal, Ali kehilangan baju zirahnya. Kemudian beliau mendapati baju zirahnya berada di tangan seorang lelaki bukan Islam. Ali membawa kes ini ke mahkamah, dan hakim meminta saksi. Ali mengemukakan anak lelakinya sendiri sebagai saksi. Namun hakim menolaknya kerana saksi tidak boleh bersaksi untuk bapa kandungnya. Akhirnya Ali tidak memenangi kes itu — bukan kerana dia bersalah, tetapi kerana dia menghormati sistem keadilan yang sama untuk semua orang.",
    ],
    virtue: "Pelajaran: Ilmu dan keberanian adalah dua sayap yang membawa seorang Muslim ke ketinggian. Keadilan yang sejati tidak mengenal belas kasihan kepada diri sendiri.",
    icon: "🦁",
  },
  {
    id: 5,
    name: "Bilal bin Rabah",
    arabicName: "بلال بن رباح",
    title: "Muazzin Pertama Islam",
    category: "Sahabat Mulia",
    summary: "Seorang hamba abdi Habsyah yang melalui siksaan paling dahsyat dalam sejarah penyebaran Islam. Keteguhan imannya yang luar biasa menjadikannya simbol kebebasan sejati — bebas dari belenggu manusia kerana hatinya hanya terikat kepada Allah.",
    story: [
      "Bilal bin Rabah adalah hamba kepunyaan Umayyah bin Khalaf, salah seorang pemuka Quraisy yang paling kejam. Apabila berita keislamannya sampai kepada tuannya, Umayyah melarikan diri dari kemarahannya. Bilal diseret ke padang pasir yang membara di bawah terik matahari tengah hari. Badannya dibaringkan di atas batu yang panas membara, sebuah batu besar diletakkan di atas dadanya sehingga dia hampir tidak dapat bernafas, dan Umayyah memukul serta menyiksanya sambil menuntut: 'Rujuklah kepada Lata dan Uzza! Tinggalkan Muhammad!'",
      "Namun dari mulut Bilal yang hampir tercekik itu hanya keluar satu kata: 'Ahad... Ahad...' (Satu... Satu...) — merujuk kepada keEsaan Allah. Siksaan itu berulang hari demi hari, tetapi jawapan Bilal tidak pernah berubah. Berita tentang keberanian Bilal ini akhirnya sampai ke telinga Abu Bakar Al-Siddiq yang segera membeli dan memerdekakan Bilal. Itulah detik pertama dalam hayatnya Bilal merasai kebebasan — bukan kebebasan dari tuannya, kerana dia sudah lama bebas di dalam hatinya, tetapi kebebasan fizikalnya sebagai manusia merdeka.",
      "Setelah Muslimin berhijrah ke Madinah dan masjid pertama dibina, timbul perbincangan tentang bagaimana untuk memanggil orang ramai untuk solat. Ada yang mencadangkan loceng seperti Kristian, ada yang mencadangkan sangkakala seperti Yahudi. Namun Rasulullah SAW memilih seruan manusia — dan tidak ada suara yang lebih layak untuk menyeru manusia kepada Allah selain suara lelaki yang pernah menyebut nama Allah dalam keadaan paling menderita. Bilal menjadi Muazzin pertama dalam sejarah Islam.",
      "Apabila Makkah dibuka tanpa pertumpahan darah, Rasulullah SAW memilih Bilal untuk memanjat bumbung Kaabah dan melaungkan azan pertama di atas bangunan paling suci itu. Orang-orang Quraisy yang dulu mendera Bilal kini berdiri di bawah, mendengar suaranya bergema di seluruh Makkah. Bilal tidak pernah melaungkan azan lagi selepas kewafatan Rasulullah SAW — terlalu pedih hatinya. Namun menurut riwayat, di Madinah, orang-orang telah memohon kepadanya untuk melaungkan azan sekali terakhir. Apabila beliau melaungkan 'Asyhadu anna Muhammadur Rasulullah', seluruh penduduk Madinah menangis teresak-esak, teringat kepada Nabi SAW yang mereka cintai.",
    ],
    virtue: "Pelajaran: Keteguhan iman tidak diukur dari kesenangan, tetapi dari kesakitan. Seorang yang bebas sejati adalah yang hatinya tidak terikat kepada selain Allah.",
    icon: "🌙",
  },
];
