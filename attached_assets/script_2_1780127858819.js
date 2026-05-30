// script.js - Waktu Solat Malaysia (Kemas, Ringkas & Moden)

// Data Negeri & Zon JAKIM
const ZONES_DATA = {
    "Johor": [
        { code: "JHR01", daerah: "Pulau Aur dan Pulau Pemanggil" },
        { code: "JHR02", daerah: "Johor Bahru, Kota Tinggi, Mersing, Kulai" },
        { code: "JHR03", daerah: "Kluang, Pontian" },
        { code: "JHR04", daerah: "Batu Pahat, Muar, Segamat, Gemas Johor, Tangkak" }
    ],
    "Kedah": [
        { code: "KDH01", daerah: "Kota Setar, Kubang Pasu, Pokok Sena" },
        { code: "KDH02", daerah: "Kuala Muda, Yan, Pendang" },
        { code: "KDH03", daerah: "Padang Terap, Sik" },
        { code: "KDH04", daerah: "Baling" },
        { code: "KDH05", daerah: "Bandar Baharu, Kulim" },
        { code: "KDH06", daerah: "Langkawi" },
        { code: "KDH07", daerah: "Puncak Gunung Jerai" }
    ],
    "Kelantan": [
        { code: "KTN01", daerah: "Kota Bharu, Bachok, Pasir Mas, Pasir Puteh, Tanah Merah, Tumpat, Kuala Krai, Machang" },
        { code: "KTN02", daerah: "Gua Musang, Jeli, Jajahan Kecil Lojing" }
    ],
    "Melaka": [
        { code: "MLK01", daerah: "Seluruh Negeri Melaka" }
    ],
    "Negeri Sembilan": [
        { code: "NGS01", daerah: "Tampin, Jempol" },
        { code: "NGS02", daerah: "Jelebu, Kuala Pilah, Rembau" },
        { code: "NGS03", daerah: "Port Dickson, Seremban" }
    ],
    "Pahang": [
        { code: "PHG01", daerah: "Pulau Tioman" },
        { code: "PHG02", daerah: "Kuantan, Pekan, Muadzam Shah" },
        { code: "PHG03", daerah: "Jerantut, Temerloh, Maran, Bera, Chenor, Jengka" },
        { code: "PHG04", daerah: "Bentong, Raub, Lipis" },
        { code: "PHG05", daerah: "Bukit Tinggi, Fraser's Hill, Genting Highlands" },
        { code: "PHG06", daerah: "Cameron Highlands, Genting Sempah, Janda Baik" }
    ],
    "Perak": [
        { code: "PRK01", daerah: "Tapah, Slim River, Tanjung Malim" },
        { code: "PRK02", daerah: "Ipoh, Batu Gajah, Kampar, Sungai Siput, Kuala Kangsar" },
        { code: "PRK03", daerah: "Pengkalan Hulu, Grik, Lenggong" },
        { code: "PRK04", daerah: "Temengor, Belum" },
        { code: "PRK05", daerah: "Parit Buntar, Bagan Serai, Taiping" },
        { code: "PRK06", daerah: "Lumut, Pulau Pangkor, Pantai Remis" },
        { code: "PRK07", daerah: "Teluk Intan, Bagan Datuk, Kampung Gajah, Seri Iskandar" }
    ],
    "Perlis": [
        { code: "PLS01", daerah: "Seluruh Negeri Perlis" }
    ],
    "Pulau Pinang": [
        { code: "PNG01", daerah: "Seluruh Negeri Pulau Pinang" }
    ],
    "Sabah": [
        { code: "SBH01", daerah: "Sandakan (Timur), Bukit Garam, Semawang, Temanggong, Tambisan" },
        { code: "SBH02", daerah: "Sandakan (Barat), Beluran, Telupid, Kinabatangan, Kuamut" },
        { code: "SBH03", daerah: "Tawau (Timur), Lahad Datu, Kunak, Silabukan, Tungku, Sahabat" },
        { code: "SBH04", daerah: "Tawau (Barat), Semporna, Tawau, Balung, Merotai, Kalabakan" },
        { code: "SBH05", daerah: "Kudat, Pitas, Pulau Banggi, Kota Marudu" },
        { code: "SBH06", daerah: "Gunung Kinabalu" },
        { code: "SBH07", daerah: "Pantai Barat: Ranau, Kota Belud, Tuaran, Penampang, Kota Kinabalu, Putatan, Papar" },
        { code: "SBH08", daerah: "Pedalaman (Atas): Pensiangan, Keningau, Tambunan, Sook" },
        { code: "SBH09", daerah: "Pedalaman (Bawah): Sipitang, Membakut, Beaufort, Kuala Penyu, Weston, Tenom, Long Pasia" }
    ],
    "Sarawak": [
        { code: "SWK01", daerah: "Limbang, Sundar, Terusan, Lawas" },
        { code: "SWK02", daerah: "Miri, Niah, Sibuti, Marudi, Long Lama, Senadin" },
        { code: "SWK03", daerah: "Bintulu, Tatau, Sebauh, Belaga" },
        { code: "SWK04", daerah: "Sibu, Mukah, Dalat, Daro, Kanowit, Oya, Kapit, Song" },
        { code: "SWK05", daerah: "Sarikei, Jakar, Nyabor, Roban, Kabong, Bintangor, Tanjung Manis" },
        { code: "SWK06", daerah: "Sri Aman, Engkilili, Lubok Antu, Betong, Spaoh, Pusa, Saratok" },
        { code: "SWK07", daerah: "Kuching, Bau, Lundu, Sematan, Samarahan, Simunjan, Serian, Tebedu" },
        { code: "SWK08", daerah: "Song, Kapit, Belaga" },
        { code: "SWK09", daerah: "Taman Negara (Tanjung Datu, Bako, Samunsam)" }
    ],
    "Selangor": [
        { code: "SGR01", daerah: "Gombak, Petaling, Sepang, Hulu Langat, Hulu Selangor, Rawang, Shah Alam" },
        { code: "SGR02", daerah: "Kuala Selangor, Sabak Bernam" },
        { code: "SGR03", daerah: "Klang, Kuala Langat" }
    ],
    "Terengganu": [
        { code: "TRG01", daerah: "Kuala Terengganu, Marang, Kuala Nerus" },
        { code: "TRG02", daerah: "Besut, Setiu" },
        { code: "TRG03", daerah: "Hulu Terengganu" },
        { code: "TRG04", daerah: "Dungun, Kemaman" }
    ],
    "Wilayah Persekutuan": [
        { code: "WLY01", daerah: "Kuala Lumpur, Putrajaya" },
        { code: "WLY02", daerah: "Labuan" }
    ]
};

