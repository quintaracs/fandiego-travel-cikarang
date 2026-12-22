export type PageId =
  | 'beranda'
  | 'tentang-kami'
  | 'biaya-paket'
  | 'kontak'
  | 'syarat-ketentuan';

export interface NavItem {
  id: PageId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang-kami', label: 'Tentang Kami' },
  { id: 'biaya-paket', label: 'Biaya Paket' },
  { id: 'kontak', label: 'Kontak' },
  { id: 'syarat-ketentuan', label: 'Syarat & Ketentuan' },
];

export const OFFICE_ADDRESS =
  'Perum Kota Serang Baru Blok C 9 No 16, Sukaragam, Kec. Serang Baru, Kabupaten Bekasi, Jawa Barat 17330';

export const LEGAL_RECORDS = [
  { label: 'Izin PPIU', value: 'U.27 Tahun 2023', note: 'Penyelenggara Perjalanan Ibadah Umrah' },
  { label: 'Izin PIHK', value: '91200071725830002', note: 'Penyelenggara Ibadah Haji Khusus' },
  { label: 'Nomor IATA', value: '1533520', note: 'Asosiasi Transportasi Udara Internasional' },
];

export const IMAGES = {
  umrohReguler: '/src/assets/images/slide_umroh_reguler_1797925851100.jpg',
  umrohNabawi: '/src/assets/images/slide_umroh_nabawi_1797925849775.jpg',
  umrohTurki: '/src/assets/images/slide_umroh_turki_1797925850620.jpg',
  umrohDubai: '/src/assets/images/slide_umroh_dubai_1797925852217.jpg',
  wisataJepang: '/src/assets/images/slide_wisata_halal_jepang_1797925852560.jpg',
  wisataEropa: '/src/assets/images/slide_wisata_halal_eropa_1797925852266.jpg',
};

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  meta: string;
  image: string;
  alt: string;
  ctaLabel: string;
  targetPage: PageId;
  targetFlyerId?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'reguler-makkah',
    kicker: 'Umroh Reguler',
    title: 'Langkah Tenang Menuju Baitullah',
    subtitle:
      'Program Umroh 9–12 hari dengan bimbingan muthawwif sesuai sunnah, akomodasi nyaman, dan pendampingan penuh sejak dari Cikarang.',
    meta: '9 Hari · Hotel Dekat Masjid · Mulai Rp 26,9 Juta',
    image: IMAGES.umrohReguler,
    alt: 'Pemandangan Masjidil Haram dan Kabah di Makkah pada waktu fajar keemasan',
    ctaLabel: 'Lihat Biaya Paket',
    targetPage: 'biaya-paket',
    targetFlyerId: 'flyer-reguler',
  },
  {
    id: 'nabawi-madinah',
    kicker: 'Ziarah Madinah',
    title: 'Kedamaian Shalat di Masjid Nabawi',
    subtitle:
      'Menikmati kekhusyukan di Raudhah serta ziarah bersejarah di Kota Madinah bersama rombongan yang hangat dan terorganisir.',
    meta: 'Makkah & Madinah · Pesawat Direct · Manasik Intensif',
    image: IMAGES.umrohNabawi,
    alt: 'Pelataran Masjid Nabawi dengan payung putih ikonik di bawah sinar matahari pagi',
    ctaLabel: 'Kenali Kami',
    targetPage: 'tentang-kami',
  },
  {
    id: 'umroh-turki',
    kicker: 'Umroh Plus Turki',
    title: 'Menyusuri Jejak Islam di Tanah Utsmani',
    subtitle:
      'Perpaduan ibadah umrah di Tanah Suci dengan wisata sejarah Istanbul, Masjid Biru, Hagia Sophia, dan pesona Bursa.',
    meta: '12 Hari · Makkah, Madinah & Istanbul · Mulai Rp 33,5 Juta',
    image: IMAGES.umrohTurki,
    alt: 'Siluet kubah dan menara Masjid Biru Istanbul di tepi perairan berkabut saat fajar',
    ctaLabel: 'Lihat Flyer Umroh Plus',
    targetPage: 'biaya-paket',
    targetFlyerId: 'flyer-plus',
  },
  {
    id: 'umroh-dubai',
    kicker: 'Umroh Plus Dubai',
    title: 'Kemegahan Arsitektur Modern & Ibadah',
    subtitle:
      'Singgah di Dubai dan Abu Dhabi mengunjungi Masjid Agung Sheikh Zayed serta destinasi ramah muslim kelas dunia sebelum menuju Tanah Suci.',
    meta: '12 Hari · Emirates / Etihad · Mulai Rp 34,9 Juta',
    image: IMAGES.umrohDubai,
    alt: 'Masjid Agung Sheikh Zayed di Abu Dhabi dengan kubah marmer putih memantul di kolam',
    ctaLabel: 'Lihat Flyer Umroh Plus',
    targetPage: 'biaya-paket',
    targetFlyerId: 'flyer-plus',
  },
  {
    id: 'wisata-jepang',
    kicker: 'Wisata Halal Jepang',
    title: 'Harmoni Musim & Kuliner Halal Negeri Sakura',
    subtitle:
      'Perjalanan ramah muslim menjelajahi Tokyo, Kyoto, dan kawasan Gunung Fuji dengan kepastian waktu shalat dan sajian halal terkurasi.',
    meta: '7 Hari · Tokyo, Fuji & Kyoto · Mulai Rp 23,8 Juta',
    image: IMAGES.wisataJepang,
    alt: 'Pemandangan Gunung Fuji bersalju dengan dedaunan ginkgo kuning keemasan di tepi danau',
    ctaLabel: 'Lihat Wisata Halal',
    targetPage: 'biaya-paket',
    targetFlyerId: 'flyer-halal',
  },
  {
    id: 'wisata-eropa',
    kicker: 'Wisata Halal Eropa',
    title: 'Pesona Danau Alpen & Kota Klasik Eropa',
    subtitle:
      'Menjelajahi Swiss, Paris, dan destinasi bersejarah Eropa Barat dalam rombongan halal yang tertata rapi, aman, dan berkesan.',
    meta: '10 Hari · Swiss, Prancis & Italia · Mulai Rp 36,5 Juta',
    image: IMAGES.wisataEropa,
    alt: 'Tepi danau Lucerne Swiss dengan bangunan Eropa klasik dan pegunungan berkabut',
    ctaLabel: 'Konsultasi Jadwal',
    targetPage: 'kontak',
  },
];

