export type StockStatus = "fresh" | "soon" | "expired";

export type StockItem = {
  id: string;
  name: string;
  qty: string;
  location: string;
  status: StockStatus;
  /** Teks sisa waktu, mis. "Hari ini", "2 Hari lagi" */
  remaining: string;
  /** Teks tanggal kedaluwarsa */
  exp: string;
  emoji: string;
  /** Catatan kecil di bawah nama (hanya bahan prioritas) */
  badge?: string;
  /** Prioritas masak (toggle) */
  priority: boolean;
};

export const initialStock: StockItem[] = [
  { id: "bayam", name: "Bayam Segar", qty: "2 ikat", location: "Lemari Sayur", status: "soon", remaining: "Habis Hari Ini!", exp: "Disimpan 2 hari lalu", emoji: "🥬", badge: "Hari Ini!", priority: true },
  { id: "telur", name: "Telur Ayam Negeri", qty: "10 Butir", location: "Pantry Kulkas", status: "soon", remaining: "Besok", exp: "Exp: 26 Okt", emoji: "🥚", priority: true },
  { id: "tempe", name: "Tempe Kedelai Segar", qty: "1 Papan", location: "Chiller", status: "soon", remaining: "1 Hari lagi", exp: "Exp: 25 Okt", emoji: "🟫", priority: true },
  { id: "dada-ayam", name: "Daging Dada Ayam", qty: "500 gram", location: "Freezer", status: "fresh", remaining: "4 Hari lagi", exp: "Exp: 28 Okt", emoji: "🍗", priority: false },
  { id: "tomat", name: "Tomat Merah Segar", qty: "4 Butir", location: "Rak Sayur", status: "soon", remaining: "Besok", exp: "Exp: 25 Okt", emoji: "🍅", priority: true },
  { id: "susu", name: "Susu UHT Full Cream", qty: "1 Kotak (950ml)", location: "Kulkas Utama", status: "fresh", remaining: "5 Hari lagi", exp: "Exp: 29 Okt", emoji: "🥛", priority: false },
  { id: "wortel", name: "Wortel Organik", qty: "300 gram", location: "Lemari Sayur", status: "fresh", remaining: "6 Hari lagi", exp: "Exp: 30 Okt", emoji: "🥕", priority: false },
  { id: "tahu", name: "Tahu Sutra Putih", qty: "1 Kotak", location: "Chiller Kulkas", status: "expired", remaining: "Kemarin (23 Okt)", exp: "Tidak disarankan dikonsumsi", emoji: "⬜", badge: "Telah Lewat", priority: false },
  { id: "bawang-putih", name: "Bawang Putih", qty: "5 Siung", location: "Pantry", status: "fresh", remaining: "14 Hari lagi", exp: "Exp: 7 Nov", emoji: "🧄", priority: false },
  { id: "bawang-merah", name: "Bawang Merah", qty: "6 Siung", location: "Pantry", status: "fresh", remaining: "12 Hari lagi", exp: "Exp: 5 Nov", emoji: "🧅", priority: false },
  { id: "cabai", name: "Cabai Merah Keriting", qty: "100 gram", location: "Rak Sayur", status: "fresh", remaining: "5 Hari lagi", exp: "Exp: 29 Okt", emoji: "🌶️", priority: false },
  { id: "brokoli", name: "Brokoli", qty: "1 Kuntum", location: "Lemari Sayur", status: "fresh", remaining: "7 Hari lagi", exp: "Exp: 31 Okt", emoji: "🥦", priority: false },
  { id: "keju", name: "Keju Cheddar", qty: "1 Blok (150gr)", location: "Kulkas Utama", status: "fresh", remaining: "20 Hari lagi", exp: "Exp: 13 Nov", emoji: "🧀", priority: false },
  { id: "nasi", name: "Nasi Putih Dingin", qty: "2 Porsi", location: "Kulkas Utama", status: "fresh", remaining: "3 Hari lagi", exp: "Exp: 27 Okt", emoji: "🍚", priority: false },
  { id: "kecap", name: "Kecap Manis", qty: "1 Botol", location: "Pantry", status: "fresh", remaining: "90 Hari lagi", exp: "Exp: 22 Jan", emoji: "🍶", priority: false },
  { id: "saus-tiram", name: "Saus Tiram", qty: "1 Botol", location: "Pantry", status: "fresh", remaining: "60 Hari lagi", exp: "Exp: 23 Des", emoji: "🫙", priority: false },
  { id: "kemangi", name: "Daun Kemangi", qty: "1 Ikat", location: "Lemari Sayur", status: "fresh", remaining: "4 Hari lagi", exp: "Exp: 28 Okt", emoji: "🌿", priority: false },
  { id: "bawang-bombay", name: "Bawang Bombay", qty: "2 Buah", location: "Rak Sayur", status: "fresh", remaining: "10 Hari lagi", exp: "Exp: 3 Nov", emoji: "🧅", priority: false },
];