const MALAY_MONTHS = [
    'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
    'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'
];

const MALAY_DAYS = [
    'Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'
];

const HIJRI_MONTHS = [
    'Muharram', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jamadilawal', 'Jamadilakhir',
    'Rejab', 'Syaaban', 'Ramadan', 'Syawal', 'Zulkaedah', 'Zulhijjah'
];

// State & Variables
let currentZone = localStorage.getItem('selected_zone') || 'PNG01';
let monthlyData = null;
let countdownInterval = null;

// DOM Elements
const loaderEl = document.getElementById('loader');
const errorContainerEl = document.getElementById('error-container');
const errorMessageEl = document.getElementById('error-message');
const retryBtnEl = document.getElementById('retry-btn');
const prayerGridEl = document.getElementById('prayer-grid');

const zoneCodeEl = document.getElementById('current-zone-code');
const zoneNameEl = document.getElementById('current-zone-name');
const stateNameEl = document.getElementById('current-state-name');

const gregorianDateEl = document.getElementById('gregorian-date');
const hijriDateEl = document.getElementById('hijri-date');

const nextPrayerLabelEl = document.getElementById('next-prayer-label');
const countdownTimerEl = document.getElementById('countdown-timer');
const nextPrayerTimeEl = document.getElementById('next-prayer-time');

// Modal Elements
const changeZoneBtnEl = document.getElementById('change-zone-btn');
const zoneModalEl = document.getElementById('zone-modal');
const closeModalBtnEl = document.getElementById('close-modal-btn');
const cancelZoneBtnEl = document.getElementById('cancel-zone-btn');
const saveZoneBtnEl = document.getElementById('save-zone-btn');
const stateSelectEl = document.getElementById('state-select');
const zoneSelectEl = document.getElementById('zone-select');
const zoneInfoBoxEl = document.getElementById('zone-info-box');
const zoneDescriptionEl = document.getElementById('zone-description');

