/* MakanApa? — halaman Detail Resep */
(function () {
    'use strict';
    const M = window.MakanApa;
    const R = window.MakanApaRecipes;
    const { esc, Store } = M;

    if (!window.MakanApaShell.init('resep', {})) return;

    const id = new URLSearchParams(location.search).get('id');
    const recipe = R.byId(id) || (id ? null : R.RECIPES[0]);
    const root = document.getElementById('detail');

    if (!recipe) {
        document.title = 'Resep tidak ditemukan - MakanApa?';
        root.innerHTML = `<div class="panel list-empty"><i class="fa-solid fa-bowl-food"></i><p>Resep yang kamu cari tidak ditemukan.</p>
            <a class="btn btn-orange" style="margin-top:14px" href="resep.html">Kembali ke Rekomendasi</a></div>`;
        return;
    }
    document.title = `${recipe.title} - MakanApa?`;

    let servings = recipe.servings;

    /* ---------- Formatting ---------- */
    function fmtQty(n) {
        const whole = Math.floor(n + 1e-9);
        const frac = n - whole;
        const map = [[0, ''], [0.25, '¼'], [1 / 3, '⅓'], [0.5, '½'], [2 / 3, '⅔'], [0.75, '¾'], [1, '']];
        for (const [v, ch] of map) {
            if (Math.abs(frac - v) < 0.04) {
                const w = v === 1 ? whole + 1 : whole;
                return (w ? String(w) : '') + ch || '0';
            }
        }
        return String(Math.round(n * 10) / 10).replace('.', ',');
    }
    const LOWER_UNITS = ['sdt', 'sdm', 'gram', 'ml', 'kg'];
    const unitLabel = (u) => (LOWER_UNITS.includes(u) ? u : u.charAt(0).toUpperCase() + u.slice(1));

    /* ---------- Sections ---------- */
    function ingredientsHTML() {
        const factor = servings / recipe.servings;
        const items = Store.items();
        return recipe.ingredients.map((ing) => {
            const stock = R.inStock(ing.key, items);
            const need = ing.qty * factor;
            const sameUnit = stock && stock.unit === ing.unit;
            const low = sameUnit && stock.qty < need - 1e-9;
            let tag;
            if (!stock) tag = `<b class="buy">${ing.optional ? 'Opsional' : 'Perlu dibeli'}</b>`;
            else if (low) tag = `<b class="low">Stok kurang</b><small>Stok: ${esc(M.idNumber(stock.qty))} ${esc(stock.unit)}</small>`;
            else tag = `<b class="ok">Ada di stok</b><small>Stok: ${esc(M.idNumber(stock.qty))} ${esc(stock.unit)}</small>`;
            return `
            <div class="ing ${stock ? 'checked' : ''}" role="checkbox" aria-checked="${!!stock}" tabindex="0">
                <span class="box"><i class="fa-solid fa-check"></i></span>
                <div class="t"><strong>${fmtQty(need)} ${esc(unitLabel(ing.unit))} ${esc(ing.name)}</strong><span>${esc(ing.note)}</span></div>
                <div class="tag-stock ${stock ? (low ? 'low' : 'ok') : 'buy'}">${tag}</div>
            </div>`;
        }).join('');
    }

    function render() {
        const a = R.analyze(recipe);
        const saved = M.Saved.has(recipe.id);
        const total = recipe.steps.reduce((n, s) => n + s.min, 0);
        const nl = recipe.nutriLabels;
        root.innerHTML = `
        <div class="crumbs">
            <a href="resep.html" class="crumb-back"><i class="fa-solid fa-arrow-left"></i> Rekomendasi Resep</a>
            <span>/</span><span class="crumb-cur">${esc(recipe.title)}</span>
            <div class="crumb-tools">
                <button class="icon-btn ${saved ? 'saved' : ''}" id="saveBtn" aria-label="Simpan resep" aria-pressed="${saved}"><i class="${saved ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i></button>
                <button class="icon-btn" id="shareBtn" aria-label="Bagikan resep"><i class="fa-solid fa-share-nodes"></i></button>
            </div>
        </div>

        <section class="panel d-hero">
            <div class="d-img"><img src="${esc(recipe.img)}" alt="${esc(recipe.title)}" onerror="this.remove()"></div>
            <div>
                <h1>${esc(recipe.title)}</h1>
                <p class="blurb">${esc(recipe.blurb)}</p>
                <div class="meta-pills">
                    <span class="meta-pill"><i class="fa-regular fa-clock"></i> ${recipe.time} Menit</span>
                    <span class="meta-pill"><i class="fa-solid fa-user-group"></i> ${recipe.servings} Porsi</span>
                    <span class="meta-pill"><i class="fa-solid fa-gauge-simple"></i> Tingkat: ${esc(recipe.level)}</span>
                    <span class="meta-pill star"><i class="fa-solid fa-star"></i> ${recipe.rating} (${recipe.reviews} Ulasan)</span>
                </div>
                <div class="cta-row"><button class="btn btn-orange btn-lg" id="cookBtn">Mulai Memasak Sekarang <span class="circle"><i class="fa-solid fa-play"></i></span></button></div>
                <div class="have"><i class="fa-regular fa-circle-check"></i> ${a.pct}% bahan tersedia di kulkasmu</div>
            </div>
        </section>

        <div class="d-grid">
            <div class="d-col">
                <section class="panel">
                    <div class="sec-head"><div><h2>Bahan-Bahan yang Dibutuhkan</h2><p>Porsi bahan akan otomatis menyesuaikan kebutuhanmu.</p></div></div>
                    <div class="portion" role="group" aria-label="Jumlah porsi">
                        ${[1, 2, 4].map((n) => `<button data-serv="${n}" class="${servings === n ? 'active' : ''}" aria-pressed="${servings === n}">${n} Porsi</button>`).join('')}
                    </div>
                    <div id="ingList">${ingredientsHTML()}</div>
                </section>

                <section class="panel">
                    <div class="guide-head">
                        <div><small>Panduan Dapur</small><h2>${recipe.steps.length} Langkah Cepat (Estimasi ${total} Menit)</h2></div>
                        <span class="badge-ok"><i class="fa-regular fa-circle-check"></i> Anti Gagal</span>
                    </div>
                    ${recipe.steps.map((s, i) => `
                    <div class="step">
                        <span class="n">${i + 1}</span>
                        <div class="b"><div class="top"><strong>${esc(s.title)}</strong><span class="mnt"><i class="fa-regular fa-clock"></i> ${s.min} mnt</span></div><p>${esc(s.text)}</p></div>
                    </div>`).join('')}
                </section>
            </div>

            <div class="d-col sticky">
                <section class="panel">
                    <div class="sec-head"><div><h2>Estimasi Nutrisi</h2><p>Terverifikasi panduan gizi seimbang per 1 porsi saji</p></div></div>
                    <div class="nut-grid">
                        <div class="nut"><b>${recipe.kcal}</b><small>Kkal Kalori</small><em>${esc(nl.kcal)}</em></div>
                        <div class="nut"><b>${recipe.protein}g</b><small>Protein</small><em>${esc(nl.protein)}</em></div>
                        <div class="nut"><b>${recipe.carbs}g</b><small>Karbohidrat</small><em>${esc(nl.carbs)}</em></div>
                        <div class="nut"><b>${recipe.fat}g</b><small>Lemak Sehat</small><em>${esc(nl.fat)}</em></div>
                    </div>
                    <div class="protein-bar">
                        <div class="row"><span>Kebutuhan Protein Harian</span><b>${Math.min(100, Math.round(recipe.protein / 50 * 100))}%</b></div>
                        <div class="bar"><i style="width:${Math.min(100, Math.round(recipe.protein / 50 * 100))}%"></i></div>
                    </div>
                    <div class="health-note"><i class="fa-solid fa-leaf"></i><span>${esc(recipe.healthNote)}</span></div>
                </section>
                <aside class="tip-card"><i class="fa-regular fa-lightbulb"></i><div><strong>${esc(recipe.tip.title)}:</strong><span>${esc(recipe.tip.text)}</span></div></aside>
            </div>
        </div>`;
        bind();
    }

    /* ---------- Cook mode ---------- */
    function startCooking() {
        let i = 0, timer = null, left = 0;
        const steps = recipe.steps;
        const m = M.openModal('', { cls: 'cook', label: 'Mode memasak', onClose: () => clearInterval(timer) });
        const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

        function stop() { clearInterval(timer); timer = null; }
        function paint() {
            stop();
            const s = steps[i];
            left = s.min * 60;
            const last = i === steps.length - 1;
            m.el.innerHTML = `
                <div class="cook-progress">${steps.map((_, k) => `<i class="${k <= i ? 'done' : ''}"></i>`).join('')}</div>
                <div class="step-count">Langkah ${i + 1} dari ${steps.length}</div>
                <h2>${esc(s.title)}</h2>
                <p class="txt">${esc(s.text)}</p>
                <div class="timer" id="cookTimer">${fmt(left)}</div>
                <div class="cook-actions">
                    <button class="btn btn-green-soft" id="timerBtn"><i class="fa-solid fa-play"></i> Mulai timer</button>
                </div>
                <div class="cook-actions" style="margin-top:18px">
                    <button class="btn btn-outline" id="prevBtn" ${i === 0 ? 'disabled' : ''}><i class="fa-solid fa-arrow-left"></i> Sebelumnya</button>
                    <button class="btn btn-orange" id="nextBtn">${last ? 'Selesai <i class="fa-solid fa-check"></i>' : 'Lanjut <i class="fa-solid fa-arrow-right"></i>'}</button>
                </div>
                <div style="margin-top:14px"><button class="btn btn-sm" data-close style="color:var(--gray)">Keluar</button></div>`;
            m.el.querySelector('[data-close]').addEventListener('click', m.close);
            m.el.querySelector('#prevBtn').addEventListener('click', () => { i--; paint(); });
            m.el.querySelector('#nextBtn').addEventListener('click', () => {
                if (last) { m.close(); M.toast('Selesai! Selamat makan 🍽️'); } else { i++; paint(); }
            });
            const tbtn = m.el.querySelector('#timerBtn');
            const disp = m.el.querySelector('#cookTimer');
            tbtn.addEventListener('click', () => {
                if (timer) { stop(); tbtn.innerHTML = '<i class="fa-solid fa-play"></i> Lanjutkan timer'; return; }
                tbtn.innerHTML = '<i class="fa-solid fa-pause"></i> Jeda';
                timer = setInterval(() => {
                    left--;
                    disp.textContent = fmt(Math.max(0, left));
                    if (left <= 0) {
                        stop();
                        disp.classList.add('up');
                        tbtn.innerHTML = '<i class="fa-solid fa-bell"></i> Waktu habis';
                        M.toast('Waktu langkah ini habis.', { type: 'info' });
                    }
                }, 1000);
            });
        }
        paint();
    }

    /* ---------- Events ---------- */
    function bind() {
        document.getElementById('cookBtn').addEventListener('click', startCooking);
        document.querySelectorAll('[data-serv]').forEach((b) => b.addEventListener('click', () => { servings = Number(b.dataset.serv); render(); }));
        const toggleIng = (el) => { const on = !el.classList.contains('checked'); el.classList.toggle('checked', on); el.setAttribute('aria-checked', String(on)); };
        document.querySelectorAll('.ing').forEach((el) => {
            el.addEventListener('click', () => toggleIng(el));
            el.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleIng(el); } });
        });
        document.getElementById('saveBtn').addEventListener('click', () => {
            const on = M.Saved.toggle(recipe.id);
            M.toast(on ? 'Resep disimpan.' : 'Resep dihapus dari simpanan.', { duration: 1800 });
            render();
        });
        document.getElementById('shareBtn').addEventListener('click', async () => {
            const data = { title: recipe.title, text: `Resep ${recipe.title} di MakanApa?`, url: location.href };
            try {
                if (navigator.share) { await navigator.share(data); return; }
                await navigator.clipboard.writeText(location.href);
                M.toast('Tautan resep disalin.');
            } catch (e) { if (e && e.name !== 'AbortError') M.toast('Tidak bisa membagikan dari browser ini.', { type: 'error' }); }
        });
    }

    render();
})();
