/**
 * Semua data undangan ada di sini. Ubah di satu tempat, tampilan ikut berubah.
 * Bagian bertanda TODO belum dikonfirmasi dan perlu dicek.
 */
export const invitation = {
  initials: "G & F",
  couple: "Gea & Fitrah",
  bride: "Gea Awaliatunnisa",
  groom: "M. Fitrah Ramadhan",
  parents: { bride: "Bapak Gunawan & Ibu Rosalina", groom: "Alm. Bapak Pendi & Ibu Yanih" },
  schedule: [
    { name: "Akad", time: "08.00 - 09.00 WIB" },
    { name: "Resepsi", time: "10.00 - 12.00 WIB" },
  ],
  hashtags: ["#GeamenemukanFitrah-nya", "#FitrahmenemukanGea-nya"],

  // Hitung mundur menuju akad: 24 Desember 2026, 08.00 WIB. Jadwal lengkap ada di `schedule`.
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

  gift: {
    note: "Kehadiran dan doa kalian adalah hadiah terindah bagi kami. Namun, jika ingin berbagi tanda kasih, kalian dapat mengirimkannya ke alamat rumah kami atau melalui rekening di bawah ini. Setiap perhatian begitu berarti bagi kami.",
    // Tampilan kartu adalah gambar dari desain; nomor ini dipakai tombol "Salin no. rekening".
    // TODO: pastikan nomor dan nama pemilik sudah benar (dibaca dari desain Canva).
    accounts: [
      { bank: "BSI", number: "7263800456", display: "726 380 0456", holder: "Gea Awaliatunnisa" },
      { bank: "BCA", number: "7152255775", display: "715 225 5775", holder: "M. Fitrah Ramadhan" },
    ],
  },

  // Urutan mengikuti desain: label "Gea house" berisi alamat di Majalengka, "Fitrah house" berisi alamat di Depok.
  // TODO: pastikan label dan alamatnya tidak tertukar.
  addresses: [
    { owner: "Gea house", text: "Blok rebo rt 04 rw 05 desa cikijing kec, cikijing, kab.majalengka CIKIJING, KAB. MAJALENGKA, JAWA BARAT, ID 45466" },
    { owner: "Fitrah house", text: "Kampung Kupu, rt.03 rw.04 Jalan Masjid Lama, Rangkapan Jaya, Pancoranmas, Depok (BELAKANG PS MASSANDI) PANCORAN MAS, KOTA DEPOK, JAWA BARAT, ID 16435" },
  ],

};