export interface ProgramShowcase {
  id: string;
  title: string;
  category: string;
  duration: string;
  startingPrice: string;
  summary: string;
  image: string;
  alt: string;
  flyerId: string;
}

export const PROGRAM_SHOWCASE: ProgramShowcase[] = [
  {
    id: 'prog-reguler',
    title: 'Umroh Reguler',
    category: 'Ibadah Utama',
    duration: '9–12 Hari',
    startingPrice: 'Rp 26.900.000',
    summary:
      'Fokus ibadah di Makkah dan Madinah dengan jadwal teratur, hotel bersih dan nyaman, serta pembimbing berpengalaman.',
    image: IMAGES.umrohReguler,
    alt: 'Masjidil Haram saat fajar',
    flyerId: 'flyer-reguler',
  },
  {
    id: 'prog-turki',
    title: 'Umroh Plus Turki',
    category: 'Ibadah & Sejarah',
    duration: '12 Hari',
    startingPrice: 'Rp 33.500.000',
    summary:
      'Menyatukan kekhusyukan umrah bersama tadabbur peradaban Islam di Istanbul, Hagia Sophia, dan Selat Bosphorus.',
    image: IMAGES.umrohTurki,
    alt: 'Istanbul dan Masjid Biru di waktu subuh',
    flyerId: 'flyer-plus',
  },
  {
    id: 'prog-dubai',
    title: 'Umroh Plus Dubai',
    category: 'Ibadah & Modernitas',
    duration: '12 Hari',
    startingPrice: 'Rp 34.900.000',
    summary:
      'Menikmati keteduhan Masjid Agung Sheikh Zayed dan panorama kota Dubai sebelum atau sesudah beribadah di Tanah Suci.',
    image: IMAGES.umrohDubai,
    alt: 'Masjid Agung Sheikh Zayed di waktu senja',
    flyerId: 'flyer-plus',
  },
  {
    id: 'prog-halal',
    title: 'Wisata Halal Dunia',
    category: 'Ramah Muslim',
    duration: '7–10 Hari',
    startingPrice: 'Rp 23.800.000',
    summary:
      'Pilihan destinasi Jepang, Eropa Barat, Turki, dan Timur Tengah dengan jaminan makanan halal serta fasilitas ibadah terjaga.',
    image: IMAGES.wisataJepang,
    alt: 'Danau di kawasan Gunung Fuji saat musim gugur',
    flyerId: 'flyer-halal',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  origin: string;
  program: string;
  year: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'H. Ahmad Fauzi & Keluarga',
    origin: 'Cikarang Selatan',
    program: 'Umroh Reguler 9 Hari',
    year: '2025',
    quote:
      'Sejak manasik di Serang Baru hingga kembali ke tanah air, pelayanan Fandiego Travel sangat sabar dan jelas. Tidak ada biaya tersembunyi, jadwal hotel dekat masjid membuat orang tua kami tenang beribadah.',
  },
  {
    id: 't2',
    name: 'Ibu Nurhayati Kusuma',
    origin: 'Lippo Cikarang',
    program: 'Umroh Plus Turki 12 Hari',
    year: '2025',
    quote:
      'Alhamdulillah perjalanan ke Istanbul lalu Makkah–Madinah terasa ringan dan tertib. Muthawwif menjelaskan sejarah Islam dengan menyentuh hati, sementara urusan makanan dan bagasi selalu tertangani rapi.',
  },
  {
    id: 't3',
    name: 'Bpk. Hendra Gunawan',
    origin: 'Cikarang Utara',
    program: 'Tabungan Umroh & Plus Dubai',
    year: '2026',
    quote:
      'Awalnya saya ragu karena anggaran belum terkumpul penuh. Berkat program tabungan mulai Rp 500.000 per bulan dari Fandiego Travel, akhirnya niat keluarga kecil kami menuju Baitullah bisa terlaksana dengan tenang.',
  },
  {
    id: 't4',
    name: 'Ibu Siti Rahmawati',
    origin: 'Serang Baru, Bekasi',
    program: 'Wisata Halal Jepang',
    year: '2026',
    quote:
      'Liburan keluarga ke Jepang terasa sangat nyaman karena jadwal shalat selalu diperhatikan dan menu halal terjamin. Tim admin cabang Cikarang sangat responsif setiap kami berkonsultasi.',
  },
];