// Theme Toggler
const themeToggleEl = document.getElementById('theme-toggle');
const sunIconEl = themeToggleEl.querySelector('.sun-icon');
const moonIconEl = themeToggleEl.querySelector('.moon-icon');

// Zikir & Doa Elements
const zikirArabicEl = document.getElementById('zikir-arabic');
const zikirTransEl = document.getElementById('zikir-trans');
const zikirTransMsEl = document.getElementById('zikir-trans-ms');
const zikirBenefitEl = document.getElementById('zikir-benefit');
const refreshZikirBtnEl = document.getElementById('refresh-zikir-btn');

// Notification Elements & State
const notifToggleEl = document.getElementById('notif-toggle');
const bellOnIconEl = notifToggleEl.querySelector('.bell-on-icon');
const bellOffIconEl = notifToggleEl.querySelector('.bell-off-icon');

let soundEnabled = localStorage.getItem('sound_enabled') === 'true';
let lastActivePrayerKey = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNotifications();
    populateStates();
    loadPrayerTimes(currentZone);
    
    // Event Listeners
    changeZoneBtnEl.addEventListener('click', openModal);
    closeModalBtnEl.addEventListener('click', closeModal);
    cancelZoneBtnEl.addEventListener('click', closeModal);
    saveZoneBtnEl.addEventListener('click', saveNewZone);
    
    stateSelectEl.addEventListener('change', handleStateChange);
    zoneSelectEl.addEventListener('change', handleZoneChange);
    
    retryBtnEl.addEventListener('click', () => loadPrayerTimes(currentZone));
    themeToggleEl.addEventListener('click', toggleTheme);
    refreshZikirBtnEl.addEventListener('click', displayRandomZikir);
    notifToggleEl.addEventListener('click', toggleNotifications);

    // Initial zikir display
    displayRandomZikir();

    // Close modal on click outside content card
    zoneModalEl.addEventListener('click', (e) => {
        if (e.target === zoneModalEl) closeModal();
    });
});

// Theme Logic
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-theme');
        sunIconEl.style.display = 'none';
        moonIconEl.style.display = 'block';
    } else {
        document.body.classList.remove('dark-theme');
        sunIconEl.style.display = 'block';
        moonIconEl.style.display = 'none';
    }
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    if (isDark) {
        sunIconEl.style.display = 'none';
        moonIconEl.style.display = 'block';
    } else {
        sunIconEl.style.display = 'block';
        moonIconEl.style.display = 'none';
    }
}

// Get State and Zone Details
function getZoneInfo(zoneCode) {
    for (const [state, zones] of Object.entries(ZONES_DATA)) {
        const found = zones.find(z => z.code === zoneCode);
        if (found) {
            return { state, ...found };
        }
    }
    return null;
}

// Load Prayer Times (Main Logic)
async function loadPrayerTimes(zone) {
    showLoader();
    
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const cacheKey = `prayer_times_${zone}_${year}_${month}`;
    
    // Check local cache first
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
        try {
            monthlyData = JSON.parse(cachedData);
            displayPrayerData(monthlyData);
            return;
        } catch (e) {
            console.error("Error parsing cached prayer data", e);
            localStorage.removeItem(cacheKey);
        }
    }
    
    // Fetch from API
    try {
        const response = await fetch(`https://api.waktusolat.app/v2/solat/${zone}`);
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        const data = await response.json();
        
        // Cache the data
        localStorage.setItem(cacheKey, JSON.stringify(data));
        monthlyData = data;
        
        displayPrayerData(monthlyData);
    } catch (error) {
        console.error("Failed to load prayer times", error);
        showError(error.message || "Gagal menyambung ke pelayan API. Sila periksa sambungan internet anda.");
    }
}

