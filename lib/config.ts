/**
 * Semua data undangan ada di sini. Ubah di satu tempat, tampilan ikut berubah.
 * Bagian bertanda TODO belum dikonfirmasi dan perlu dicek.
 */
export const invitation = {
  initials: "G & F",
  couple: "Gea & Fitrah",
  bride: "Gea Awaliatunnisa",
  groom: "Muhamad Fitrah Ramadhan",
  hashtag: "#GeamenemukanFitrah-nya",
  hashtags: ["#GeamenemukanFitrah-nya", "#FitrahmenemukanGea-nya"],

  // Tanggal 24-12-2026 dari desain amplop. Jam acara 08.00 sampai 12.00 WIB (sudah dikonfirmasi).
  // Hitung mundur menuju jam mulai.
  eventDateTime: "2026-12-24T08:00:00+07:00",
  eventEndTime: "2026-12-24T12:00:00+07:00",
  timeZone: "Asia/Jakarta",
  timeZoneLabel: "WIB",

  musicSrc: "/audio/satu-shaf-di-belakangku.mp3",

  verse: {
    arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    source: "QS. Ar-Rum: 21",
  },

  story:
    "Terkadang, kisah terindah berawal dari sesuatu yang sederhana — sebuah pertemuan, percakapan, dan dua hati yang perlahan menemukan jalannya satu sama lain. Yang awalnya merupakan dua perjalanan berbeda, kini menjadi satu cerita yang dipenuhi tawa, momen-momen kecil, dan begitu banyak kenangan. Dalam setiap perjalanan, kami belajar untuk saling memilih, bertumbuh bersama, dan percaya bahwa beberapa pertemuan memang ditakdirkan untuk menjadi sebuah kisah selamanya. Kini, dengan hati yang penuh syukur, kami membuka babak baru — bersama.",

  location: {
    name: "Saung Karuhun",
    address: "Jalan Sakerta Timur, Desa Sakerta Timur, Kecamatan Darma, Kabupaten Kuningan, Jawa Barat",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Saung+Karuhun+Desa+Sakerta+Timur",
  },

  homeAddresses: [
    {
      label: "Gea House",
      address: "Blok rebo rt 04 rw 05 desa Cikijing kec, Cikijing, kab.majalengka CIKIJING, KAB. MAJALENGKA, JAWA BARAT, ID 45466",
    },
    {
      label: "Fitrah House",
      address: "Kampung Kupu, rt.03 rw.04 Jalan Masjid Lama, Rangkapan Jaya, Pancoranmas, Depok (BELAKANG PS MASSANDI) PANCORAN MAS, KOTA DEPOK, JAWA BARAT, ID 16435",
    },
  ],

  gift: {
    note: "Kehadiran dan doa kalian adalah hadiah terindah bagi kami. Namun, jika ingin berbagi tanda kasih, kalian dapat mengirimkannya ke alamat rumah kami atau melalui rekening di bawah ini. Setiap perhatian begitu berarti bagi kami.",
    accounts: [
      { bank: "BSI", number: "7263800456", display: "726 380 0456", holder: "Gea Awaliatunnisa" },
      { bank: "BCA", number: "7152255775", display: "715 225 5775", holder: "M. Fitrah Ramadhan" },
    ],
  },

};
