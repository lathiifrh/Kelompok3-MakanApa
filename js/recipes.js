/* ==========================================================
   MakanApa? — data resep + logika pencocokan dengan stok.
   Ganti gambar dengan mengubah field `img` (URL atau file di /assets).
   ========================================================== */
(function () {
    'use strict';
    const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

    // Bahan: { key, qty, unit, name, note, optional }. `key` dicocokkan dengan stok (lihat common.js).
    const RECIPES = [
        {
            id: 'tumis-bayam-telur-orak-arik',
            title: 'Tumis Bayam Telur Orak-Arik',
            blurb: 'Menu sarapan atau makan siang cepat saji khas rumahan. Sangat cocok untuk anak kos, lezat, bernutrisi, dan selesai dalam 12 menit tanpa ribet.',
            img: U('photo-1482049016688-2d3e1b311543'),
            time: 12, servings: 2, level: 'Sangat Mudah', rating: 4.9, reviews: 128,
            kcal: 165, protein: 12, carbs: 8, fat: 7,
            nutriLabels: { kcal: 'Energi Cukup', protein: 'Tinggi Protein', carbs: 'Rendah Karbo', fat: 'Omega & Lemak Baik' },
            healthNote: 'Kaya kandungan zat besi & vitamin A alami dari bayam segar untuk daya tahan tubuh anak kost & keluarga.',
            tags: ['hemat', 'vegetarian', 'tanpagoreng'],
            ingredients: [
                { key: 'bayam', qty: 2, unit: 'ikat', name: 'Bayam Segar', note: 'Kira-kira 250 gram, dipetik daunnya' },
                { key: 'telur', qty: 2, unit: 'butir', name: 'Telur Ayam', note: 'Kocok lepas dengan sejumput garam' },
                { key: 'bawangputih', qty: 3, unit: 'siung', name: 'Bawang Putih', note: 'Geprek lalu cincang halus' },
                { key: 'cabaimerah', qty: 2, unit: 'buah', name: 'Cabai Merah Keriting', note: 'Iris serong tipis' },
                { key: 'saustiram', qty: 1, unit: 'sdt', name: 'Saus Tiram', note: 'Bisa diganti 1 sdt kecap manis' },
                { key: 'kaldu', qty: 0.5, unit: 'sdt', name: 'Garam & Kaldu Jamur', note: 'Secukupnya, cicipi dulu' },
                { key: 'minyak', qty: 1, unit: 'sdm', name: 'Minyak Goreng', note: 'Untuk menumis' }
            ],
            steps: [
                { title: 'Persiapan Bahan', min: 2, text: 'Cuci bersih bayam di air mengalir, petik daun dan batang mudanya, lalu tiriskan hingga tidak berair. Iris tipis bawang putih dan cabai merah.' },
                { title: 'Kocok & Masak Telur', min: 2, text: 'Panaskan 1 sdm minyak di wajan. Kocok lepas telur, tuang ke wajan, lalu buat orak-arik hingga matang berbuih harum dan tidak terlalu kering. Sisihkan di piring.' },
                { title: 'Tumis Bumbu Aromatik', min: 2, text: 'Di wajan yang sama, tambahkan sedikit minyak jika perlu. Tumis irisan bawang putih dan cabai merah hingga harum dan mulai keemasan.' },
                { title: 'Masukkan Bayam & Bumbu', min: 3, text: 'Masukkan daun bayam segar ke wajan. Tambahkan saus tiram, garam, dan kaldu jamur. Besarkan api dan aduk cepat selama 2 menit hingga layu tetapi warnanya tetap hijau cerah.' },
                { title: 'Campur & Sajikan', min: 3, text: 'Masukkan kembali telur orak-arik, aduk rata sekitar 30 detik agar bumbu meresap. Matikan api, angkat, dan sajikan hangat bersama nasi putih.' }
            ],
            tip: { title: 'Tips Anti Layu', text: 'Bayam paling baik dimasak maksimal 2–3 menit dengan api besar agar tetap hijau cerah dan nutrisinya utuh.' }
        },
        {
            id: 'orek-tempe-manis-gurih',
            title: 'Orek Tempe Manis Gurih',
            blurb: 'Klasik warung nasi yang selalu bikin nambah. Tempe dipotong kecil, digoreng setengah kering, lalu dimasak bersama kecap dan bumbu iris.',
            img: U('photo-1504674900247-0877df9cc836'),
            time: 15, servings: 2, level: 'Mudah', rating: 4.7, reviews: 96,
            kcal: 180, protein: 11, carbs: 14, fat: 9,
            nutriLabels: { kcal: 'Energi Cukup', protein: 'Protein Nabati', carbs: 'Karbo Sedang', fat: 'Lemak Baik' },
            healthNote: 'Tempe kaya probiotik alami dan protein nabati yang ramah di kantong.',
            tags: ['hemat', 'vegetarian', 'pedas'],
            ingredients: [
                { key: 'tempe', qty: 1, unit: 'papan', name: 'Tempe Kedelai', note: 'Potong dadu kecil atau korek-korek' },
                { key: 'bawangputih', qty: 2, unit: 'siung', name: 'Bawang Putih', note: 'Iris tipis' },
                { key: 'bawangmerah', qty: 3, unit: 'siung', name: 'Bawang Merah', note: 'Iris tipis' },
                { key: 'cabaimerah', qty: 2, unit: 'buah', name: 'Cabai Merah Keriting', note: 'Iris serong' },
                { key: 'kecap', qty: 2, unit: 'sdm', name: 'Kecap Manis', note: 'Sesuai selera manis' },
                { key: 'daunsalam', qty: 2, unit: 'lembar', name: 'Daun Salam', note: 'Memarkan sedikit' },
                { key: 'minyak', qty: 3, unit: 'sdm', name: 'Minyak Goreng', note: 'Untuk menggoreng dan menumis' },
                { key: 'kaldu', qty: 0.5, unit: 'sdt', name: 'Garam & Kaldu Jamur', note: 'Secukupnya' }
            ],
            steps: [
                { title: 'Potong Tempe', min: 2, text: 'Potong tempe menjadi dadu kecil atau iris korek api. Iris bawang putih, bawang merah, dan cabai.' },
                { title: 'Goreng Setengah Kering', min: 5, text: 'Goreng tempe dengan minyak panas api sedang hingga kecokelatan dan agak kering. Angkat dan tiriskan.' },
                { title: 'Tumis Bumbu', min: 4, text: 'Sisakan 1 sdm minyak. Tumis bawang putih, bawang merah, cabai, dan daun salam hingga layu dan harum.' },
                { title: 'Campur & Masak', min: 4, text: 'Masukkan tempe, kecap manis, dan kaldu. Aduk rata di api kecil hingga bumbu meresap dan agak mengering. Koreksi rasa lalu sajikan.' }
            ],
            tip: { title: 'Biar Renyah', text: 'Goreng tempe di api sedang. Api terlalu besar membuat luarnya gosong sementara dalamnya masih lembek.' }
        },
        {
            id: 'sup-sayur-ayam-bening-hangat',
            title: 'Sup Sayur Ayam Bening Hangat',
            blurb: 'Sup bening ringan yang menghangatkan badan. Pas untuk makan keluarga dan menghabiskan sayur yang sudah mendekati batas simpan.',
            img: U('photo-1547592180-85f173990554'),
            time: 20, servings: 4, level: 'Mudah', rating: 4.8, reviews: 211,
            kcal: 210, protein: 22, carbs: 12, fat: 8,
            nutriLabels: { kcal: 'Energi Cukup', protein: 'Tinggi Protein', carbs: 'Rendah Karbo', fat: 'Rendah Lemak' },
            healthNote: 'Kuah bening kaya cairan dan serat dari sayuran segar, enak untuk menu malam.',
            tags: ['tanpagoreng', 'protein'],
            ingredients: [
                { key: 'ayam', qty: 250, unit: 'gram', name: 'Daging Dada Ayam', note: 'Potong dadu sedang' },
                { key: 'wortel', qty: 150, unit: 'gram', name: 'Wortel', note: 'Potong setengah bulan' },
                { key: 'tomat', qty: 1, unit: 'buah', name: 'Tomat Merah', note: 'Belah menjadi 4 bagian' },
                { key: 'bayam', qty: 1, unit: 'ikat', name: 'Bayam Segar', note: 'Petik daunnya' },
                { key: 'bawangputih', qty: 3, unit: 'siung', name: 'Bawang Putih', note: 'Geprek' },
                { key: 'bawangmerah', qty: 2, unit: 'siung', name: 'Bawang Merah', note: 'Iris tipis' },
                { key: 'kaldu', qty: 1, unit: 'sdt', name: 'Garam & Kaldu Jamur', note: 'Sesuai selera' }
            ],
            steps: [
                { title: 'Siapkan Bahan', min: 3, text: 'Potong ayam, wortel, dan tomat. Petik daun bayam. Geprek bawang putih dan iris tipis bawang merah.' },
                { title: 'Rebus Kaldu Ayam', min: 8, text: 'Didihkan 1 liter air bersama bawang putih dan bawang merah. Masukkan ayam dan masak hingga matang dan kuahnya mengeluarkan aroma gurih.' },
                { title: 'Masukkan Sayuran', min: 6, text: 'Masukkan wortel dan masak 4 menit, lalu tambahkan tomat. Terakhir masukkan bayam dan masak sebentar hingga layu.' },
                { title: 'Koreksi Rasa & Sajikan', min: 3, text: 'Tambahkan garam dan kaldu jamur, cicipi. Angkat dan sajikan selagi hangat.' }
            ],
            tip: { title: 'Kuah Lebih Bening', text: 'Buang buih yang muncul di permukaan saat merebus ayam supaya kuah tetap jernih dan tidak amis.' }
        },
        {
            id: 'omelet-tomat-keju-lembut',
            title: 'Omelet Tomat Keju Lembut',
            blurb: 'Sarapan 10 menit untuk satu porsi. Telur lembut dengan tomat yang manis segar, keju boleh dilewati kalau sedang tidak ada.',
            img: U('photo-1525351484163-7529414344d8'),
            time: 10, servings: 1, level: 'Sangat Mudah', rating: 4.8, reviews: 74,
            kcal: 185, protein: 13, carbs: 5, fat: 12,
            nutriLabels: { kcal: 'Energi Cukup', protein: 'Tinggi Protein', carbs: 'Rendah Karbo', fat: 'Lemak Baik' },
            healthNote: 'Telur dan tomat memberi protein lengkap plus likopen untuk sarapan yang mengenyangkan.',
            tags: ['hemat', 'vegetarian', 'tanpagoreng'],
            ingredients: [
                { key: 'telur', qty: 2, unit: 'butir', name: 'Telur Ayam', note: 'Kocok lepas' },
                { key: 'tomat', qty: 1, unit: 'buah', name: 'Tomat Merah', note: 'Potong dadu kecil' },
                { key: 'bawangmerah', qty: 1, unit: 'siung', name: 'Bawang Merah', note: 'Iris halus' },
                { key: 'keju', qty: 1, unit: 'lembar', name: 'Keju Slice', note: 'Opsional, boleh dilewati', optional: true },
                { key: 'kaldu', qty: 0.5, unit: 'sdt', name: 'Garam & Kaldu Jamur', note: 'Secukupnya' },
                { key: 'minyak', qty: 1, unit: 'sdt', name: 'Minyak Goreng', note: 'Untuk memasak' }
            ],
            steps: [
                { title: 'Siapkan Bahan', min: 2, text: 'Potong dadu tomat, iris halus bawang merah. Kocok telur bersama garam dan kaldu hingga rata.' },
                { title: 'Tumis Tomat', min: 3, text: 'Panaskan minyak, tumis bawang merah dan tomat sebentar hingga tomat sedikit layu. Angkat ke piring kecil.' },
                { title: 'Masak & Lipat Omelet', min: 5, text: 'Tuang telur ke wajan api kecil. Saat setengah matang, taruh tomat dan keju di satu sisi, lipat omelet, lalu masak hingga matang lembut.' }
            ],
            tip: { title: 'Biar Lembut', text: 'Masak dengan api kecil dan jangan terlalu sering diaduk. Omelet matang pelan hasilnya lebih lembut.' }
        },
        {
            id: 'tumis-tahu-tempe-saus-tiram',
            title: 'Tumis Tahu Tempe Saus Tiram',
            blurb: 'Dua sumber protein nabati dalam satu wajan. Gurih, cepat, dan cocok untuk lauk makan malam.',
            img: U('photo-1540189549336-e6e99c3679fe'),
            time: 15, servings: 2, level: 'Mudah', rating: 4.6, reviews: 58,
            kcal: 175, protein: 14, carbs: 12, fat: 8,
            nutriLabels: { kcal: 'Energi Cukup', protein: 'Tinggi Protein', carbs: 'Karbo Sedang', fat: 'Lemak Baik' },
            healthNote: 'Kombinasi tahu dan tempe menyumbang protein nabati lengkap dengan lemak yang relatif rendah.',
            tags: ['hemat', 'vegetarian', 'tanpagoreng', 'protein'],
            ingredients: [
                { key: 'tahu', qty: 1, unit: 'kotak', name: 'Tahu Sutra Putih', note: 'Potong dadu' },
                { key: 'tempe', qty: 0.5, unit: 'papan', name: 'Tempe Kedelai', note: 'Potong dadu' },
                { key: 'saustiram', qty: 1, unit: 'sdm', name: 'Saus Tiram', note: 'Bisa diganti kecap manis' },
                { key: 'bawangputih', qty: 2, unit: 'siung', name: 'Bawang Putih', note: 'Cincang halus' },
                { key: 'cabaimerah', qty: 1, unit: 'buah', name: 'Cabai Merah Keriting', note: 'Iris serong' },
                { key: 'minyak', qty: 1, unit: 'sdm', name: 'Minyak Goreng', note: 'Untuk menumis' }
            ],
            steps: [
                { title: 'Potong Bahan', min: 3, text: 'Potong tahu dan tempe dadu. Cincang bawang putih dan iris cabai.' },
                { title: 'Tumis Bumbu', min: 3, text: 'Panaskan minyak, tumis bawang putih dan cabai hingga harum.' },
                { title: 'Masukkan Tahu & Tempe', min: 6, text: 'Masukkan tempe terlebih dahulu dan masak 3 menit, lalu tahu. Aduk perlahan agar tahu tidak hancur.' },
                { title: 'Bumbui & Sajikan', min: 3, text: 'Tambahkan saus tiram dan sedikit air. Masak hingga bumbu meresap dan agak mengental, lalu sajikan.' }
            ],
            tip: { title: 'Tahu Tidak Hancur', text: 'Gunakan tahu yang padat dan masukkan belakangan. Aduk dengan membalik, bukan mengaduk keras.' }
        },
        {
            id: 'ayam-suwir-pedas-kemangi',
            title: 'Ayam Suwir Pedas Kemangi',
            blurb: 'Ayam suwir bumbu pedas wangi kemangi. Lauk andalan untuk nasi hangat saat butuh yang pedas dan menggugah selera.',
            img: U('photo-1555939594-58d7cb561ad1'),
            time: 25, servings: 3, level: 'Sedang', rating: 4.8, reviews: 143,
            kcal: 245, protein: 26, carbs: 8, fat: 12,
            nutriLabels: { kcal: 'Energi Tinggi', protein: 'Tinggi Protein', carbs: 'Rendah Karbo', fat: 'Lemak Sedang' },
            healthNote: 'Dada ayam adalah sumber protein tanpa lemak yang baik untuk menjaga massa otot.',
            tags: ['pedas', 'protein', 'tanpagoreng'],
            ingredients: [
                { key: 'ayam', qty: 300, unit: 'gram', name: 'Daging Dada Ayam', note: 'Rebus lalu suwir' },
                { key: 'bawangputih', qty: 4, unit: 'siung', name: 'Bawang Putih', note: 'Haluskan' },
                { key: 'bawangmerah', qty: 4, unit: 'siung', name: 'Bawang Merah', note: 'Haluskan' },
                { key: 'cabairawit', qty: 10, unit: 'buah', name: 'Cabai Rawit', note: 'Sesuaikan kepedasan' },
                { key: 'kemangi', qty: 1, unit: 'genggam', name: 'Daun Kemangi', note: 'Petik daunnya' },
                { key: 'daunjeruk', qty: 3, unit: 'lembar', name: 'Daun Jeruk', note: 'Buang tulang daunnya' },
                { key: 'kecap', qty: 1, unit: 'sdm', name: 'Kecap Manis', note: 'Penyeimbang pedas' },
                { key: 'minyak', qty: 2, unit: 'sdm', name: 'Minyak Goreng', note: 'Untuk menumis' }
            ],
            steps: [
                { title: 'Rebus & Suwir Ayam', min: 10, text: 'Rebus dada ayam hingga empuk, tiriskan, lalu suwir-suwir halus.' },
                { title: 'Haluskan Bumbu', min: 4, text: 'Haluskan bawang putih, bawang merah, dan cabai rawit.' },
                { title: 'Tumis Bumbu', min: 5, text: 'Tumis bumbu halus bersama daun jeruk hingga harum dan matang, kira-kira 4–5 menit.' },
                { title: 'Masukkan Ayam', min: 4, text: 'Masukkan ayam suwir dan kecap manis. Aduk rata hingga bumbu meresap.' },
                { title: 'Kemangi & Sajikan', min: 2, text: 'Masukkan kemangi, aduk sebentar hingga layu, lalu angkat dan sajikan.' }
            ],
            tip: { title: 'Kemangi Tetap Wangi', text: 'Masukkan kemangi paling akhir, lalu matikan api. Pemasakan terlalu lama membuat aromanya hilang.' }
        }
    ];

    /* ---------- Matching dengan stok ---------- */
    function inStock(key, items) {
        return items.find((it) => it.key === key && window.MakanApa.Store.status(it) !== 'expired') || null;
    }
    function analyze(recipe, items) {
        items = items || window.MakanApa.Store.items();
        const required = recipe.ingredients.filter((i) => !i.optional);
        const have = required.filter((i) => inStock(i.key, items));
        const soon = recipe.ingredients.filter((i) => {
            const s = inStock(i.key, items);
            return s && window.MakanApa.Store.status(s) === 'soon';
        });
        return {
            total: required.length,
            have: have.length,
            missing: required.filter((i) => !inStock(i.key, items)),
            pct: required.length ? Math.round((have.length / required.length) * 100) : 100,
            soonCount: soon.length,
            soonKeys: soon.map((i) => i.key)
        };
    }
    function hasTag(recipe, tag) {
        if (tag === 'cepat') return recipe.time < 20;
        return recipe.tags.includes(tag);
    }

    window.MakanApaRecipes = { RECIPES, analyze, inStock, hasTag, byId: (id) => RECIPES.find((r) => r.id === id) };
})();