// Display Data & Start Countdown
function displayPrayerData(data) {
    hideLoader();
    
    const now = new Date();
    const todayDay = now.getDate();
    
    // Update Location Header
    const zoneInfo = getZoneInfo(data.zone);
    if (zoneInfo) {
        zoneCodeEl.textContent = zoneInfo.code;
        zoneNameEl.textContent = zoneInfo.daerah;
        stateNameEl.textContent = zoneInfo.state.toUpperCase();
    } else {
        zoneCodeEl.textContent = data.zone;
        zoneNameEl.textContent = "Zon Pilihan";
        stateNameEl.textContent = "-";
    }
    
    // Get Today's Prayers
    const todayData = data.prayers.find(p => p.day === todayDay);
    if (!todayData) {
        showError("Data waktu solat untuk hari ini tiada dalam pangkalan data.");
        return;
    }
    
    // Render Dates
    const gregorianDate = new Date(data.year, data.month_number - 1, todayDay);
    const dayName = MALAY_DAYS[gregorianDate.getDay()];
    const monthName = MALAY_MONTHS[gregorianDate.getMonth()];
    gregorianDateEl.textContent = `${dayName}, ${todayDay} ${monthName} ${data.year}`;
    
    // Render Hijri Date
    if (todayData.hijri) {
        const parts = todayData.hijri.split('-');
        const hijriYear = parts[0];
        const hijriMonthNum = parseInt(parts[1], 10);
        const hijriDay = parseInt(parts[2], 10);
        const hijriMonthName = HIJRI_MONTHS[hijriMonthNum - 1];
        hijriDateEl.textContent = `${hijriDay} ${hijriMonthName} ${hijriYear}H`;
    } else {
        hijriDateEl.textContent = "-";
    }
    
    // Display Prayer Cards Times
    document.getElementById('time-fajr').textContent = formatUnixTime(todayData.fajr);
    document.getElementById('time-syuruk').textContent = formatUnixTime(todayData.syuruk);
    document.getElementById('time-dhuhr').textContent = formatUnixTime(todayData.dhuhr);
    document.getElementById('time-asr').textContent = formatUnixTime(todayData.asr);
    document.getElementById('time-maghrib').textContent = formatUnixTime(todayData.maghrib);
    document.getElementById('time-isha').textContent = formatUnixTime(todayData.isha);
    
    // Setup Countdown and Card Highlights
    if (countdownInterval) clearInterval(countdownInterval);
    
    // Get Tomorrow's Data for late-night countdown
    const tomorrowDay = todayDay + 1;
    const tomorrowData = data.prayers.find(p => p.day === tomorrowDay);
    
    const updateCountdown = () => {
        const currentUnix = Math.floor(Date.now() / 1000);
        
        // Define all prayer events to check
        const prayers = [
            { name: 'Subuh', key: 'fajr', time: todayData.fajr },
            { name: 'Syuruk', key: 'syuruk', time: todayData.syuruk },
            { name: 'Zohor', key: 'dhuhr', time: todayData.dhuhr },
            { name: 'Asar', key: 'asr', time: todayData.asr },
            { name: 'Maghrib', key: 'maghrib', time: todayData.maghrib },
            { name: 'Isyak', key: 'isha', time: todayData.isha }
        ];
        
        // Tomorrow's Subuh
        let tomorrowFajrTime = tomorrowData ? tomorrowData.fajr : todayData.fajr + 86400;
        const tomorrowSubuhEvent = {
            name: 'Subuh',
            key: 'fajr',
            time: tomorrowFajrTime,
            isTomorrow: true
        };
        
        // Build chronological events list
        const events = [...prayers.map(p => ({ ...p, isTomorrow: false })), tomorrowSubuhEvent];
        
        // Find next prayer event
        let nextEventIndex = events.findIndex(e => e.time > currentUnix);
        
        let activeEvent = null;
        let nextEvent = null;
        
        if (nextEventIndex === -1) {
            // Backup fallback (should not occur since we have tomorrow's Subuh)
            nextEvent = events[0];
            activeEvent = events[events.length - 1];
        } else if (nextEventIndex === 0) {
            // Before Subuh today (so, Isyak from yesterday is active)
            nextEvent = events[0];
            activeEvent = { name: 'Isyak', key: 'isha', time: todayData.isha - 86400, isTomorrow: false };
        } else {
            nextEvent = events[nextEventIndex];
            activeEvent = events[nextEventIndex - 1];
        }

        // Trigger notification if active prayer shifts
        if (activeEvent) {
            const currentPrayerKey = `${activeEvent.key}_${activeEvent.isTomorrow ? 'tomorrow' : 'today'}`;
            if (lastActivePrayerKey === null) {
                lastActivePrayerKey = currentPrayerKey;
            } else if (lastActivePrayerKey !== currentPrayerKey) {
                triggerNotification(activeEvent.name, data.zone);
                lastActivePrayerKey = currentPrayerKey;
            }
        }
        
        // Calculate diff for countdown
        let diff = nextEvent.time - currentUnix;
        if (diff < 0) diff = 0;
        
        const hrs = Math.floor(diff / 3600);
        const mins = Math.floor((diff % 3600) / 60);
        const secs = diff % 60;
        
        // Render Countdown
        countdownTimerEl.textContent = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        nextPrayerLabelEl.textContent = `Masa Ke ${nextEvent.name}`;
        
        const nextTimeStr = formatUnixTime(nextEvent.time);
        nextPrayerTimeEl.textContent = `${nextEvent.name} pada ${nextTimeStr}${nextEvent.isTomorrow ? ' (Esok)' : ''}`;
        
        // Update Card Highlighting
        prayers.forEach(p => {
            const card = document.getElementById(`card-${p.key}`);
            const badge = document.getElementById(`badge-${p.key}`);
            
            if (card && badge) {
                // Reset classes
                card.className = 'prayer-card';
                
                if (p.time < currentUnix) {
                    card.classList.add('passed');
                    badge.textContent = 'Selesai';
                } else {
                    badge.textContent = 'Menunggu';
                }
            }
        });
        
        // Highlight active card
        if (activeEvent && !activeEvent.isTomorrow) {
            const activeCard = document.getElementById(`card-${activeEvent.key}`);
            const activeBadge = document.getElementById(`badge-${activeEvent.key}`);
            if (activeCard && activeBadge) {
                activeCard.classList.remove('passed');
                activeCard.classList.add('active');
                activeBadge.textContent = 'Aktif';
            }
        }
        
        // Highlight next card
        if (nextEvent) {
            const nextCard = document.getElementById(`card-${nextEvent.key}`);
            const nextBadge = document.getElementById(`badge-${nextEvent.key}`);
            if (nextCard && nextBadge) {
                nextCard.classList.remove('passed');
                nextCard.classList.add('next');
                nextBadge.textContent = nextEvent.isTomorrow ? 'Esok' : 'Seterusnya';
            }
        }
    };
    
    // Start Ticking
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}