export const PASTI_UMRAH = [
  { number: '01', title: 'Pasti Travelnya', desc: 'Terdaftar resmi di Kementerian Agama RI dengan izin PPIU & PIHK aktif.' },
  { number: '02', title: 'Pasti Jadwalnya', desc: 'Tanggal keberangkatan dan kepulangan ditetapkan dengan tiket terkonfirmasi.' },
  { number: '03', title: 'Pasti Terbangnya', desc: 'Menggunakan maskapai bereputasi dengan standar keselamatan internasional.' },
  { number: '04', title: 'Pasti Hotelnya', desc: 'Akomodasi bersih dan strategis di Makkah serta Madinah sesuai paket pilihan.' },
  { number: '05', title: 'Pasti Visanya', desc: 'Pengurusan dokumen dan visa resmi dilakukan secara transparan dan terjadwal.' },
];

export const LAYANAN_UNGGULAN = [
  {
    number: '01',
    title: 'Paket Umrah Beragam',
    description:
      'Umrah Reguler, Umrah Ramadan, hingga Umrah Plus Wisata Halal (seperti Turki dan Dubai) dengan pilihan jadwal yang fleksibel.',
  },
  {
    number: '02',
    title: 'Haji Plus & Wisata Halal',
    description:
      'Layanan pendaftaran Haji Khusus resmi serta paket wisata ramah muslim domestik maupun internasional.',
  },
  {
    number: '03',
    title: 'Pendampingan Menyeluruh',
    description:
      'Mulai dari konsultasi gratis, pengurusan dokumen, pembekalan manasik, hingga pendampingan muthawwif dan tour leader berpengalaman sejak keberangkatan hingga kembali ke Tanah Air.',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'H. Saepunajat Japarudin', role: 'Pimpinan & Pembimbing Ibadah', initials: 'SJ' },
  { name: 'Hj. Ristianti Ratna Aprilia', role: 'Manajemen Cabang Cikarang', initials: 'RA' },
  { name: 'Admin 3', role: 'Layanan Pendaftaran & Dokumen', initials: 'A3' },
  { name: 'Admin 4', role: 'Konsultasi Jamaah & Keberangkatan', initials: 'A4' },
];

