/* MakanApa? — halaman Rekomendasi Resep */
(function () {
    'use strict';
    const M = window.MakanApa;
    const R = window.MakanApaRecipes;
    const { esc, Store } = M;
    const $ = (id) => document.getElementById(id);

    const state = { filter: 'all', q: '' };
    const shell = window.MakanApaShell.init('resep', { onSearch: (v) => { state.q = v.toLowerCase(); renderGrid(); } });
    if (!shell) return;
    state.q = shell.initialQuery.toLowerCase();

    const LABELS = {
        ayam: 'Ayam', susu: 'Susu UHT', bawangputih: 'Bawang Putih', bawangmerah: 'Bawang Merah', cabairawit: 'Cabai Rawit',
        cabaimerah: 'Cabai Merah', kecap: 'Kecap Manis', ikan: 'Ikan Dori', tomat: 'Tomat', tempe: 'Tempe', telur: 'Telur',
        bayam: 'Bayam', wortel: 'Wortel', tahu: 'Tahu'
    };
    const FILTERS = [
        ['all', 'Semua Resep'], ['hemat', 'Hemat'], ['cepat', 'Cepat (<20 mnt)'], ['vegetarian', 'Vegetarian'],
        ['pedas', 'Pedas'], ['tanpagoreng', 'Tanpa Gorengan'], ['protein', 'Tinggi Protein']
    ];

    /* ---------- Selection ---------- */
    function pickable() {
        const seen = new Set();
        return Store.items()
            .filter((it) => Store.status(it) !== 'expired' && !M.STAPLES.includes(it.key))
            .filter((it) => (seen.has(it.key) ? false : seen.add(it.key)))
            .sort((a, b) => (Store.status(a) === 'soon' ? 0 : 1) - (Store.status(b) === 'soon' ? 0 : 1) || a.name.localeCompare(b.name, 'id'));
    }
    function getSelected() {
        const items = pickable();
        const keys = new Set(items.map((i) => i.key));
        let saved = M.read(M.KEYS.selected, null);
        if (!Array.isArray(saved)) {
            saved = items.filter((i) => Store.status(i) === 'soon' || ['ayam', 'bawangputih', 'kecap'].includes(i.key)).map((i) => i.key);
        }
        return new Set(saved.filter((k) => keys.has(k)));
    }
    function setSelected(set) { M.write(M.KEYS.selected, Array.from(set)); }

    /* ---------- Render ---------- */
    function renderChips() {
        const sel = getSelected();
        const items = pickable();
        $('chips').innerHTML = items.map((it) => {
            const soon = Store.status(it) === 'soon';
            const on = sel.has(it.key);
            const label = (LABELS[it.key] || it.name) + (soon ? ' (Use Soon)' : '');
            return `<button class="chip ${soon ? 'soon' : ''} ${on ? 'on' : ''}" data-key="${esc(it.key)}" aria-pressed="${on}">${esc(label)}${on ? ' <i class="fa-solid fa-check"></i>' : ''}</button>`;
        }).join('');
        const soonSel = items.filter((i) => Store.status(i) === 'soon' && sel.has(i.key));
        $('pickBadge').innerHTML = `<i class="fa-solid fa-fire"></i> ${soonSel.length} bahan prioritas Use Soon dipilih`;
        $('pickBadge').hidden = soonSel.length === 0;
        const grams = soonSel.reduce((n, i) => n + (Number(i.saveGrams) || 0), 0);
        $('saveNote').innerHTML = grams
            ? `<i class="fa-solid fa-location-dot"></i> Kombinasi ini menyelamatkan sekitar <b>${M.idNumber(grams)} gram</b> makanan dari potensi terbuang hari ini.`
            : `<i class="fa-solid fa-location-dot"></i> Pilih bahan Use Soon untuk melihat berapa makanan yang bisa diselamatkan.`;
    }

    function candidates() {
        const sel = getSelected();
        const prefs = M.Prefs.get();
        const items = Store.items();
        return R.RECIPES
            .map((r) => ({ r, a: R.analyze(r, items) }))
            .filter(({ r }) => !sel.size || r.ingredients.some((i) => sel.has(i.key)))
            .filter(({ r }) => !(prefs.spice === 'none' && r.tags.includes('pedas')))
            .filter(({ r }) => !(prefs.maxTime > 0 && r.time > prefs.maxTime))
            .filter(({ r }) => !state.q || r.title.toLowerCase().includes(state.q) || r.ingredients.some((i) => i.name.toLowerCase().includes(state.q)));
    }

    function renderPills(total) {
        $('filterPills').innerHTML = FILTERS.map(([k, label]) =>
            `<button class="fpill ${state.filter === k ? 'active' : ''}" data-filter="${k}" aria-pressed="${state.filter === k}">${label}${k === 'all' ? ` (${total})` : ''}</button>`).join('');
    }

    function cardHTML({ r, a }) {
        const badge = a.soonCount
            ? `<span class="r-badge"><i class="fa-solid fa-fire"></i> Pakai ${a.soonCount} bahan Use Soon</span>`
            : `<span class="r-badge green"><i class="fa-solid fa-leaf"></i> Bahan Segar</span>`;
        const full = a.pct === 100;
        const matchTxt = full ? `Bahan cocok ${a.have}/${a.total} (Lengkap!)` : `Bahan cocok ${a.have}/${a.total} (kurang ${a.total - a.have})`;
        return `
        <article class="r-card">
            <div class="r-img">
                <img src="${esc(r.img)}" alt="${esc(r.title)}" loading="lazy" onerror="this.remove()">
                ${badge}
                <span class="r-kcal"><i class="fa-solid fa-fire-flame-curved"></i> ${r.kcal} kkal</span>
            </div>
            <div class="r-body">
                <h3>${esc(r.title)}</h3>
                <div class="r-meta"><span><i class="fa-regular fa-clock"></i>${r.time} menit</span><span>•</span><span><i class="fa-solid fa-user-group"></i>${r.servings} Porsi</span></div>
                <div class="match ${full || a.pct >= 80 ? '' : 'warn'}">
                    <div class="match-row"><span><i class="fa-solid ${full ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i>${matchTxt}</span><span>${a.pct}%</span></div>
                    <div class="bar"><i style="width:${a.pct}%"></i></div>
                </div>
                <a class="r-foot" href="detail-resep.html?id=${esc(r.id)}">Lihat Resep &amp; Panduan <span class="go-circle"><i class="fa-solid fa-arrow-right"></i></span></a>
            </div>
        </article>`;
    }

    function renderGrid() {
        const base = candidates();
        renderPills(base.length);
        const list = base
            .filter(({ r }) => state.filter === 'all' || R.hasTag(r, state.filter))
            .sort((x, y) => y.a.soonCount - x.a.soonCount || y.a.pct - x.a.pct);
        $('grid').innerHTML = list.length
            ? list.map(cardHTML).join('')
            : `<div class="r-empty"><i class="fa-solid fa-bowl-food"></i>Belum ada resep yang cocok. Coba pilih bahan lain atau ubah filter.</div>`;
    }

    function render() { renderChips(); renderGrid(); shell.refreshBell(); }

    /* ---------- Events ---------- */
    $('chips').addEventListener('click', (e) => {
        const b = e.target.closest('[data-key]');
        if (!b) return;
        const sel = getSelected();
        sel.has(b.dataset.key) ? sel.delete(b.dataset.key) : sel.add(b.dataset.key);
        setSelected(sel);
        render();
    });
    $('resetPick').addEventListener('click', () => { setSelected(new Set()); render(); M.toast('Pilihan bahan direset.', { duration: 1600 }); });
    $('filterPills').addEventListener('click', (e) => {
        const b = e.target.closest('[data-filter]');
        if (!b) return;
        state.filter = b.dataset.filter;
        renderGrid();
    });
    $('refreshBtn').addEventListener('click', () => {
        const grid = $('grid');
        grid.classList.add('loading');
        $('refreshIcon').classList.add('fa-spin');
        setTimeout(() => {
            grid.classList.remove('loading');
            $('refreshIcon').classList.remove('fa-spin');
            render();
            M.toast('Rekomendasi diperbarui sesuai stok terbaru.');
        }, 600);
    });
    $('quickAdd').addEventListener('click', () => window.MakanApaShell.openAddItem(render));
    $('scanBtn').addEventListener('click', () => M.toast('Fitur pindai kulkas masih dalam pengembangan.', { type: 'info' }));

    function syncPrefDot() {
        const p = M.Prefs.get();
        $('prefBtn').style.borderColor = (p.spice !== 'any' || p.maxTime > 0) ? 'var(--green)' : '';
    }
    $('prefBtn').addEventListener('click', () => {
        const p = M.Prefs.get();
        const m = M.openModal(`
            <div class="modal-head">
                <div><h3>Preferensi Rasa</h3><p>Atur supaya rekomendasi lebih sesuai seleramu.</p></div>
                <button class="icon-btn" data-close aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <form id="prefForm">
                <div class="field"><label for="pSpice">Tingkat pedas</label>
                    <div class="input plain"><select id="pSpice">
                        <option value="any" ${p.spice === 'any' ? 'selected' : ''}>Semua (termasuk yang pedas)</option>
                        <option value="none" ${p.spice === 'none' ? 'selected' : ''}>Tidak pedas</option>
                    </select></div></div>
                <div class="field"><label for="pTime">Waktu masak maksimal</label>
                    <div class="input plain"><select id="pTime">
                        ${[[0, 'Bebas'], [15, '15 menit'], [20, '20 menit'], [30, '30 menit']].map(([v, l]) => `<option value="${v}" ${Number(p.maxTime) === v ? 'selected' : ''}>${l}</option>`).join('')}
                    </select></div></div>
                <div class="modal-actions">
                    <button type="button" class="btn btn-outline" data-close>Batal</button>
                    <button type="submit" class="btn btn-orange">Terapkan</button>
                </div>
            </form>`, { label: 'Preferensi rasa' });
        m.el.querySelector('#prefForm').addEventListener('submit', (e) => {
            e.preventDefault();
            M.Prefs.set({ spice: m.el.querySelector('#pSpice').value, maxTime: Number(m.el.querySelector('#pTime').value) });
            m.close(); syncPrefDot(); renderGrid(); M.toast('Preferensi disimpan.');
        });
    });

    syncPrefDot();
    render();
})();