// Time Formatter (Unix timestamp in seconds -> 12-hour AM/PM)
function formatUnixTime(timestamp) {
    const date = new Date(timestamp * 1000);
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
}

// UI State Toggles
function showLoader() {
    loaderEl.style.display = 'flex';
    errorContainerEl.style.display = 'none';
    prayerGridEl.style.display = 'none';
}

function hideLoader() {
    loaderEl.style.display = 'none';
    errorContainerEl.style.display = 'none';
    prayerGridEl.style.display = 'grid';
}

function showError(msg) {
    loaderEl.style.display = 'none';
    errorContainerEl.style.display = 'flex';
    prayerGridEl.style.display = 'none';
    errorMessageEl.textContent = msg;
}

// Modal Logics
function populateStates() {
    // Clear existing
    stateSelectEl.innerHTML = '<option value="">Pilih Negeri</option>';
    
    // Sort states alphabetically
    const states = Object.keys(ZONES_DATA).sort();
    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelectEl.appendChild(option);
    });
}

function openModal() {
    zoneModalEl.style.display = 'flex';
    
    // Set current selections if available
    const zoneInfo = getZoneInfo(currentZone);
    if (zoneInfo) {
        stateSelectEl.value = zoneInfo.state;
        handleStateChange(); // Populate zones for state
        zoneSelectEl.value = zoneInfo.code;
        handleZoneChange();  // Show info box
    }
}

function closeModal() {
    zoneModalEl.style.animation = 'fadeOut 0.2s ease-in';
    const card = zoneModalEl.querySelector('.modal-card');
    card.style.animation = 'slideDownOut 0.2s ease-in';
    
    setTimeout(() => {
        zoneModalEl.style.display = 'none';
        // Reset animations
        zoneModalEl.style.animation = '';
        card.style.animation = '';
    }, 180);
}