export interface PackageFlyer {
  id: string;
  edition: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  priceValue: number;
  priceNote: string;
  duration: string;
  airline: string;
  departureWindow: string;
  hotelMakkah: string;
  hotelMadinah: string;
  image: string;
  alt: string;
  highlights: string[];
  includes: string[];
  itineraryBrief: string[];
}

export const PACKAGE_FLYERS: PackageFlyer[] = [
  {
    id: 'flyer-reguler',
    edition: 'Flyer Paket 01',
    title: 'Paket Umroh Reguler',
    subtitle: 'Hikmat & Harga Hemat · Bimbingan Sesuai Sunnah',
    priceLabel: 'Rp 26.900.000',
    priceValue: 26900000,
    priceNote: 'Per jamaah (Quad) · DP Rp 3.000.000',
    duration: '9 Hari 7 Malam',
    airline: 'Saudia Airlines / Lion Air',
    departureWindow: 'Rutin Setiap Bulan',
    hotelMakkah: 'Setara Bintang 4 (Dekat Pelataran)',
    hotelMadinah: 'Setara Bintang 4 (Area Markaziyah)',
    image: IMAGES.umrohReguler,
    alt: 'Flyer Paket Umroh Reguler Fandiego Travel Cikarang',
    highlights: [
      'Start Jakarta (CGK) bersama pendamping resmi',
      'Bimbingan manasik sebelum keberangkatan di Cikarang',
      'City tour Makkah, Madinah, dan Raudhah terjadwal',
      'Tersedia opsi skema Tabungan Umroh Rp 500.000/bulan',
    ],
    includes: [
      'Tiket pesawat PP kelas ekonomi',
      'Visa umrah resmi & asuransi perjalanan',
      'Hotel Makkah & Madinah sesuai paket',
      'Makan 3x sehari menu Indonesia',
      'Transportasi bus AC selama di Arab Saudi',
      'Air Zamzam 5 liter & perlengkapan ibadah dasar',
    ],
    itineraryBrief: [
      'Hari 1: Kumpul bandara Soekarno-Hatta, terbang menuju Madinah/Jeddah.',
      'Hari 2–4: Ibadah di Masjid Nabawi, ziarah Raudhah & Kota Madinah.',
      'Hari 5–7: Miqat menuju Makkah, pelaksanaan Umrah & perbanyak ibadah.',
      'Hari 8–9: Tawaf Wada, kepulangan menuju Jakarta.',
    ],
  },
  {
    id: 'flyer-plus',
    edition: 'Flyer Paket 02',
    title: 'Paket Umroh Plus',
    subtitle: 'Pilihan Turki (Istanbul) atau Dubai (UAE)',
    priceLabel: 'Rp 33.500.000',
    priceValue: 33500000,
    priceNote: 'Per jamaah (Quad) · DP Rp 3.000.000',
    duration: '12 Hari 10 Malam',
    airline: 'Turkish Airlines / Emirates',
    departureWindow: 'Musim Gugur, Dingin & Libur Sekolah',
    hotelMakkah: 'Setara Bintang 4 / 5',
    hotelMadinah: 'Setara Bintang 4 / 5',
    image: IMAGES.umrohTurki,
    alt: 'Flyer Paket Umroh Plus Turki dan Dubai Fandiego Travel Cikarang',
    highlights: [
      'Pilihan rute Plus Turki (Istanbul & Bursa) atau Plus Dubai & Abu Dhabi',
      'Akomodasi kota wisata bintang 4 strategis & sarapan lengkap',
      'Tour leader berbahasa Indonesia & pemandu lokal berlisensi',
      'Waktu ibadah shalat selalu diprioritaskan sepanjang tur',
    ],
    includes: [
      'Tiket pesawat PP internasional & domestik rute paket',
      'Visa umrah & e-visa Turki/Dubai sesuai rute',
      'Hotel Makkah, Madinah & kota wisata plus',
      'Makan halal 3x sehari sesuai jadwal perjalanan',
      'Tiket masuk objek wisata sejarah utama dalam program',
      'Muthawwif berpengalaman & asuransi perjalanan',
    ],
    itineraryBrief: [
      'Hari 1–3: Penerbangan ke Istanbul / Dubai, wisata jejak Islam & masjid bersejarah.',
      'Hari 4–6: Perjalanan ke Madinah, ibadah di Masjid Nabawi & ziarah.',
      'Hari 7–10: Menuju Makkah, pelaksanaan Umrah & ziarah sekitar Tanah Haram.',
      'Hari 11–12: Tawaf Wada dan penerbangan kembali ke Tanah Air.',
    ],
  },
  {
    id: 'flyer-halal',
    edition: 'Flyer Paket 03',
    title: 'Paket Wisata Halal',
    subtitle: 'Jepang, Eropa Barat & Destinasi Ramah Muslim',
    priceLabel: 'Rp 23.800.000',
    priceValue: 23800000,
    priceNote: 'Per peserta · Harga menyesuaikan musim & negara',
    duration: '7–10 Hari',
    airline: 'Garuda Indonesia / Qatar Airways',
    departureWindow: 'Jadwal Kuartalan Sepanjang Tahun',
    hotelMakkah: 'Hotel Bintang 4 Kota Tujuan (Twin/Double)',
    hotelMadinah: 'Sarapan Ramah Muslim & Lokasi Nyaman',
    image: IMAGES.wisataJepang,
    alt: 'Flyer Paket Wisata Halal Jepang dan Eropa Fandiego Travel Cikarang',
    highlights: [
      'Destinasi unggulan: Jepang (Tokyo–Fuji–Kyoto) & Eropa (Swiss–Paris)',
      'Jaminan restoran halal & menu ramah muslim di setiap kota',
      'Penjadwalan waktu shalat di masjid atau ruang shalat lokal',
      'Cocok untuk keluarga, rombongan majelis taklim, atau korporasi',
    ],
    includes: [
      'Tiket pesawat PP dari Jakarta',
      'Akomodasi hotel berbintang bersih & strategis',
      'Makan pagi, siang, dan malam ramah muslim',
      'Transportasi privat bus pariwisata selama tur',
      'Tour leader pendamping dari Indonesia',
      'Asuransi perjalanan & dokumen panduan wisata',
    ],
    itineraryBrief: [
      'Hari 1–2: Keberangkatan dari Jakarta menuju destinasi wisata halal pilihan.',
      'Hari 3–5: Eksplorasi landmark alam, budaya lokal, serta kunjungan masjid bersejarah.',
      'Hari 6–8: Pengalaman kuliner halal, belanja suvenir & waktu santai keluarga.',
      'Hari Terakhir: Kepulangan ke Bandara Soekarno-Hatta Jakarta.',
    ],
  },
];