export const locations = ["Chiller", "Freezer", "Rak Pantry", "Kulkas Utama", "Lemari Sayur", "Rak Sayur", "Pantry"];

/* ------------------------------------------------------------------ */

export type RecipeIngredient = {
  /** id bahan stok yang cocok (jika ada) */
  stockId?: string;
  name: string;
  /** jumlah untuk 1 porsi */
  perServing: number;
  unit: string;
  note: string;
};

export type RecipeStep = { title: string; minutes: number; text: string };

export type Recipe = {
  slug: string;
  title: string;
  description: string;
  minutes: number;
  servings: number;
  level: string;
  rating: number;
  reviews: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: string[];
  /** Label di atas kartu */
  badge: string;
  badgeTone: "orange" | "green";
  emoji: string;
  gradient: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  tip: string;
};

export const recipes: Recipe[] = [
  {
    slug: "tumis-bayam-telur-orak-arik",
    title: "Tumis Bayam Telur Orak-Arik",
    description:
      "Menu sarapan atau makan siang cepat saji khas rumahan. Sangat cocok untuk anak kos, lezat bernutrisi, dan selesai dalam 12 menit tanpa ribet.",
    minutes: 12, servings: 2, level: "Sangat Mudah", rating: 4.9, reviews: 128,
    kcal: 165, protein: 12, carbs: 8, fat: 7,
    tags: ["Cepat (<20 mnt)", "Hemat", "Vegetarian", "Anak Kos"],
    badge: "Pakai 2 bahan Use Soon", badgeTone: "orange",
    emoji: "🍳", gradient: "from-amber-200 via-yellow-100 to-lime-200",
    ingredients: [
      { stockId: "bayam", name: "Bayam Segar", perServing: 1, unit: "ikat", note: "Kira-kira 250 gram, dipetik daunnya", },
      { stockId: "telur", name: "Telur Ayam", perServing: 1, unit: "butir", note: "Suhu ruang, kocok lepas" },
      { stockId: "bawang-putih", name: "Bawang Putih", perServing: 1.5, unit: "siung", note: "Geprek lalu cincang halus" },
      { stockId: "cabai", name: "Cabai Merah Keriting", perServing: 1, unit: "buah", note: "Iris serong tipis" },
      { name: "Saus Tiram", perServing: 0.5, unit: "sdm", note: "Bisa diganti kecap asin + sedikit gula" },
      { name: "Garam & Kaldu Jamur", perServing: 0.25, unit: "sdt", note: "Secukupnya sesuai selera" },
    ],
    steps: [
      { title: "Persiapan Bahan", minutes: 3, text: "Cuci bersih bayam di air mengalir, petik daun dan batang mudanya, lalu tiriskan hingga kering agar tumisan tidak berair. Iris tipis bawang putih dan cabai merah." },
      { title: "Kocok & Masak Telur", minutes: 2, text: "Panaskan 1 sdm minyak goreng di wajan. Kocok lepas 2 butir telur, tuang ke wajan, buat orak-arik (scramble) hingga matang berbulir harum dan tidak terlalu kering. Sisihkan di tepi wajan atau piring kecil." },
      { title: "Tumis Bumbu Aromatik", minutes: 2, text: "Di wajan yang sama, tambahkan sedikit minyak jika perlu. Tumis irisan bawang putih dan cabai merah keriting sampai wangi dan warnanya mulai kecokelatan." },
      { title: "Masukkan Bayam & Bumbu", minutes: 2, text: "Masukkan daun bayam segar ke dalam wajan. Tambahkan saus tiram, garam, dan kaldu jamur. Besarkan api sedikit dan aduk cepat selama 2 menit hingga bayam layu tapi warnanya tetap hijau cerah." },
      { title: "Campur & Sajikan", minutes: 2, text: "Satukan kembali telur orak-arik ke dalam wajan berisi tumisan bayam, aduk rata selama 30 detik agar bumbu meresap seimbang. Matikan api, angkat, dan sajikan selagi hangat bersama nasi putih!" },
    ],
    tip: "Bayam paling baik dimasak maksimal 2–3 menit dengan api besar agar warnanya tetap hijau cerah dan nutrisinya utuh.",
  },
  {
    slug: "orek-tempe-manis-gurih",
    title: "Orek Tempe Manis Gurih",
    description: "Lauk klasik anak kos: tempe potong dadu yang digoreng setengah kering lalu dimasak dengan kecap dan cabai.",
    minutes: 15, servings: 3, level: "Mudah", rating: 4.7, reviews: 96,
    kcal: 120, protein: 9, carbs: 11, fat: 5,
    tags: ["Cepat (<20 mnt)", "Hemat", "Vegetarian", "Pedas"],
    badge: "Pakai 1 bahan Use Soon", badgeTone: "orange",
    emoji: "🥘", gradient: "from-orange-200 via-amber-100 to-orange-300",
    ingredients: [
      { stockId: "tempe", name: "Tempe Kedelai", perServing: 0.33, unit: "papan", note: "Potong dadu kecil" },
      { stockId: "bawang-merah", name: "Bawang Merah", perServing: 1, unit: "siung", note: "Iris tipis" },
      { stockId: "bawang-putih", name: "Bawang Putih", perServing: 1, unit: "siung", note: "Iris tipis" },
      { stockId: "cabai", name: "Cabai Merah Keriting", perServing: 1, unit: "buah", note: "Iris serong" },
      { stockId: "kecap", name: "Kecap Manis", perServing: 1, unit: "sdm", note: "Sesuaikan manisnya" },
      { name: "Gula Merah", perServing: 0.5, unit: "sdt", note: "Sisir halus" },
    ],
    steps: [
      { title: "Goreng Tempe", minutes: 5, text: "Potong tempe dadu kecil lalu goreng dengan minyak panas hingga kuning keemasan dan agak kering. Angkat dan tiriskan." },
      { title: "Tumis Bumbu", minutes: 3, text: "Tumis bawang merah, bawang putih, dan cabai hingga layu dan harum." },
      { title: "Campur & Masak", minutes: 5, text: "Masukkan tempe, kecap manis, gula merah, dan sedikit air. Aduk rata, masak hingga bumbu meresap dan agak mengering." },
    ],
    tip: "Goreng tempe dengan api sedang agar renyah di luar tetapi tidak gosong.",
  },
  {
    slug: "sup-sayur-ayam-bening-hangat",
    title: "Sup Sayur Ayam Bening Hangat",
    description: "Sup bening dengan wortel, kentang, dan suwiran ayam. Hangat, ringan, dan cocok untuk seluruh keluarga.",
    minutes: 23, servings: 4, level: "Mudah", rating: 4.8, reviews: 154,
    kcal: 219, protein: 21, carbs: 15, fat: 8,
    tags: ["Ramah Anak Kos", "Rendah Kalori", "Tanpa Gorengan"],
    badge: "Semua bahan tersedia", badgeTone: "green",
    emoji: "🍲", gradient: "from-rose-100 via-orange-50 to-amber-100",
    ingredients: [
      { stockId: "dada-ayam", name: "Daging Dada Ayam", perServing: 75, unit: "gram", note: "Potong dadu" },
      { stockId: "wortel", name: "Wortel Organik", perServing: 50, unit: "gram", note: "Potong tipis" },
      { stockId: "bawang-putih", name: "Bawang Putih", perServing: 1, unit: "siung", note: "Geprek" },
      { stockId: "bawang-bombay", name: "Bawang Bombay", perServing: 0.25, unit: "buah", note: "Iris" },
      { name: "Air / Kaldu", perServing: 250, unit: "ml", note: "Gunakan kaldu jika ada" },
    ],
    steps: [
      { title: "Rebus Ayam", minutes: 10, text: "Rebus ayam bersama bawang putih geprek hingga matang dan kaldunya keluar." },
      { title: "Masukkan Sayur", minutes: 8, text: "Masukkan wortel dan bawang bombay, masak hingga empuk." },
      { title: "Bumbui & Sajikan", minutes: 5, text: "Bumbui dengan garam, merica, dan sedikit kaldu bubuk. Koreksi rasa dan sajikan hangat." },
    ],
    tip: "Buang busa yang muncul saat merebus ayam agar kuah tetap bening.",
  },
  {
    slug: "omelet-tomat-keju-lembut",
    title: "Omelet Tomat Keju Lembut",
    description: "Omelet lembut isi tomat dan keju leleh. Selesai dalam 10 menit.",
    minutes: 10, servings: 1, level: "Sangat Mudah", rating: 4.6, reviews: 82,
    kcal: 185, protein: 13, carbs: 5, fat: 12,
    tags: ["Cepat (<20 mnt)", "Vegetarian", "Tinggi Protein"],
    badge: "Pakai 2 bahan Use Soon", badgeTone: "orange",
    emoji: "🍅", gradient: "from-yellow-200 via-amber-100 to-red-200",
    ingredients: [
      { stockId: "telur", name: "Telur Ayam", perServing: 2, unit: "butir", note: "Kocok lepas" },
      { stockId: "tomat", name: "Tomat Merah", perServing: 0.5, unit: "butir", note: "Cincang kasar" },
      { stockId: "keju", name: "Keju Cheddar", perServing: 20, unit: "gram", note: "Parut" },
      { stockId: "susu", name: "Susu UHT", perServing: 1, unit: "sdm", note: "Agar telur lebih lembut" },
    ],
    steps: [
      { title: "Siapkan Adonan", minutes: 2, text: "Kocok telur dengan susu, garam, dan sedikit merica." },
      { title: "Masak Omelet", minutes: 5, text: "Tuang ke wajan anti lengket bermentega, masak dengan api kecil hingga bagian bawah set." },
      { title: "Isi & Lipat", minutes: 3, text: "Taburkan tomat dan keju, lipat omelet menjadi dua, tunggu keju meleleh lalu sajikan." },
    ],
    tip: "Gunakan api kecil agar omelet tidak kering dan tetap lembut.",
  },
  {
    slug: "tumis-tahu-tempe-saus-tiram",
    title: "Tumis Tahu Tempe Saus Tiram",
    description: "Tumisan tahu dan tempe dengan bumbu saus tiram, gurih dan cepat dimasak.",
    minutes: 12, servings: 2, level: "Mudah", rating: 4.5, reviews: 73,
    kcal: 175, protein: 14, carbs: 12, fat: 8,
    tags: ["Cepat (<20 mnt)", "Hemat", "Vegetarian"],
    badge: "Pakai 2 bahan Use Soon", badgeTone: "orange",
    emoji: "🍛", gradient: "from-amber-300 via-orange-200 to-red-200",
    ingredients: [
      { stockId: "tempe", name: "Tempe Kedelai", perServing: 0.5, unit: "papan", note: "Potong dadu" },
      { stockId: "tomat", name: "Tomat Merah", perServing: 1, unit: "butir", note: "Potong dadu" },
      { stockId: "bawang-putih", name: "Bawang Putih", perServing: 1, unit: "siung", note: "Cincang" },
      { stockId: "saus-tiram", name: "Saus Tiram", perServing: 1, unit: "sdm", note: "Sesuai selera" },
      { stockId: "cabai", name: "Cabai Merah Keriting", perServing: 1, unit: "buah", note: "Iris" },
    ],
    steps: [
      { title: "Goreng Tempe", minutes: 4, text: "Goreng tempe hingga kuning keemasan, tiriskan." },
      { title: "Tumis Bumbu", minutes: 3, text: "Tumis bawang putih dan cabai, masukkan tomat sampai agak layu." },
      { title: "Campur", minutes: 5, text: "Masukkan tempe dan saus tiram dengan sedikit air, aduk rata hingga bumbu meresap." },
    ],
    tip: "Tambahkan sedikit air agar bumbu membentuk saus yang melapisi tempe.",
  },
  {
    slug: "ayam-suwir-pedas-kemangi",
    title: "Ayam Suwir Pedas Kemangi",
    description: "Ayam suwir bumbu pedas dengan harum daun kemangi segar.",
    minutes: 25, servings: 3, level: "Sedang", rating: 4.8, reviews: 110,
    kcal: 225, protein: 24, carbs: 6, fat: 11,
    tags: ["Pedas", "Tinggi Protein"],
    badge: "Bahan sebagian tersedia", badgeTone: "green",
    emoji: "🌶️", gradient: "from-red-200 via-orange-100 to-lime-200",
    ingredients: [
      { stockId: "dada-ayam", name: "Daging Dada Ayam", perServing: 100, unit: "gram", note: "Rebus lalu suwir" },
      { stockId: "kemangi", name: "Daun Kemangi", perServing: 0.33, unit: "ikat", note: "Petik daunnya" },
      { stockId: "cabai", name: "Cabai Merah Keriting", perServing: 3, unit: "buah", note: "Haluskan kasar" },
      { stockId: "bawang-merah", name: "Bawang Merah", perServing: 2, unit: "siung", note: "Haluskan" },
      { stockId: "bawang-putih", name: "Bawang Putih", perServing: 1, unit: "siung", note: "Haluskan" },
      { name: "Serai & Daun Jeruk", perServing: 1, unit: "set", note: "Memarkan serai" },
    ],
    steps: [
      { title: "Rebus & Suwir Ayam", minutes: 10, text: "Rebus ayam hingga matang, tiriskan, lalu suwir-suwir." },
      { title: "Tumis Bumbu", minutes: 8, text: "Tumis bumbu halus bersama serai dan daun jeruk hingga harum dan matang." },
      { title: "Campur", minutes: 5, text: "Masukkan ayam suwir, aduk rata, beri sedikit air dan masak hingga bumbu meresap." },
      { title: "Tambahkan Kemangi", minutes: 2, text: "Matikan api, masukkan kemangi dan aduk sebentar agar harumnya keluar." },
    ],
    tip: "Masukkan kemangi terakhir setelah api mati agar aromanya tidak hilang.",
  },
];

export const recipeFilters = ["Semua Resep", "Hemat", "Cepat (<20 mnt)", "Vegetarian", "Pedas", "Tanpa Gorengan", "Tinggi Protein"];

export function getRecipe(slug: string) {
  return recipes.find((r) => r.slug === slug);
}

export const landingRecipes = [
  { title: "Sup Sayur Ayam Hangat", desc: "Gunakan dada ayam fillet & sisa wortel segarmu.", minutes: 18, rating: 4.8, badge: "Pakai 2 bahan Use Soon", emoji: "🍲", gradient: "from-rose-100 via-orange-50 to-amber-100" },
  { title: "Tumis Brokoli Saus Tiram", desc: "Solusi cepat anak kos dengan brokoli dan bumbu sederhana.", minutes: 12, rating: 4.8, badge: "Pakai 1 bahan Use Soon", emoji: "🥦", gradient: "from-lime-200 via-emerald-100 to-green-300" },
];