// CSS slideDownOut keyframe injection for clean close animation
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes slideDownOut {
    from { transform: translateY(0) scale(1); opacity: 1; }
    to { transform: translateY(20px) scale(0.97); opacity: 0; }
}
@keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
}
`;
document.head.appendChild(styleSheet);

function handleStateChange() {
    const selectedState = stateSelectEl.value;
    
    // Clear zones select
    zoneSelectEl.innerHTML = '<option value="">Pilih Zon Waktu Solat</option>';
    zoneSelectEl.disabled = true;
    saveZoneBtnEl.disabled = true;
    zoneInfoBoxEl.style.display = 'none';
    
    if (!selectedState) return;
    
    const zones = ZONES_DATA[selectedState];
    zones.forEach(zone => {
        const option = document.createElement('option');
        option.value = zone.code;
        option.textContent = `${zone.code} - ${zone.daerah}`;
        zoneSelectEl.appendChild(option);
    });
    
    zoneSelectEl.disabled = false;
}

function handleZoneChange() {
    const selectedZoneCode = zoneSelectEl.value;
    
    if (!selectedZoneCode) {
        saveZoneBtnEl.disabled = true;
        zoneInfoBoxEl.style.display = 'none';
        return;
    }
    
    saveZoneBtnEl.disabled = false;
    
    const zoneInfo = getZoneInfo(selectedZoneCode);
    if (zoneInfo) {
        zoneDescriptionEl.textContent = `Meliputi kawasan: ${zoneInfo.daerah}`;
        zoneInfoBoxEl.style.display = 'flex';
    }
}

function saveNewZone() {
    const newZone = zoneSelectEl.value;
    if (newZone) {
        currentZone = newZone;
        localStorage.setItem('selected_zone', currentZone);
        closeModal();
        loadPrayerTimes(currentZone);
    }
}

// Zikir & Doa Database
const ZIKIR_DATABASE = [
    {
        arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
        transliteration: "Astaghfirullahal 'Adzim",
        translation: "Aku memohon keampunan kepada Allah Yang Maha Agung.",
        benefit: "Kelebihan: Penghapus dosa, pembuka jalan rezeki, dan penenang ketika berduka."
    },
    {
        arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
        transliteration: "Subhanallahi wa bihamdihi, Subhanallahil 'Adzim",
        translation: "Maha Suci Allah dengan segala puji bagi-Nya, Maha Suci Allah Yang Maha Agung.",
        benefit: "Kelebihan: Dua kalimat yang ringan di lisan, berat di timbangan (mizan), dan dicintai oleh Allah."
    },
    {
        arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ",
        transliteration: "La hawla wala quwwata illa billahil 'aliyyil 'adzim",
        translation: "Tiada daya dan kekuatan melainkan dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.",
        benefit: "Kelebihan: Merupakan salah satu simpanan khazanah di bawah Arasy (syurga) dan ubat bagi kesedihan."
    },
    {
        arabic: "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ",
        transliteration: "Allahumma salli 'ala sayyidina Muhammadin wa 'ala ali sayyidina Muhammad",
        translation: "Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dan ke atas keluarga junjungan kami Nabi Muhammad.",
        benefit: "Kelebihan: Sesiapa yang berselawat sekali, Allah akan berselawat (melimpahkan rahmat) ke atasnya sepuluh kali."
    },
    {
        arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        transliteration: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan waqina 'adhaban-nar",
        translation: "Wahai Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami daripada azab neraka.",
        benefit: "Kelebihan: Doa sapu jagat yang paling lengkap merangkumi kebahagiaan hidup di dunia dan keselamatan di akhirat."
    },
    {
        arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكِ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
        transliteration: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin",
        translation: "Tiada Tuhan melainkan Engkau, Maha Suci Engkau, sesungguhnya aku termasuk dalam kalangan orang yang zalim.",
        benefit: "Kelebihan: Doa Nabi Yunus AS di dalam perut ikan. Sesiapa berdoa dengannya, nescaya Allah akan memperkenankan doanya."
    },
    {
        arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        transliteration: "Hasbunallah wa ni'mal wakil",
        translation: "Cukuplah Allah bagi kami sebagai penolong dan Dia adalah sebaik-baik pengurus (pelindung).",
        benefit: "Kelebihan: Ayat pelindung daripada segala ketakutan, kesedihan, kemudaratan, serta tipu daya musuh."
    }
];

let lastZikirIndex = -1;

function displayRandomZikir() {
    let randomIndex;
    
    // Ensure we don't pick the same zikir twice in a row
    do {
        randomIndex = Math.floor(Math.random() * ZIKIR_DATABASE.length);
    } while (randomIndex === lastZikirIndex && ZIKIR_DATABASE.length > 1);
    
    lastZikirIndex = randomIndex;
    const selected = ZIKIR_DATABASE[randomIndex];
    
    // Visual transition effect
    const card = document.querySelector('.zikir-card');
    if (card) {
        card.style.opacity = 0.4;
        card.style.transform = 'scale(0.98)';
        
        setTimeout(() => {
            zikirArabicEl.textContent = selected.arabic;
            zikirTransEl.textContent = selected.transliteration;
            zikirTransMsEl.textContent = selected.translation;
            zikirBenefitEl.textContent = selected.benefit;
            
            card.style.opacity = 1;
            card.style.transform = 'scale(1)';
        }, 150);
    } else {
        zikirArabicEl.textContent = selected.arabic;
        zikirTransEl.textContent = selected.transliteration;
        zikirTransMsEl.textContent = selected.translation;
        zikirBenefitEl.textContent = selected.benefit;
    }
}

// Notification Logic
function initNotifications() {
    updateNotifIcon();
}

function updateNotifIcon() {
    if (soundEnabled) {
        bellOnIconEl.style.display = 'block';
        bellOffIconEl.style.display = 'none';
        notifToggleEl.title = "Matikan notifikasi suara";
    } else {
        bellOnIconEl.style.display = 'none';
        bellOffIconEl.style.display = 'block';
        notifToggleEl.title = "Aktifkan notifikasi suara";
    }
}

function toggleNotifications() {
    soundEnabled = !soundEnabled;
    localStorage.setItem('sound_enabled', soundEnabled);
    updateNotifIcon();
    
    if (soundEnabled) {
        // Request Notification Permission
        if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
            Notification.requestPermission();
        }
        
        // Play a short chime as feedback
        playNotificationSound();
        showInAppToast("Sistem", currentZone);
    }
}

function playNotificationSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Beautiful calm chime: C5 - E5 - G5 - C6
        const notes = [523.25, 659.25, 783.99, 1046.50];
        const duration = 0.18;
        
        notes.forEach((freq, index) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.12);
            
            gain.gain.setValueAtTime(0.12, audioCtx.currentTime + index * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + index * 0.12 + duration);
            
            osc.start(audioCtx.currentTime + index * 0.12);
            osc.stop(audioCtx.currentTime + index * 0.12 + duration);
        });
    } catch (e) {
        console.error("Web Audio API not supported or blocked", e);
    }
}

function triggerNotification(prayerName, zoneCode) {
    // Show in-app Toast
    showInAppToast(prayerName, zoneCode);
    
    // Play sound if enabled
    if (soundEnabled) {
        playNotificationSound();
    }
    
    // System push notification
    if (soundEnabled && 'Notification' in window && Notification.permission === 'granted') {
        const zoneInfo = getZoneInfo(zoneCode);
        const locationStr = zoneInfo ? zoneInfo.daerah : zoneCode;
        
        try {
            new Notification("Masuk Waktu Solat", {
                body: `Waktu ${prayerName} telah bermula bagi kawasan ${locationStr}.`,
                icon: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23108f7b"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9zm-9.73 13a3 3 0 0 0 5.46 0"/></svg>'
            });
        } catch (e) {
            console.error("System notification failed", e);
        }
    }
}

function showInAppToast(prayerName, zoneCode) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    
    const zoneInfo = getZoneInfo(zoneCode);
    const locationStr = zoneInfo ? zoneInfo.daerah : zoneCode;
    
    // Customize text if it is just a test notification
    const isTest = prayerName === "Sistem";
    const titleText = isTest ? "Notifikasi Diaktifkan" : "Waktu Solat Bermula";
    const bodyText = isTest 
        ? `Notifikasi suara dan pop-up telah berjaya diaktifkan bagi zon <strong>${locationStr}</strong>.` 
        : `Waktu <strong>${prayerName}</strong> telah masuk bagi kawasan <strong>${locationStr}</strong>.`;
        
    toast.innerHTML = `
        <div class="toast-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 20px; height: 20px;">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9zm-9.73 13a3 3 0 0 0 5.46 0"></path>
            </svg>
        </div>
        <div class="toast-content">
            <h4>${titleText}</h4>
            <p>${bodyText}</p>
        </div>
        <button class="toast-close-btn">&times;</button>
    `;
    
    document.body.appendChild(toast);
    
    // Close button
    toast.querySelector('.toast-close-btn').addEventListener('click', () => {
        toast.style.animation = 'slideOutTop 0.3s ease-in forwards';
        setTimeout(() => toast.remove(), 300);
    });
    
    // Auto remove
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideOutTop 0.3s ease-in forwards';
            setTimeout(() => toast.remove(), 300);
        }
    }, 8000);
}