export interface DepartureSchedule {
  id: string;
  month: string;
  year: string;
  dateRange: string;
  program: string;
  category: 'Umroh Reguler' | 'Umroh Plus' | 'Wisata Halal';
  airline: string;
  duration: string;
  price: string;
  seatStatus: 'Tersedia' | 'Terbatas' | 'Segera Penuh';
}

export const DEPARTURE_SCHEDULES: DepartureSchedule[] = [
  {
    id: 'd1',
    month: 'Februari',
    year: '2027',
    dateRange: '14–22 Feb 2027',
    program: 'Umroh Reguler Awal Tahun',
    category: 'Umroh Reguler',
    airline: 'Saudia Airlines',
    duration: '9 Hari',
    price: 'Rp 27.500.000',
    seatStatus: 'Tersedia',
  },
  {
    id: 'd2',
    month: 'Februari',
    year: '2027',
    dateRange: '20 Feb–03 Mar 2027',
    program: 'Umroh Plus Turki Musim Dingin',
    category: 'Umroh Plus',
    airline: 'Turkish Airlines',
    duration: '12 Hari',
    price: 'Rp 34.200.000',
    seatStatus: 'Terbatas',
  },
  {
    id: 'd3',
    month: 'Maret',
    year: '2027',
    dateRange: '08–19 Mar 2027',
    program: 'Umroh Awal Ramadan',
    category: 'Umroh Reguler',
    airline: 'Garuda Indonesia',
    duration: '12 Hari',
    price: 'Rp 32.900.000',
    seatStatus: 'Segera Penuh',
  },
  {
    id: 'd4',
    month: 'Maret',
    year: '2027',
    dateRange: '15–21 Mar 2027',
    program: 'Wisata Halal Jepang Musim Semi',
    category: 'Wisata Halal',
    airline: 'Garuda Indonesia',
    duration: '7 Hari',
    price: 'Rp 24.900.000',
    seatStatus: 'Tersedia',
  },
  {
    id: 'd5',
    month: 'April',
    year: '2027',
    dateRange: '10–18 Apr 2027',
    program: 'Umroh Syawal Hemat',
    category: 'Umroh Reguler',
    airline: 'Saudia Airlines',
    duration: '9 Hari',
    price: 'Rp 26.900.000',
    seatStatus: 'Tersedia',
  },
  {
    id: 'd6',
    month: 'April',
    year: '2027',
    dateRange: '18–29 Apr 2027',
    program: 'Umroh Plus Dubai & Abu Dhabi',
    category: 'Umroh Plus',
    airline: 'Emirates',
    duration: '12 Hari',
    price: 'Rp 34.900.000',
    seatStatus: 'Terbatas',
  },
  {
    id: 'd7',
    month: 'Mei',
    year: '2027',
    dateRange: '06–15 Mei 2027',
    program: 'Wisata Halal Eropa (Swiss–Paris)',
    category: 'Wisata Halal',
    airline: 'Qatar Airways',
    duration: '10 Hari',
    price: 'Rp 36.500.000',
    seatStatus: 'Tersedia',
  },
  {
    id: 'd8',
    month: 'Mei',
    year: '2027',
    dateRange: '22–30 Mei 2027',
    program: 'Umroh Reguler Akhir Musim',
    category: 'Umroh Reguler',
    airline: 'Saudia Airlines',
    duration: '9 Hari',
    price: 'Rp 27.200.000',
    seatStatus: 'Tersedia',
  },
  {
    id: 'd9',
    month: 'Juli',
    year: '2027',
    dateRange: '04–15 Jul 2027',
    program: 'Umroh Plus Turki Libur Sekolah',
    category: 'Umroh Plus',
    airline: 'Turkish Airlines',
    duration: '12 Hari',
    price: 'Rp 35.400.000',
    seatStatus: 'Terbatas',
  },
  {
    id: 'd10',
    month: 'Agustus',
    year: '2027',
    dateRange: '12–23 Agu 2027',
    program: 'Umroh Plus Dubai Keluarga',
    category: 'Umroh Plus',
    airline: 'Emirates',
    duration: '12 Hari',
    price: 'Rp 35.200.000',
    seatStatus: 'Tersedia',
  },
];

