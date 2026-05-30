export interface Zone {
  code: string;
  daerah: string;
}

export interface ZoneInfo extends Zone {
  state: string;
}

export const ZONES_DATA: Record<string, Zone[]> = {
  Johor: [
    { code: "JHR01", daerah: "Pulau Aur dan Pulau Pemanggil" },
    { code: "JHR02", daerah: "Johor Bahru, Kota Tinggi, Mersing, Kulai" },
    { code: "JHR03", daerah: "Kluang, Pontian" },
    { code: "JHR04", daerah: "Batu Pahat, Muar, Segamat, Gemas Johor, Tangkak" },
  ],
  Kedah: [
    { code: "KDH01", daerah: "Kota Setar, Kubang Pasu, Pokok Sena" },
    { code: "KDH02", daerah: "Kuala Muda, Yan, Pendang" },
    { code: "KDH03", daerah: "Padang Terap, Sik" },
    { code: "KDH04", daerah: "Baling" },
    { code: "KDH05", daerah: "Bandar Baharu, Kulim" },
    { code: "KDH06", daerah: "Langkawi" },
    { code: "KDH07", daerah: "Puncak Gunung Jerai" },
  ],
  Kelantan: [
    { code: "KTN01", daerah: "Kota Bharu, Bachok, Pasir Mas, Pasir Puteh, Tanah Merah, Tumpat, Kuala Krai, Machang" },
    { code: "KTN02", daerah: "Gua Musang, Jeli, Jajahan Kecil Lojing" },
  ],
  Melaka: [
    { code: "MLK01", daerah: "Seluruh Negeri Melaka" },
  ],
  "Negeri Sembilan": [
    { code: "NGS01", daerah: "Tampin, Jempol" },
    { code: "NGS02", daerah: "Jelebu, Kuala Pilah, Rembau" },
    { code: "NGS03", daerah: "Port Dickson, Seremban" },
  ],
  Pahang: [
    { code: "PHG01", daerah: "Pulau Tioman" },
    { code: "PHG02", daerah: "Kuantan, Pekan, Muadzam Shah" },
    { code: "PHG03", daerah: "Jerantut, Temerloh, Maran, Bera, Chenor, Jengka" },
    { code: "PHG04", daerah: "Bentong, Raub, Lipis" },
    { code: "PHG05", daerah: "Bukit Tinggi, Fraser's Hill, Genting Highlands" },
    { code: "PHG06", daerah: "Cameron Highlands, Genting Sempah, Janda Baik" },
  ],
  Perak: [
    { code: "PRK01", daerah: "Tapah, Slim River, Tanjung Malim" },
    { code: "PRK02", daerah: "Ipoh, Batu Gajah, Kampar, Sungai Siput, Kuala Kangsar" },
    { code: "PRK03", daerah: "Pengkalan Hulu, Grik, Lenggong" },
    { code: "PRK04", daerah: "Temengor, Belum" },
    { code: "PRK05", daerah: "Parit Buntar, Bagan Serai, Taiping" },
    { code: "PRK06", daerah: "Lumut, Pulau Pangkor, Pantai Remis" },
    { code: "PRK07", daerah: "Teluk Intan, Bagan Datuk, Kampung Gajah, Seri Iskandar" },
  ],
  Perlis: [
    { code: "PLS01", daerah: "Seluruh Negeri Perlis" },
  ],
  "Pulau Pinang": [
    { code: "PNG01", daerah: "Seluruh Negeri Pulau Pinang" },
  ],
  Sabah: [
    { code: "SBH01", daerah: "Sandakan (Timur), Bukit Garam, Semawang, Temanggong, Tambisan" },
    { code: "SBH02", daerah: "Sandakan (Barat), Beluran, Telupid, Kinabatangan, Kuamut" },
    { code: "SBH03", daerah: "Tawau (Timur), Lahad Datu, Kunak, Silabukan, Tungku, Sahabat" },
    { code: "SBH04", daerah: "Tawau (Barat), Semporna, Tawau, Balung, Merotai, Kalabakan" },
    { code: "SBH05", daerah: "Kudat, Pitas, Pulau Banggi, Kota Marudu" },
    { code: "SBH06", daerah: "Gunung Kinabalu" },
    { code: "SBH07", daerah: "Pantai Barat: Ranau, Kota Belud, Tuaran, Penampang, Kota Kinabalu, Putatan, Papar" },
    { code: "SBH08", daerah: "Pedalaman (Atas): Pensiangan, Keningau, Tambunan, Sook" },
    { code: "SBH09", daerah: "Pedalaman (Bawah): Sipitang, Membakut, Beaufort, Kuala Penyu, Weston, Tenom, Long Pasia" },
  ],
  Sarawak: [
    { code: "SWK01", daerah: "Limbang, Sundar, Terusan, Lawas" },
    { code: "SWK02", daerah: "Miri, Niah, Sibuti, Marudi, Long Lama, Senadin" },
    { code: "SWK03", daerah: "Bintulu, Tatau, Sebauh, Belaga" },
    { code: "SWK04", daerah: "Sibu, Mukah, Dalat, Daro, Kanowit, Oya, Kapit, Song" },
    { code: "SWK05", daerah: "Sarikei, Jakar, Nyabor, Roban, Kabong, Bintangor, Tanjung Manis" },
    { code: "SWK06", daerah: "Sri Aman, Engkilili, Lubok Antu, Betong, Spaoh, Pusa, Saratok" },
    { code: "SWK07", daerah: "Kuching, Bau, Lundu, Sematan, Samarahan, Simunjan, Serian, Tebedu" },
    { code: "SWK08", daerah: "Song, Kapit, Belaga" },
    { code: "SWK09", daerah: "Taman Negara (Tanjung Datu, Bako, Samunsam)" },
  ],
  Selangor: [
    { code: "SGR01", daerah: "Gombak, Petaling, Sepang, Hulu Langat, Hulu Selangor, Rawang, Shah Alam" },
    { code: "SGR02", daerah: "Kuala Selangor, Sabak Bernam" },
    { code: "SGR03", daerah: "Klang, Kuala Langat" },
  ],
  Terengganu: [
    { code: "TRG01", daerah: "Kuala Terengganu, Marang, Kuala Nerus" },
    { code: "TRG02", daerah: "Besut, Setiu" },
    { code: "TRG03", daerah: "Hulu Terengganu" },
    { code: "TRG04", daerah: "Dungun, Kemaman" },
  ],
  "Wilayah Persekutuan": [
    { code: "WLY01", daerah: "Kuala Lumpur, Putrajaya" },
    { code: "WLY02", daerah: "Labuan" },
  ],
};

export function getZoneInfo(zoneCode: string): ZoneInfo | null {
  for (const [state, zones] of Object.entries(ZONES_DATA)) {
    const found = zones.find((z) => z.code === zoneCode);
    if (found) return { state, ...found };
  }
  return null;
}
