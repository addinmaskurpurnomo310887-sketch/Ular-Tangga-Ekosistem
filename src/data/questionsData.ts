import { CellQuestion } from '../types/game';
import { CHALLENGE_CELLS } from './boardConfig';

export const QUESTIONS_DATA: CellQuestion[] = [
  {
    cellNumber: 1,
    question: "Apa yang dimaksud dengan rantai makanan?",
    options: [
      "Peristiwa makan dan dimakan antar makhluk hidup dengan urutan tertentu",
      "Kumpulan hewan yang tinggal bersama dalam satu kandang",
      "Proses bernapas tumbuhan di malam hari",
      "Hubungan manusia dengan hewan peliharaan"
    ],
    correctIndex: 0,
    explanation: "Rantai makanan adalah proses perpindahan energi makanan melalui peristiwa makan dan dimakan antara makhluk hidup dalam urutan tertentu, dimulai dari produsen hingga pengurai.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Urutan makan dan dimakan untuk aliran energi",
    animalIcon: "🌾"
  },
  {
    cellNumber: 2,
    question: "Sebutkan 2 contoh produsen dalam ekosistem!",
    options: [
      "Kelinci dan Serigala",
      "Padi dan Rumput",
      "Katak dan Belalang",
      "Cacing dan Jamur"
    ],
    correctIndex: 1,
    explanation: "Produsen adalah makhluk hidup yang mampu membuat makanannya sendiri (autotrof) melalui fotosintesis, seperti tanaman padi, rumput, lumut, dan fitoplankton.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Tumbuhan hijau berklorofil yang melakukan fotosintesis",
    animalIcon: "🌱"
  },
  {
    cellNumber: 3,
    question: "⭐ TANTANGAN: Apa sumber energi utama bagi seluruh kehidupan di dalam ekosistem bumi?",
    options: [
      "Matahari",
      "Batu Bara",
      "Air Hujan",
      "Angin"
    ],
    correctIndex: 0,
    explanation: "Matahari adalah sumber energi utama bagi seluruh ekosistem di bumi. Tumbuhan hijau menangkap cahaya matahari untuk fotosintesis dan menghasilkan energi bagi rantai makanan.",
    isChallenge: true,
    ecosystem: "umum",
    hint: "Bintang besar di tata surya yang memancarkan cahaya dan panas",
    animalIcon: "☀️"
  },
  {
    cellNumber: 4,
    question: "Apa yang dimakan oleh belalang di ekosistem sawah?",
    options: [
      "Daging katak",
      "Daun padi / tumbuhan hijau",
      "Ikan kecil",
      "Tanah dan batu"
    ],
    correctIndex: 1,
    explanation: "Belalang adalah hewan herbivora yang menjadi konsumen tingkat I. Belalang memakan daun-daunan tumbuhan seperti daun padi.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Belalang tergolong hewan pemakan tumbuhan (herbivora)",
    animalIcon: "🦗"
  },
  {
    cellNumber: 5,
    question: "Sebutkan 2 contoh konsumen tingkat III (Karnivora Puncak)!",
    options: [
      "Ulat dan Kelinci",
      "Burung Elang dan Singa",
      "Padi dan Pohon Beringin",
      "Kambing dan Sapi"
    ],
    correctIndex: 1,
    explanation: "Konsumen tingkat III atau puncak adalah karnivora besar yang memakan konsumen tingkat II, seperti burung elang, harimau, singa, atau hiu.",
    isChallenge: false,
    ecosystem: "hutan",
    hint: "Pemangsa puncak yang berada di puncak piramida makanan",
    animalIcon: "🦅"
  },
  {
    cellNumber: 6,
    question: "Apa perbedaan antara konsumen dan pengurai (dekomposer)?",
    options: [
      "Konsumen memakan organisme lain, sedangkan pengurai menguraikan bangkai & sisa organik",
      "Konsumen menghasilkan makanan sendiri, pengurai tidak butuh energi",
      "Konsumen hanya tumbuhan, pengurai hanya hewan darat",
      "Tidak ada perbedaan sama sekali"
    ],
    correctIndex: 0,
    explanation: "Konsumen memperoleh energi dengan memakan makhluk hidup lain. Sedangkan pengurai (jamur, bakteri) menguraikan zat organik dari bangkai atau kotoran menjadi unsur hara tanah.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Konsumen menelan/memakan, pengurai membusukkan bahan sisa",
    animalIcon: "🍄"
  },
  {
    cellNumber: 7,
    question: "Jelaskan fungsi jaring-jaring makanan dalam menjaga ekosistem!",
    options: [
      "Menyediakan alternatif pilihan makanan sehingga ekosistem tetap seimbang dan stabil",
      "Membuat hewan kelaparan karena makanan habis",
      "Menghilangkan semua tumbuhan di alam",
      "Membuat predator punah dengan cepat"
    ],
    correctIndex: 0,
    explanation: "Jaring-jaring makanan yang terdiri dari banyak rantai makanan yang saling berhubungan memberikan banyak pilihan makanan bagi predator, sehingga kepunahan satu spesies tidak langsung meruntuhkan seluruh ekosistem.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Jaring laba-laba hubungan makan yang lebih lentur dan stabil",
    animalIcon: "🕸️"
  },
  {
    cellNumber: 8,
    question: "Apa yang dimaksud dengan ekosistem?",
    options: [
      "Hubungan timbal balik antara makhluk hidup (biotik) dengan lingkungannya (abiotik)",
      "Sekelompok hewan sejenis yang tinggal di satu pulau",
      "Tempat penjualan tanaman hias dan bibit bunga",
      "Kumpulan sangkar burung di kebun binatang"
    ],
    correctIndex: 0,
    explanation: "Ekosistem adalah kesatuan fungsional antara komunitas makhluk hidup (biotik) dan lingkungan fisik tak hidup (abiotik) yang saling berinteraksi dan mempengaruhi.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Interaksi biotik (hidup) dan abiotik (alam tak hidup)",
    animalIcon: "🌍"
  },
  {
    cellNumber: 9,
    question: "Apa yang terjadi jika salah satu organisme dalam rantai makanan mendadak hilang?",
    options: [
      "Keseimbangan rantai makanan terganggu dan populasi organisme lain berubah drastis",
      "Semua hewan langsung menjadi pemakan tumbuhan",
      "Tidak ada pengaruh apapun pada hewan lain",
      "Matahari berhenti bersinar"
    ],
    correctIndex: 0,
    explanation: "Jika salah satu organisme hilang, pemangsanya akan kekurangan makanan dan populasinya menurun, sementara makanannya (mangsanya) akan melonjak tak terkendali.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Keseimbangan ekosistem terganggu seperti efek domino",
    animalIcon: "⚖️"
  },
  {
    cellNumber: 10,
    question: "Apa yang dimaksud dengan habitat?",
    options: [
      "Tempat alami suatu makhluk hidup tinggal, berkembang biak, dan mencari makan",
      "Alat untuk mengukur kecepatan lari hewan",
      "Makanan kesukaan singa di savana",
      "Jenis penyakit yang menyerang tumbuhan"
    ],
    correctIndex: 0,
    explanation: "Habitat adalah tempat atau lingkungan alami tempat organisme atau populasi makhluk hidup tinggal, tumbuh, dan memperoleh makanan serta berlindung.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Rumah atau lingkungan tempat hidup alami suatu makhluk",
    animalIcon: "🏡"
  },
  {
    cellNumber: 11,
    question: "Manakah yang termasuk komponen abiotik dalam ekosistem?",
    options: [
      "Tanah, air, udara, dan cahaya matahari",
      "Cacing, bakteri, dan jamur",
      "Rumput, padi, dan pohon mangga",
      "Ular, tikus, dan burung elang"
    ],
    correctIndex: 0,
    explanation: "Komponen abiotik adalah benda-benda tak hidup dalam ekosistem seperti air, tanah, udara, sinar matahari, suhu, dan kelembapan.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Benda tak hidup yang mendukung kehidupan",
    animalIcon: "💧"
  },
  {
    cellNumber: 12,
    question: "Apa akibatnya jika jumlah produsen (tumbuhan) di alam berkurang drastis?",
    options: [
      "Konsumen I (herbivora) kelaparan, berujung menurunnya seluruh populasi konsumen di atasnya",
      "Konsumen I akan bertambah gemuk dan berlipat ganda",
      "Udara menjadi semakin segar dan kaya oksigen",
      "Predator puncak menjadi bertambah banyak"
    ],
    correctIndex: 0,
    explanation: "Produsen adalah dasar piramida energi dan penghasil oksigen. Jika produsen berkurang drastis, herbivora akan mati kelaparan, dan karnivora pun akan kehilangan mangsa.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Produsen adalah penyuplai energi pertama untuk semua hewan",
    animalIcon: "🥀"
  },
  {
    cellNumber: 13,
    question: "Sebutkan 3 contoh konsumen di ekosistem laut!",
    options: [
      "Ikan badut, hiu, dan paus pembunuh",
      "Padi, jagung, dan ubi jalar",
      "Kucing, anjing, dan ayam",
      "Teratai, eceng gondok, dan kangkung"
    ],
    correctIndex: 0,
    explanation: "Di ekosistem laut, ikan-ikan kecil, cumi-cumi, penyu, ikan badut, hiu, dan paus merupakan contoh konsumen dari berbagai tingkatan trofik.",
    isChallenge: false,
    ecosystem: "laut",
    hint: "Makhluk hidup berenang di perairan laut",
    animalIcon: "🦈"
  },
  {
    cellNumber: 14,
    question: "Apa yang dimakan oleh rusa di ekosistem hutan?",
    options: [
      "Rumput, tunas muda, dan daun pohon",
      "Daging kelinci dan tikus",
      "Ikan dan kepiting",
      "Serangga beracun"
    ],
    correctIndex: 0,
    explanation: "Rusa adalah hewan herbivora murni. Makanannya berupa rumput, dedaunan, tunas muda tanaman, dan buah-buahan yang jatuh di hutan.",
    isChallenge: false,
    ecosystem: "hutan",
    hint: "Rusa memiliki gigi geraham untuk mengunyah tanaman",
    animalIcon: "🦌"
  },
  {
    cellNumber: 15,
    question: "Bagaimana energi matahari diubah menjadi energi kimia oleh tumbuhan?",
    options: [
      "Melalui proses fotosintesis menghasilkan glukosa/gula dan oksigen",
      "Melalui pembakaran batang pohon",
      "Dengan menyerap air tanah tanpa sinar matahari",
      "Dengan memakan serangga kecil di malam hari"
    ],
    correctIndex: 0,
    explanation: "Klorofil pada daun tumbuhan menangkap energi cahaya matahari, mengubah air (H2O) dan karbon dioksida (CO2) menjadi energi kimia dalam bentuk glukosa serta melepaskan oksigen (O2).",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Proses pembuatan makanan tumbuhan menggunakan klorofil",
    animalIcon: "🍃"
  },
  {
    cellNumber: 16,
    question: "Sebutkan 2 contoh konsumen tingkat II di ekosistem hutan!",
    options: [
      "Musang dan Burung Hantu",
      "Gajah dan Jerapah",
      "Pohon Jati dan Lumut",
      "Cacing tanah dan Bakteri"
    ],
    correctIndex: 0,
    explanation: "Konsumen tingkat II di hutan adalah karnivora atau omnivora kecil/menengah yang memakan konsumen herbivora, contohnya musang, rubah, burung hantu, dan ular hutan.",
    isChallenge: false,
    ecosystem: "hutan",
    hint: "Hewan pemakan serangga/herbivora kecil di hutan",
    animalIcon: "🦉"
  },
  {
    cellNumber: 17,
    question: "Jika semua ikan di laut mati akibat pencemaran limbah, apa yang akan terjadi?",
    options: [
      "Fitoplankton meledak tak terkendali, hewan pemangsa ikan mati kelaparan, dan ekosistem laut runtuh",
      "Air laut langsung berubah menjadi tawar dan jernih",
      "Burung pemakan ikan akan bertambah banyak",
      "Penyu akan berubah menjadi pemakan daging mamalia"
    ],
    correctIndex: 0,
    explanation: "Ikan memegang peran krusial sebagai konsumen perantara dan pengendali alga. Kematian massal ikan akan memutus rantai makanan bagi pemangsa puncak seperti hiu, anjing laut, dan burung laut.",
    isChallenge: false,
    ecosystem: "laut",
    hint: "Rantai makanan terputus di tengah-tengah secara masif",
    animalIcon: "🐟"
  },
  {
    cellNumber: 18,
    question: "Apa peran utama tumbuhan dalam rantai makanan?",
    options: [
      "Sebagai produsen penghasil sumber makanan dan oksigen bagi makhluk lain",
      "Sebagai konsumen pemakan bangkai",
      "Sebagai pemangsa puncak",
      "Sebagai pengurai utama di dalam tanah"
    ],
    correctIndex: 0,
    explanation: "Tumbuhan berperan sebagai produsen karena dapat mensintesis makanannya sendiri dan menjadi fondasi energi makanan bagi seluruh konsumen di tingkat atasnya.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Makhluk hidup autotrof pembuat makanan pertama",
    animalIcon: "🌳"
  },
  {
    cellNumber: 19,
    question: "⭐ TANTANGAN: Sebutkan 3 organisme yang hidup dan berinteraksi di ekosistem kolam!",
    options: [
      "Teratai, Ikan Mujair, dan Katak",
      "Unta, Kaktus, dan Kalajengking",
      "Pohon Cemara, Beruang Kutub, dan Singa",
      "Jagung, Sapi, dan Kuda"
    ],
    correctIndex: 0,
    explanation: "Ekosistem kolam adalah perairan air tawar tenang. Di sana hidup produsen seperti tanaman teratai atau alga, konsumen air seperti ikan mujair, dan amfibi seperti katak.",
    isChallenge: true,
    ecosystem: "kolam",
    hint: "Perairan air tawar yang tenang dengan tumbuhan air dan amfibi",
    animalIcon: "🪷"
  },
  {
    cellNumber: 20,
    question: "Apa yang dimaksud dengan ekosistem sawah?",
    options: [
      "Ekosistem buatan manusia berupa lahan basah yang ditanami padi dan dihuni berbagai biota",
      "Ekosistem air asin yang sangat dalam di tengah samudera",
      "Daerah padang pasir yang sangat gersang dan tandus",
      "Gua bawah tanah yang gelap tanpa cahaya matahari"
    ],
    correctIndex: 0,
    explanation: "Ekosistem sawah adalah contoh ekosistem buatan (agroekosistem) yang sengaja dikelola manusia untuk menanam padi, di mana terdapat interaksi biotik seperti padi, tikus, belalang, katak, ular, dan burung.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Lahan berlumpur tempat petani menanam padi",
    animalIcon: "🌾"
  },
  {
    cellNumber: 21,
    question: "Mengapa produsen selalu berada di tingkat trofik pertama?",
    options: [
      "Karena produsen satu-satunya yang mampu mengubah energi matahari menjadi energi makanan",
      "Karena ukuran produsen selalu paling besar di hutan",
      "Karena produsen dapat berjalan paling cepat",
      "Karena produsen memakan semua jenis hewan"
    ],
    correctIndex: 0,
    explanation: "Tingkat trofik I selalu diisi produsen karena hanya organisme autotrof yang dapat mengikat energi radiasi matahari menjadi energi kimia yang bisa dimanfaatkan makhluk hidup lain.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Sumber awal masuknya energi ke dunia makhluk hidup",
    animalIcon: "🌿"
  },
  {
    cellNumber: 22,
    question: "Sebutkan 3 contoh konsumen tingkat I (Herbivora) di darat!",
    options: [
      "Kambing, Kelinci, dan Ulat",
      "Harimau, Serigala, dan Elang",
      "Kucing, Anjing, dan Singa",
      "Ular, Buaya, dan Hiu"
    ],
    correctIndex: 0,
    explanation: "Konsumen tingkat I adalah hewan herbivora yang langsung memakan tumbuhan produsen, contohnya kambing, kelinci, ulat, belalang, dan sapi.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Hewan pemakan rumput atau dedaunan hijau",
    animalIcon: "🐇"
  },
  {
    cellNumber: 23,
    question: "Apa perbedaan rantai makanan dan jaring-jaring makanan?",
    options: [
      "Rantai makanan jalurnya lurus satu arah, sedangkan jaring-jaring makanan kumpulan rantai makanan yang saling terhubung",
      "Rantai makanan ada di air, jaring makanan hanya ada di darat",
      "Rantai makanan tidak ada produsen, jaring makanan tidak ada predator",
      "Keduanya sama persis tanpa perbedaan apapun"
    ],
    correctIndex: 0,
    explanation: "Rantai makanan menggambarkan satu jalur linear makan dan dimakan. Jaring-jaring makanan merupakan jalinan gabungan dari berbagai rantai makanan yang saling silang dalam satu ekosistem.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Satu jalur lurus vs jaring bercabang banyak",
    animalIcon: "🕸️"
  },
  {
    cellNumber: 24,
    question: "Apa akibat jika populasi tikus di sawah meningkat sangat pesat?",
    options: [
      "Tanaman padi rusak dimakan tikus sehingga petani mengalami gagal panen",
      "Petani menjadi senang karena padinya makin subur",
      "Semua belalang sawah langsung berubah jadi kupu-kupu",
      "Air sawah menjadi kering seketika"
    ],
    correctIndex: 0,
    explanation: "Tikus adalah hama pemakan padi. Ledakan populasi tikus (biasanya karena predator alaminya seperti ular atau burung hantu diburu) akan menyebabkan kerusakan hebat pada tanaman padi.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Hama pengerat tanaman pangan yang merugikan panen",
    animalIcon: "🐀"
  },
  {
    cellNumber: 25,
    question: "⭐ TANTANGAN: Sebutkan 3 contoh organisme pengurai (dekomposer)!",
    options: [
      "Bakteri pengurai, Jamur, dan Cacing tanah (detritivor)",
      "Elang, Harimau, dan Komodo",
      "Jagung, Padi, dan Pohon Pinus",
      "Kuda, Zebra, dan Jerapah"
    ],
    correctIndex: 0,
    explanation: "Organisme pengurai meliputi bakteri saprofit dan jamur dekomposer yang memecah bahan organik, dibantu detritivor seperti cacing tanah yang menghancurkan serasah.",
    isChallenge: true,
    ecosystem: "umum",
    hint: "Jasik renik mikroskopis dan jamur di tanah lapuk",
    animalIcon: "🪱"
  },
  {
    cellNumber: 26,
    question: "Apa fungsi energi cahaya matahari bagi tumbuhan hijau?",
    options: [
      "Sebagai sumber energi untuk melangsungkan proses fotosintesis",
      "Untuk menghangatkan tubuh agar bisa berlari kencang",
      "Untuk menarik perhatian hewan pemangsa",
      "Untuk membuat akar tumbuhan mencengkeram tanah lebih erat"
    ],
    correctIndex: 0,
    explanation: "Cahaya matahari diserap oleh pigmen klorofil pada kloroplas untuk memecah molekul air dan mengikat karbon dioksida menjadi karbohidrat (fotosintesis).",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Bahan bakar energi pembuatan makanan hijau daun",
    animalIcon: "☀️"
  },
  {
    cellNumber: 27,
    question: "Apa yang dimakan oleh rusa di habitat hutan?",
    options: [
      "Rumput, daun, semak belukar, dan buah hutan",
      "Daging rubah dan ular",
      "Ikan paus dan anjing laut",
      "Batu kerikil dan pasir"
    ],
    correctIndex: 0,
    explanation: "Rusa memiliki sistem pencernaan ruminansia untuk mencerna serat selulosa tanaman berupa dedaunan dan rumput.",
    isChallenge: false,
    ecosystem: "hutan",
    hint: "Rusa adalah satwa pemamah biak yang damai",
    animalIcon: "🦌"
  },
  {
    cellNumber: 28,
    question: "Apa yang dimaksud dengan jaring-jaring makanan?",
    options: [
      "Sekumpulan rantai makanan yang saling tumpang tindih dan berhubungan dalam suatu ekosistem",
      "Jaring yang dipasang nelayan untuk menangkap udang di tepi pantai",
      "Rantai besi yang digunakan untuk mengikat makanan hewan buas",
      "Hubungan persahabatan antar hewan peliharaan di rumah"
    ],
    correctIndex: 0,
    explanation: "Jaring-jaring makanan adalah representasi realistis dari berbagai rantai makanan yang saling silang karena sebagian besar hewan memakan lebih dari satu jenis organisme.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Diagram jejaring banyak rantai makanan yang menyatu",
    animalIcon: "🕸️"
  },
  {
    cellNumber: 29,
    question: "Apa yang dimakan oleh hiu di ekosistem perairan laut?",
    options: [
      "Ikan berukuran sedang, anjing laut, dan cumi-cumi",
      "Lumut batu dan rumput laut saja",
      "Biji jagung dan buah kelapa",
      "Serbuk sari bunga bakau"
    ],
    correctIndex: 0,
    explanation: "Hiu adalah predator karnivora tingkat tinggi di laut. Hiu memangsa berbagai jenis ikan, pari, mamalia laut kecil, dan moluska seperti cumi-cumi.",
    isChallenge: false,
    ecosystem: "laut",
    hint: "Predator bergigi tajam pemakan hewan laut",
    animalIcon: "🦈"
  },
  {
    cellNumber: 30,
    question: "Apa yang dimaksud dengan predator dalam suatu ekosistem?",
    options: [
      "Hewan pemangsa yang berburu dan memakan hewan lain (mangsanya)",
      "Tumbuhan yang menghasilkan madu paling manis",
      "Hewan yang hanya memakan buah-buahan busuk",
      "Cacing yang hidup di dalam lumpur tanpa berburu"
    ],
    correctIndex: 0,
    explanation: "Predator adalah organisme pemangsa yang menangkap, membunuh, dan memakan organisme lain (mangsa/prey) untuk bertahan hidup.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Hewan pemburu yang memangsa hewan lain",
    animalIcon: "🐆"
  },
  {
    cellNumber: 31,
    question: "Jika ular sawah mati terkena racun pestisida berlebihan, apa dampaknya pada burung elang?",
    options: [
      "Populasi elang menurun karena kehilangan salah satu sumber makanan utamanya",
      "Burung elang akan bertelur sepuluh kali lebih banyak",
      "Burung elang berubah menjadi pemakan batang padi",
      "Burung elang tidak terpengaruh sama sekali"
    ],
    correctIndex: 0,
    explanation: "Burung elang adalah pemangsa puncak yang memangsa ular. Jika ular musnah, elang akan kekurangan mangsa dan populasinya terancam menurun atau berpindah tempat.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Pemangsa di atasnya akan kekurangan pasokan mangsa",
    animalIcon: "🐍"
  },
  {
    cellNumber: 32,
    question: "⭐ TANTANGAN: Jelaskan perbedaan utama antara ekosistem darat dan ekosistem perairan!",
    options: [
      "Ekosistem darat didominasi daratan berudara bebas, perairan didominasi air tawar atau laut",
      "Ekosistem darat tidak butuh sinar matahari, perairan sangat panas",
      "Di ekosistem perairan tidak ada tumbuhan sama sekali",
      "Ekosistem darat hanya dihuni hewan terbang"
    ],
    correctIndex: 0,
    explanation: "Ekosistem darat (terestrial) memiliki medium udara dan tanah dengan variasi suhu harian besar, sedangkan ekosistem perairan (akuatik) bermedium air yang menopang kehidupan dengan kadar oksigen terlarut.",
    isChallenge: true,
    ecosystem: "umum",
    hint: "Perbedaan medium hidup: daratan tanah vs perairan",
    animalIcon: "🏞️"
  },
  {
    cellNumber: 33,
    question: "Apa yang dimakan oleh ular di ekosistem sawah?",
    options: [
      "Tikus sawah dan katak",
      "Biji gabah padi",
      "Rumput gajah",
      "Lumpur sawah"
    ],
    correctIndex: 0,
    explanation: "Ular sawah adalah karnivora (konsumen tingkat II atau III) yang memangsa tikus sawah, katak, kadal, dan burung kecil.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Ular memangsa hewan pengerat dan amfibi di sawah",
    animalIcon: "🐍"
  },
  {
    cellNumber: 34,
    question: "Apa yang dimakan oleh katak di ekosistem sawah dan kolam?",
    options: [
      "Serangga seperti belalang, nyamuk, dan lalat",
      "Buah mangga dan pepaya",
      "Ikan paus dan lumba-lumba",
      "Daging sapi cincang"
    ],
    correctIndex: 0,
    explanation: "Katak dewasa adalah hewan insektivora (pemakan serangga). Katak menjulurkan lidahnya yang lengket untuk menangkap belalang, nyamuk, dan serangga lainnya.",
    isChallenge: false,
    ecosystem: "kolam",
    hint: "Lidah lengket katak sigap menangkap serangga kecil",
    animalIcon: "🐸"
  },
  {
    cellNumber: 35,
    question: "Sebutkan urutan rantai makanan yang benar di ekosistem hutan!",
    options: [
      "Rumput / Tumbuhan → Rusa → Harimau → Pengurai (Jamur)",
      "Harimau → Rusa → Rumput → Jamur",
      "Jamur → Harimau → Rusa → Rumput",
      "Rusa → Rumput → Harimau → Elang"
    ],
    correctIndex: 0,
    explanation: "Rantai makanan dimulai dari produsen (rumput), dimakan konsumen I herbivora (rusa), dimakan konsumen II/III karnivora (harimau), dan saat mati diuraikan pengurai (jamur).",
    isChallenge: false,
    ecosystem: "hutan",
    hint: "Dimulai dari tanaman hijau menuju pemangsa lalu diurai",
    animalIcon: "🌲"
  },
  {
    cellNumber: 36,
    question: "Apa yang terjadi jika terjadi pencemaran air limbah berbahaya di ekosistem kolam?",
    options: [
      "Kadar oksigen turun drastis, ikan & katak mati, dan keseimbangan kolam rusak",
      "Air kolam menjadi minuman yang sangat menyehatkan",
      "Ikan di kolam menjadi berukuran raksasa dalam 1 hari",
      "Teratai berbunga emas berkilauan"
    ],
    correctIndex: 0,
    explanation: "Limbah beracun merusak kualitas air, mengurangi oksigen terlarut (hipoksia), dan membunuh produsen (fitoplankton/tanaman) serta ikan dan hewan air lainnya.",
    isChallenge: false,
    ecosystem: "kolam",
    hint: "Racun di air mematikan makhluk hidup yang bernapas di air",
    animalIcon: "⚠️"
  },
  {
    cellNumber: 37,
    question: "Mengapa tumbuhan hijau disebut sebagai produsen dalam ekosistem?",
    options: [
      "Karena mampu membuat makanannya sendiri melalui fotosintesis dengan klorofil",
      "Karena tumbuhan bisa menghasilkan pupuk kandang secara alami",
      "Karena tumbuhan bertubuh paling tinggi di dunia",
      "Karena tumbuhan selalu dibeli di pasar"
    ],
    correctIndex: 0,
    explanation: "Tumbuhan hijau memiliki zat klorofil yang mampu menangkap cahaya matahari untuk mengubah CO2 dan H2O menjadi karbohidrat (glukosa). Oleh karena itu disebut autotrof/produsen.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Kemampuan ajaib menghasilkan makanan sendiri",
    animalIcon: "🌱"
  },
  {
    cellNumber: 38,
    question: "⭐ TANTANGAN: Jelaskan tingkatan trofik: Konsumen I, Konsumen II, dan Konsumen III!",
    options: [
      "Konsumen I pemakan produsen (herbivora), Konsumen II pemakan konsumen I, Konsumen III pemangsa puncak",
      "Konsumen I memasak di dapur, Konsumen II menjual, Konsumen III membeli",
      "Konsumen I pohon, Konsumen II air, Konsumen III batu",
      "Ketiganya adalah jenis pupuk tanaman"
    ],
    correctIndex: 0,
    explanation: "Tingkat trofik II adalah Konsumen I (herbivora memakan tumbuhan), trofik III adalah Konsumen II (karnivora/omnivora memakan herbivora), dan trofik IV adalah Konsumen III/Puncak (memakan karnivora lain).",
    isChallenge: true,
    ecosystem: "umum",
    hint: "Tingkatan piramida makan dari pemakan daun hingga pemangsa puncak",
    animalIcon: "📊"
  },
  {
    cellNumber: 39,
    question: "Sebutkan 2 contoh interaksi simbiosis mutualisme (saling menguntungkan)!",
    options: [
      "Lebah dengan Bunga, dan Burung Jalak dengan Kerbau",
      "Benalu pada Pohon Mangga, dan Nyamuk pada Manusia",
      "Singa memangsa Rusa di padang rumput",
      "Kucing mengejar Tikus di dapur"
    ],
    correctIndex: 0,
    explanation: "Mutualisme saling menguntungkan: Lebah mendapat nektar dan membantu penyerbukan bunga; burung jalak memakan kutu di punggung kerbau sehingga kerbau bebas parasit dan jalak kenyang.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Kedua pihak sama-sama tersenyum bahagia dan untung",
    animalIcon: "🐝"
  },
  {
    cellNumber: 40,
    question: "⭐ TANTANGAN: Buat contoh rantai makanan di ekosistem laut lepas!",
    options: [
      "Fitoplankton → Zooplankton → Ikan Kecil → Ikan Tuna → Ikan Hiu",
      "Padi → Belalang → Katak → Ular → Elang",
      "Rumput → Sapi → Harimau → Lumut",
      "Kangkung → Ulat → Ayam → Musang"
    ],
    correctIndex: 0,
    explanation: "Di laut, fitoplankton (produsen mikroskopis) dimakan zooplankton (konsumen I), dimakan ikan kecil (konsumen II), dimakan ikan sedang/tuna (konsumen III), dan dimakan hiu (konsumen puncak).",
    isChallenge: true,
    ecosystem: "laut",
    hint: "Mulai dari plankton renik hingga hiu samudera",
    animalIcon: "🌊"
  },
  {
    cellNumber: 41,
    question: "Apa peran penting pengurai (dekomposer) bagi kelangsungan ekosistem tanah?",
    options: [
      "Mengubah zat organik bangkai menjadi humus dan mineral hara untuk diserap tanaman",
      "Membuat tanah menjadi keras seperti semen jalan",
      "Memakan batu bara untuk membuat intan",
      "Menyerap air hujan sampai sumur mengering"
    ],
    correctIndex: 0,
    explanation: "Pengurai menguraikan protein, karbohidrat, dan mineral dari organisme mati menjadi senyawa anorganik sederhana (hara) yang kembali menyuburkan tanah untuk tumbuhan.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Mendaur ulang bahan mati menjadi nutrisi penyubur tanah",
    animalIcon: "🍄"
  },
  {
    cellNumber: 42,
    question: "⭐ TANTANGAN: Sebutkan 3 contoh konsumen yang ada dalam ekosistem sawah!",
    options: [
      "Belalang, Katak, dan Ular Sawah",
      "Paus, Lumba-lumba, dan Penyu",
      "Zebra, Jerapah, dan Singa",
      "Pohon Jati, Lumut, dan Paku Air"
    ],
    correctIndex: 0,
    explanation: "Di ekosistem sawah, konsumen I adalah belalang/tikus/wereng, konsumen II adalah katak/burung pemakan serangga, dan konsumen III adalah ular sawah atau elang tikus.",
    isChallenge: true,
    ecosystem: "sawah",
    hint: "Hewan-hewan yang akrab kita temui di pematang sawah",
    animalIcon: "🌾"
  },
  {
    cellNumber: 43,
    question: "Apa yang terjadi jika populasi tumbuhan di hutan mengalami kebakaran hebat?",
    options: [
      "Hewan herbivora kehilangan makanan dan tempat tinggal, rantai makanan rusak",
      "Semua hewan langsung dapat terbang ke langit",
      "Suhu hutan menjadi sangat dingin bersalju",
      "Hutan langsung menjadi laut dalam"
    ],
    correctIndex: 0,
    explanation: "Kebakaran hutan memusnahkan produsen dan habitat. Hewan herbivora terancam mati kelaparan atau mengungsi, yang memicu kepunahan hewan karnivora di sekitarnya.",
    isChallenge: false,
    ecosystem: "hutan",
    hint: "Hilangnya sumber pangan primer dan tempat tinggal hewan",
    animalIcon: "🔥"
  },
  {
    cellNumber: 44,
    question: "Sebutkan 2 contoh interaksi makhluk hidup dalam bentuk predasi!",
    options: [
      "Kucing memangsa tikus, dan Burung elang menyambar ular",
      "Ikan hiu berenang bersama ikan remora",
      "Anggrek menempel di batang pohon mangga",
      "Kupu-kupu mengisap madu bunga mawar"
    ],
    correctIndex: 0,
    explanation: "Predasi adalah hubungan antara mangsa dan pemangsa (predator), di mana satu organisme memburu dan memakan organisme lain untuk bertahan hidup.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Hubungan berburu antara pemangsa dan mangsanya",
    animalIcon: "🦅"
  },
  {
    cellNumber: 45,
    question: "Mengapa energi matahari disebut sebagai sumber energi pertama dalam rantai makanan?",
    options: [
      "Karena hanya energi matahari yang dapat diserap tumbuhan untuk membuat makanan di bumi",
      "Karena matahari paling dekat dengan bumi dibanding bulan",
      "Karena matahari menyinari hewan saat tidur",
      "Karena hewan karnivora berjemur di siang hari"
    ],
    correctIndex: 0,
    explanation: "Aliran energi pada biosfer bumi berawal dari radiasi foton matahari yang dikonversi menjadi energi kimia oleh produsen melalui fotosintesis, lalu dialirkan ke seluruh tingkatan trofik.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Gerbang utama masuknya energi kehidupan ke bumi",
    animalIcon: "☀️"
  },
  {
    cellNumber: 46,
    question: "Apa yang terjadi jika tumbuhan dikonsumsi oleh herbivora secara seimbang?",
    options: [
      "Aliran energi berjalan lancar dan populasi tumbuhan tetap dapat beregenerasi",
      "Tumbuhan di seluruh bumi akan punah dalam seminggu",
      "Herbivora akan berubah menjadi pemakan daging",
      "Matahari tidak lagi menyinari bumi"
    ],
    correctIndex: 0,
    explanation: "Konsumsi seimbang memungkinkan pemangkasan alami tunas yang merangsang pertumbuhan baru, sekaligus mengalirkan energi ke herbivora tanpa merusak daya dukung lingkungan.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Keseimbangan alam yang harmonis dan lestari",
    animalIcon: "🌱"
  },
  {
    cellNumber: 47,
    question: "Sebutkan 2 contoh hewan pemakan segala (omnivora)!",
    options: [
      "Ayam dan Bebek (memakan biji-bijian dan cacing)",
      "Sapi dan Kerbau (hanya memakan rumput)",
      "Harimau dan Singa (hanya memakan daging)",
      "Ular kobra dan Elang laut"
    ],
    correctIndex: 0,
    explanation: "Omnivora adalah organisme yang memakan tumbuhan sekaligus hewan lain. Contohnya ayam, bebek, monyet, tikus, beruang, dan manusia.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Bisa melahap tumbuhan maupun hewan kecil",
    animalIcon: "🐔"
  },
  {
    cellNumber: 48,
    question: "Sebutkan 3 organisme yang termasuk konsumen tingkat III (Puncak) di ekosistem darat!",
    options: [
      "Burung Elang, Harimau Sumatera, dan Singa",
      "Kelinci, Kambing, dan Kuda",
      "Rumput gajah, Bambu, dan Rotan",
      "Cacing tanah, Rayap, dan Semut"
    ],
    correctIndex: 0,
    explanation: "Konsumen tingkat puncak di darat adalah predator karnivora besar seperti elang, harimau, singa, dan serigala yang jarang memiliki predator alami.",
    isChallenge: false,
    ecosystem: "hutan",
    hint: "Raja pemangsa yang berada di posisi teratas rantai makanan",
    animalIcon: "🐯"
  },
  {
    cellNumber: 49,
    question: "Mengapa jaring-jaring makanan membuat ekosistem lebih tahan terhadap gangguan?",
    options: [
      "Karena jika satu jenis mangsa berkurang, pemangsa memiliki alternatif makanan lain",
      "Karena jaring-jaring makanan membuat hewan tidak butuh tidur",
      "Karena semua hewan menjadi kebal terhadap segala racun",
      "Karena jaring-jaring makanan dapat menyaring air hujan"
    ],
    correctIndex: 0,
    explanation: "Keanekaragaman interaksi trofik menyediakan redundansi biologis. Jika populasi kelinci menurun, elang dapat memangsa tikus atau tupai, menjaga ekosistem tetap seimbang.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Banyak pilihan alternatif makanan mencegah keruntuhan",
    animalIcon: "🕸️"
  },
  {
    cellNumber: 50,
    question: "⭐ TANTANGAN: Apa yang terjadi jika burung elang di sawah punah karena diburu liar?",
    options: [
      "Populasi ular melonjak tinggi, atau jika ular ikut habis tikus merajalela merusak padi",
      "Padi langsung berbuah sepuluh kali lebih cepat",
      "Petani tidak perlu lagi menyiram sawah",
      "Katak sawah akan belajar terbang seperti burung"
    ],
    correctIndex: 0,
    explanation: "Punahnya predator puncak melepaskan kontrol populasi pada konsumen tingkat bawahnya (trophic cascade), memicu ledakan hama tikus atau gangguan rantai makanan sawah.",
    isChallenge: true,
    ecosystem: "sawah",
    hint: "Hilangnya pemangsa pengendali memicu ledakan populasi mangsa",
    animalIcon: "🦅"
  },
  {
    cellNumber: 51,
    question: "Jika pemburu liar menembak habis burung elang dan ular, apa yang akan menimpa tanaman petani?",
    options: [
      "Serangan hama tikus melonjak drastis dan menyebabkan gagal panen total",
      "Tanaman padi menjadi tahan terhadap segala cuaca buruk",
      "Beras yang dihasilkan menjadi manis seperti gula",
      "Sawah menjadi bebas dari semua jenis serangga"
    ],
    correctIndex: 0,
    explanation: "Ular dan elang adalah pengendali alami hama tikus. Tanpa kedua predator ini, populasi tikus meledak tak terkendali dan memakan habis batang serta bulir padi petani.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Musnahnya musuh alami tikus membuat hama merajalela",
    animalIcon: "⚠️"
  },
  {
    cellNumber: 52,
    question: "Apa yang terjadi pada populasi tikus jika jumlah ular di sawah berkurang drastis?",
    options: [
      "Populasi tikus akan melonjak bertambah banyak",
      "Populasi tikus akan berkurang dan punah",
      "Tikus akan berubah menjadi pemakan daging ular",
      "Tikus tidak akan lagi memakan padi"
    ],
    correctIndex: 0,
    explanation: "Ular adalah pemangsa utama tikus di sawah. Jika populasi ular berkurang, tikus tidak lagi memiliki pemburu alami sehingga jumlahnya melonjak pesat.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Sedikit pemangsa berarti mangsa berkembang biak bebas",
    animalIcon: "🐀"
  },
  {
    cellNumber: 53,
    question: "Apa perbedaan mendasar antara produsen dan konsumen dalam memperoleh makanan?",
    options: [
      "Produsen membuat makanan sendiri (autotrof), konsumen memakan makhluk hidup lain (heterotrof)",
      "Produsen hanya hidup di air, konsumen hanya hidup di gunung",
      "Produsen bergerak bebas, konsumen diam membeku",
      "Produsen bernapas dengan insang, konsumen dengan daun"
    ],
    correctIndex: 0,
    explanation: "Produsen (autotrof) mensintesis zat organik sendiri dari bahan anorganik dengan bantuan sinar matahari. Konsumen (heterotrof) tidak bisa berfotosintesis sehingga memakan organisme lain.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Autotrof (membuat sendiri) vs Heterotrof (memakan yang lain)",
    animalIcon: "🌱"
  },
  {
    cellNumber: 54,
    question: "Sebutkan 2 contoh rantai makanan di ekosistem laut!",
    options: [
      "Fitoplankton → Ikan Kecil → Hiu, dan Rumput Laut → Penyu → Hiu",
      "Padi → Belalang → Katak, dan Rumput → Sapi → Manusia",
      "Jagung → Ayam → Musang, dan Daun → Ulat → Burung",
      "Kaktus → Unta → Singa, dan Semak → Rusa → Serigala"
    ],
    correctIndex: 0,
    explanation: "Di ekosistem perairan asin laut, contoh rantai makanan berbasis pelagis (fitoplankton → zooplankton/ikan kecil → predator) dan bentik (rumput laut → penyu/ikan herbivora → predator).",
    isChallenge: false,
    ecosystem: "laut",
    hint: "Aliran makan di perairan asin samudera",
    animalIcon: "🌊"
  },
  {
    cellNumber: 55,
    question: "Apa yang dimaksud dengan keseimbangan ekosistem?",
    options: [
      "Kondisi ketika komponen biotik dan abiotik berada dalam porsi seimbang dan harmonis",
      "Kondisi ketika semua hewan di hutan memiliki berat badan yang sama persis",
      "Kondisi saat bumi tidak berputar mengelilingi matahari",
      "Kondisi ketika tidak ada satu pun hewan yang boleh bergerak"
    ],
    correctIndex: 0,
    explanation: "Keseimbangan ekosistem (homeostasis) terjadi saat jumlah produsen, konsumen, dan pengurai proporsional, serta faktor lingkungan mendukung kelangsungan siklus materi dan energi tanpa gangguan fatal.",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Harmoni kehidupan di mana semua komponen saling menopang",
    animalIcon: "⚖️"
  },
  {
    cellNumber: 56,
    question: "Jika populasi belalang meningkat sangat pesat di sawah, apa dampaknya terhadap tanaman padi?",
    options: [
      "Daun tanaman padi habis rusak dimakan belalang hingga terancam gagal panen",
      "Tanaman padi menghasilkan beras lebih wangi dan pulen",
      "Tanaman padi tumbuh menjadi pohon kelapa tinggi",
      "Padi terlindungi dari sinar matahari terik"
    ],
    correctIndex: 0,
    explanation: "Belalang adalah herbivora pemakan dedaunan. Ledakan populasi belalang akan menghabiskan daun padi tempat terjadinya fotosintesis, membuat tanaman padi meranggas dan mati.",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Daun-daun padi tempat fotosintesis akan berlubang dan gundul",
    animalIcon: "🦗"
  },
  {
    cellNumber: 57,
    question: "⭐ TANTANGAN: Apa yang akan terjadi jika semua tumbuhan produsen di bumi mendadak mati musnah?",
    options: [
      "Semua hewan herbivora dan karnivora akan mati kelaparan, pasokan oksigen habis, dan kehidupan bumi musnah",
      "Hewan-hewan akan meminum air laut saja untuk bertahan hidup selamanya",
      "Bumi akan menjadi sangat terang benderang sepanjang masa",
      "Hewan-hewan akan belajar membuat makanan sendiri dari batu"
    ],
    correctIndex: 0,
    explanation: "Tumbuhan adalah pondasi seluruh kehidupan di bumi: penyedia oksigen melalui fotosintesis dan produsen makanan utama. Tanpa produsen, seluruh konsumen dan pengurai pasti akan musnah.",
    isChallenge: true,
    ecosystem: "umum",
    hint: "Runtuhnya fondasi energi dan oksigen bagi seluruh kehidupan",
    animalIcon: "🥀"
  },
  {
    cellNumber: 58,
    question: "Sebutkan 3 contoh konsumen tingkat II dalam ekosistem sawah!",
    options: [
      "Katak sawah, Burung pemakan serangga, dan Kadal sawah",
      "Kerbau, Sapi, dan Kuda pacu",
      "Padi, Jagung, dan Kedelai",
      "Cacing tanah, Jamur kuping, dan Lumut hati"
    ],
    correctIndex: 0,
    explanation: "Konsumen tingkat II di sawah adalah karnivora pemakan serangga hama, seperti katak sawah, kadal, dan burung pemakan serangga (burung prenjak atau burung layang-layang).",
    isChallenge: false,
    ecosystem: "sawah",
    hint: "Hewan pemangsa belalang, ulat, dan serangga di sawah",
    animalIcon: "🐸"
  },
  {
    cellNumber: 59,
    question: "Apa itu rantai makanan perumput dan rantai makanan detritus?",
    options: [
      "Perumput diawali dari tumbuhan hijau hidup; Detritus diawali dari sisa organik/bangkai yang membusuk",
      "Perumput ada di pasar rumput, detritus ada di apotek",
      "Keduanya hanya terjadi di dasar laut tanpa oksigen",
      "Perumput dimakan dinosaurus, detritus dimakan robot"
    ],
    correctIndex: 0,
    explanation: "Rantai makanan perumput (grazing food chain) bermula dari produsen hijau hidup (rumput → belalang → katak). Rantai makanan detritus (detrital food chain) bermula dari serasah/bangkai (daun gugur → cacing → ayam).",
    isChallenge: false,
    ecosystem: "umum",
    hint: "Tumbuhan hidup segar vs remah-remah bangkai organik",
    animalIcon: "🍂"
  },
  {
    cellNumber: 60,
    question: "⭐ TANTANGAN PUNCAK FINISH: Manakah susunan jaring-jaring makanan ekosistem darat yang paling lengkap dan harmonis?",
    options: [
      "Matahari → Tumbuhan Padi → (Belalang & Tikus) → (Katak & Ular) → Burung Elang → Pengurai Jamur/Bakteri",
      "Burung Elang → Rumput → Katak → Ular → Matahari",
      "Pengurai → Burung Elang → Singa → Padi → Matahari",
      "Batu → Air → Udara → Tanah → Api"
    ],
    correctIndex: 0,
    explanation: "Selamat! Energi matahari ditangkap produsen (padi), mengalir ke herbivora (belalang, tikus), lalu ke karnivora (katak, ular), lalu ke predator puncak (elang), dan saat elang mati diuraikan oleh pengurai (bakteri/jamur) kembali menjadi hara tanah!",
    isChallenge: true,
    ecosystem: "umum",
    hint: "Aliran sempurna dari cahaya matahari, produsen, konsumen, hingga pengurai",
    animalIcon: "🏆"
  }
];

export function getQuestionByCell(cellNumber: number): CellQuestion {
  const found = QUESTIONS_DATA.find(q => q.cellNumber === cellNumber);
  if (found) return found;
  return QUESTIONS_DATA[0];
}