export interface SubAgent {
  id: string;
  name: string;
  area: string;
  hours: string;
  phoneDisplay: string;
}

export const SUB_AGENTS: SubAgent[] = [
  {
    id: 'agen-1',
    name: 'Sub Agen 1',
    area: 'Serang Baru & Cikarang Selatan',
    hours: 'Senin–Sabtu · 08.30–17.00 WIB',
    phoneDisplay: 'WhatsApp Admin Sub Agen 1',
  },
  {
    id: 'agen-2',
    name: 'Sub Agen 2',
    area: 'Lippo Cikarang & Sekitarnya',
    hours: 'Senin–Sabtu · 08.30–17.00 WIB',
    phoneDisplay: 'WhatsApp Admin Sub Agen 2',
  },
  {
    id: 'agen-3',
    name: 'Sub Agen 3',
    area: 'Cikarang Pusat & Deltamas',
    hours: 'Senin–Sabtu · 09.00–17.00 WIB',
    phoneDisplay: 'WhatsApp Admin Sub Agen 3',
  },
  {
    id: 'agen-4',
    name: 'Sub Agen 4',
    area: 'Cikarang Barat & Cibitung',
    hours: 'Senin–Sabtu · 09.00–17.00 WIB',
    phoneDisplay: 'WhatsApp Admin Sub Agen 4',
  },
  {
    id: 'agen-5',
    name: 'Sub Agen 5',
    area: 'Cikarang Utara & Tambun',
    hours: 'Senin–Sabtu · 08.30–17.00 WIB',
    phoneDisplay: 'WhatsApp Admin Sub Agen 5',
  },
];

export interface TermSection {
  code: string;
  title: string;
  items: string[];
}

export const TERMS_SECTIONS: TermSection[] = [
  {
    code: 'A',
    title: 'Pemesanan & Pembayaran',
    items: [
      'Pemesanan via admin/koordinator PT. Wisata Hati Universal wajib menyerahkan data KTP/Paspor dan pembayaran DP sebesar Rp. 3.000.000/orang.',
      'Apabila belum memiliki paspor boleh melampirkan KTP dan bersedia untuk segera melakukan pembuatan paspor maksimal H + 7 dari tanggal pendaftaran dengan syarat nama di KTP sama dengan Paspor. Jika sudah melakukan pembuatan paspor langsung menginfokan ke admin/koordinator PT Wisata Hati Universal.',
      'Apabila pelunasan tidak dilakukan sesuai dengan persyaratan tersebut di atas, maka jamaah tersebut dapat dianggap telah melakukan pembatalan dan jamaah akan dikenakan biaya pembatalan sesuai dengan ketentuan yang berlaku pada poin pembatalan dan biaya pembatalan.',
      'Dengan melakukan pemesanan & transfer, jamaah menyetujui syarat & ketentuan yang berlaku.',
    ],
  },
  {
    code: 'B',
    title: 'Pembatalan',
    items: [
      'Setelah pendaftaran: sejumlah deposit yang sudah terbayar. H-35: 80%. H-30: 100%. Terhitung dari tanggal keberangkatan dan total biaya keberangkatan.',
      'Ketentuan biaya pembatalan dapat berubah tanpa pemberitahuan sebelumnya, khususnya pada periode atau jenis paket tertentu terkait optional tour sesuai keputusan PT. Wisata Hati Universal.',
      'Biaya pembatalan juga dapat dikenakan kepada jamaah yang pindah jenis paket atau tanggal keberangkatan atas keinginan sendiri.',
      'Perubahan jadwal/reschedule dalam kurun waktu H-35 keberangkatan dikenakan penalty sebesar Rp. 3.000.000/orang.',
    ],
  },
  {
    code: 'C',
    title: 'Deviasi / Perubahan Jadwal',
    items: [
      'Deviasi di luar jadwal perjalanan yang ditentukan PT. Wisata Hati Universal menjadi tanggung jawab jamaah, termasuk tambahan biaya tiket, hotel, dan biaya lainnya.',
      'PT. Wisata Hati Universal tidak menjamin konfirmasi deviasi. Bila sampai batas penerbitan tiket belum terkonfirmasi, jamaah wajib mengikuti jadwal semula.',
      'Pembatalan karena permintaan deviasi yang tidak terpenuhi dikenakan biaya pembatalan sesuai ketentuan.',
      'Bila deviasi telah disetujui maskapai, reservasi awal otomatis dibatalkan dan pengembalian ke jadwal semula tidak dijamin.',
    ],
  },
  {
    code: 'D',
    title: 'Jasa Yang Tidak Terpakai',
    items: [
      'Jamaah tidak dapat menuntut pengembalian uang atas jasa dan fasilitas yang tidak digunakan, termasuk akibat masalah imigrasi, bea cukai, force majeure, kebijakan negara tujuan, atau hal lain di luar kendali PT. Wisata Hati Universal. Hal ini juga berlaku untuk tiket yang pada umumnya tidak memiliki nilai refund.',
    ],
  },
  {
    code: 'E',
    title: 'Harga Tour dan Biaya Tambahan',
    items: [
      'Harga tour, biaya visa, pajak bandara, bahan bakar, dan biaya tambahan penerbangan dapat berubah bila terjadi perubahan nilai valuta asing USD atau kenaikan biaya maskapai, hotel, atau penyedia jasa lainnya.',
    ],
  },
  {
    code: 'F',
    title: 'Tanggung Jawab',
    items: [
      'PT. Wisata Hati Universal berupaya memberi pelayanan terbaik dan bertanggung jawab selama perjalanan, namun bertindak sebagai penghubung penyedia transportasi dan hotel.',
      'PT. Wisata Hati Universal tidak bertanggung jawab atas kecelakaan, kehilangan barang, kelebihan bagasi, penahanan, keterlambatan/perubahan jadwal, pemogokan, force majeure, atau perubahan peraturan pemerintah di luar kuasanya.',
      'Bila jumlah jamaah tidak mencukupi 40 peserta, PT. Wisata Hati Universal berhak membatalkan atau mengganti tanggal keberangkatan dan akan mengembalikan uang muka sesuai ketentuan bila kelompok batal diberangkatkan.',
    ],
  },
  {
    code: 'G',
    title: 'Biaya di Luar Paket',
    items: [
      'Biaya pembuatan paspor, visa, pajak bandara, bea masuk pabean, upgrade room (triple/double/single), kelebihan bagasi, serta pengeluaran pribadi seperti laundry, pay-tv, minibar, dan telepon.',
    ],
  },
  {
    code: 'H',
    title: 'Paspor dan Visa',
    items: [
      'Jamaah wajib menyerahkan salinan paspor saat pembayaran uang muka.',
      'Paspor yang diserahkan harus memiliki masa berlaku sekurang-kurangnya 7 bulan atau lebih sampai peserta tiba kembali ke negara asal.',
      'Jamaah wajib menyerahkan paspor dan persyaratan visa sesuai jadwal. Persetujuan visa sepenuhnya mengikuti ketentuan dan keputusan kedutaan/konsulat yang dapat berubah.',
      'Paket umrah yang tertera berangkat dari Jakarta. PT Wisata Hati Universal tidak bertanggung jawab atas reschedule tiket domestik serta dapat menyesuaikan maskapai, jadwal, perjalanan, atau susunan kota bila diperlukan.',
    ],
  },
];
