/* MakanApa? — halaman Stok Bahan */
(function () {
    'use strict';
    const M = window.MakanApa;
    const { esc, Store } = M;
    const R = window.MakanApaRecipes;

    const state = { tab: 'all', zone: null, sort: 'exp', q: '', compact: false };
    const $ = (id) => document.getElementById(id);

    const shell = window.MakanApaShell.init('stok', { onSearch: (v) => { state.q = v.toLowerCase(); renderList(); } });
    if (!shell) return;
    state.q = shell.initialQuery.toLowerCase();

    const TIPS = [
        'Bungkus pangkal bayam dengan tisu dapur agar segar hingga 5 hari.',
        'Simpan telur di rak tengah kulkas dengan ujung lancip menghadap ke bawah, bukan di pintu.',
        'Biarkan tomat yang masih keras matang di suhu ruang, baru pindahkan ke kulkas.',
        'Bekukan tempe yang tidak akan diolah dalam 2 hari. Cairkan di chiller semalam sebelum dimasak.',
        'Rendam tahu dalam air bersih di wadah tertutup dan ganti airnya setiap hari agar tahan 3–4 hari.',
        'Simpan wortel dalam wadah tertutup beralas tisu supaya tidak cepat lembek.',
        'Bagi ayam menjadi porsi kecil per kantong sebelum dibekukan, jadi bisa diambil seperlunya.',
        'Simpan bawang putih dan bawang merah di tempat kering, sejuk, dan berventilasi. Tidak perlu masuk kulkas.',
        'Beri label tanggal pada wadah sisa masakan dan habiskan maksimal dalam 3 hari.',
        'Susun kulkas dengan prinsip FIFO: bahan lama di depan, bahan baru di belakang.',
        'Keringkan cabai dengan tisu sebelum disimpan. Kelembapan mempercepat pembusukan.',
        'Jangan cuci sayur berdaun sebelum disimpan. Cuci tepat sebelum dimasak.'
    ];

    /* ---------- Helpers ---------- */
    const shortName = (n) => n.replace(/^(Daging|Dada)\s+(Dada\s+)?/i, '').split(' ')[0];
    function whenText(it) {
        const d = Store.daysLeft(it);
        const exp = M.fmtShort(it.expiry);
        const added = Math.max(0, -M.daysBetween(it.addedAt));
        if (d < 0) return { c: 'red', top: d === -1 ? `Kemarin (${exp})` : `${-d} hari lalu (${exp})`, sub: 'Tidak disarankan dikonsumsi' };
        if (d === 0) return { c: 'red', top: 'Habis: Hari ini', sub: added ? `Disimpan ${added} hari lalu` : 'Baru ditambahkan' };
        if (d === 1) return { c: 'orange', top: 'Besok', sub: `Exp: ${exp}` };
        if (d > 180) return { c: 'gray', top: `${Math.round(d / 30)} Bulan lagi`, sub: `Exp: ${exp}` };
        return { c: d <= 3 ? 'orange' : 'gray', top: `${d} Hari lagi`, sub: `Exp: ${exp}` };
    }
    const PILL = { fresh: 'Fresh', soon: 'Use Soon', expired: 'Expired' };

    function visibleItems() {
        let items = Store.items().filter((it) => {
            if (state.tab !== 'all' && Store.status(it) !== state.tab) return false;
            if (state.zone && it.zone !== state.zone) return false;
            if (state.q && !(it.name.toLowerCase().includes(state.q) || it.place.toLowerCase().includes(state.q))) return false;
            return true;
        });
        const exp = (a, b) => {
            const ea = Store.status(a) === 'expired', eb = Store.status(b) === 'expired';
            if (ea !== eb) return ea ? 1 : -1;
            return Store.daysLeft(a) - Store.daysLeft(b);
        };
        if (state.sort === 'exp') items.sort(exp);
        else if (state.sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name, 'id'));
        else items.sort((a, b) => (a.addedAt < b.addedAt ? 1 : a.addedAt > b.addedAt ? -1 : 0));
        return items;
    }

    /* ---------- Render ---------- */
    function renderStats(s) {
        $('sTotal').textContent = s.total;
        $('sPrime').textContent = s.primePct;
        $('sSoon').textContent = s.soon;
        $('sSoonDays').textContent = s.soon ? (s.maxSoonDays === 0 ? 'hari ini' : `dalam ${s.maxSoonDays} hari`) : '';
        $('sExp').textContent = s.expired;
        $('sWaste').textContent = s.wasteRp ? `Estimasi Rp ${M.idNumber(s.wasteRp)}` : '';
        $('addCount').textContent = s.total;
    }

    function renderTabs(s) {
        const tabs = [
            ['all', `Semua (${s.total})`, ''], ['fresh', `Fresh (${s.fresh})`, 'g'],
            ['soon', `Use Soon (${s.soon})`, 'o'], ['expired', `Kedaluwarsa (${s.expired})`, 'r']
        ];
        $('statusTabs').innerHTML = tabs.map(([k, label, dot]) =>
            `<button role="tab" data-tab="${k}" class="${state.tab === k ? 'active' : ''}" aria-selected="${state.tab === k}">${dot ? `<span class="d ${dot}"></span>` : ''}${label}</button>`).join('');
        const icons = { chiller: 'fa-temperature-low', freezer: 'fa-snowflake', pantry: 'fa-box' };
        $('zoneChips').innerHTML = Object.entries(M.ZONES).map(([k, label]) =>
            `<button class="zone-chip ${state.zone === k ? 'active' : ''}" data-zone="${k}" aria-pressed="${state.zone === k}"><i class="fa-solid ${icons[k]}"></i>${label} (${s.zones[k]})</button>`).join('');
    }

    function rowHTML(it) {
        const st = Store.status(it);
        const w = whenText(it);
        const flag = Store.daysLeft(it) === 0 && st !== 'expired' ? '<span class="inv-flag">Hari Ini</span>' : '';
        const control = st === 'expired'
            ? `<button class="trash-btn" data-del="${it.id}" aria-label="Buang ${esc(it.name)}" title="Buang"><i class="fa-regular fa-trash-can"></i></button>`
            : `<button class="switch ${it.useSoon ? 'on' : ''}" data-soon="${it.id}" role="switch" aria-checked="${!!it.useSoon}" aria-label="Tandai ${esc(it.name)} sebagai Use Soon" title="Tandai Use Soon"></button>`;
        return `
        <div class="inv-row tone-${st}">
            <div class="inv-ico"><i class="fa-solid ${esc(it.icon)}"></i></div>
            <div>
                <div class="inv-name"><button data-edit="${it.id}" style="font:inherit;font-weight:700;text-align:left" title="Ubah bahan">${esc(it.name)}</button>${flag}</div>
                <div class="inv-sub"><span>${esc(M.idNumber(it.qty))} ${esc(it.unit)}</span> • <span><i class="fa-solid fa-location-dot"></i> ${esc(it.place)}</span></div>
            </div>
            <div class="inv-right">
                <div class="inv-when"><strong class="c-${w.c}">${esc(w.top)}</strong>${esc(w.sub)}</div>
                <span class="pill ${st}">${PILL[st]}</span>
                ${control}
            </div>
        </div>`;
    }

    function renderList() {
        const items = visibleItems();
        const sub = { exp: 'Diurutkan berdasarkan prioritas kedaluwarsa terdekat', name: 'Diurutkan berdasarkan nama', new: 'Diurutkan dari yang terbaru ditambahkan' };
        $('listSub').textContent = sub[state.sort];
        $('invList').innerHTML = items.length
            ? items.map(rowHTML).join('')
            : `<div class="list-empty"><i class="fa-regular fa-folder-open"></i>Tidak ada bahan yang cocok dengan filter ini.</div>`;
        $('listPanel').classList.toggle('compact', state.compact);
    }

    function renderBanner() {
        const soon = Store.items().filter((it) => Store.status(it) === 'soon');
        const banner = $('banner');
        if (!soon.length) { banner.hidden = true; return; }
        banner.hidden = false;
        $('bannerTitle').textContent = `Ada ${soon.length} bahan berkategori Use Soon yang siap dimasak hari ini!`;
        const names = soon.slice(0, 4).map((it) => shortName(it.name));
        const list = names.length > 1 ? names.slice(0, -1).join(', ') + ', dan ' + names.slice(-1) : names[0];
        const picks = R.RECIPES.map((r) => ({ r, a: R.analyze(r) }))
            .filter((x) => x.a.soonCount > 0)
            .sort((x, y) => y.a.soonCount - x.a.soonCount || y.a.pct - x.a.pct)
            .slice(0, 2).map((x) => `"${x.r.title}"`);
        $('bannerSub').textContent = `${list} bisa diolah jadi ${picks.length ? picks.join(' atau ') : 'berbagai menu lezat'}.`;
    }

    function renderDonut(s) {
        const C = 2 * Math.PI * 52;
        const segs = [['fresh', '#10B981', 'Bahan Segar'], ['soon', '#F59E0B', 'Bahan Mendesak'], ['expired', '#EF4444', 'Bahan Kedaluwarsa']];
        let offset = 0;
        $('donutSegs').innerHTML = s.total ? segs.map(([k, color]) => {
            const len = (s[k] / s.total) * C;
            const out = len ? `<circle cx="65" cy="65" r="52" stroke="${color}" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-offset}"></circle>` : '';
            offset += len;
            return out;
        }).join('') : '';
        $('dPct').textContent = s.usablePct + '%';
        $('legend').innerHTML = segs.map(([k, color, label]) =>
            `<div><span class="d" style="width:8px;height:8px;border-radius:50%;background:${color};display:inline-block"></span><b>${s[k]} ${label.split(' ')[0]}</b><span>${label.split(' ').slice(1).join(' ')}</span></div>`).join('');
        $('dNote').textContent = s.usablePct >= 90 ? 'Kulkasmu berada di status Sangat Bagus!' : s.usablePct >= 70 ? 'Kondisi kulkasmu cukup baik.' : 'Banyak bahan perlu perhatian. Yuk olah segera.';
    }

    function render() {
        const s = Store.stats();
        renderStats(s); renderTabs(s); renderList(); renderBanner(); renderDonut(s);
        shell.refreshBell();
    }

    /* ---------- Edit modal ---------- */
    function openEdit(id) {
        const it = Store.items().find((i) => i.id === id);
        if (!it) return;
        const m = M.openModal(`
            <div class="modal-head">
                <div><h3>${esc(it.name)}</h3><p>Perbarui jumlah, lokasi, atau tanggal kedaluwarsa.</p></div>
                <button class="icon-btn" data-close aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <form id="editForm" novalidate>
                <div class="form-row">
                    <div class="field"><label for="eQty">Jumlah (${esc(it.unit)})</label><div class="input plain"><input id="eQty" type="number" min="0" step="any" value="${esc(it.qty)}"></div></div>
                    <div class="field"><label for="eZone">Disimpan di</label><div class="input plain"><select id="eZone">${Object.entries(M.ZONES).map(([k, v]) => `<option value="${k}" ${k === it.zone ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>
                </div>
                <div class="field"><label for="eExp">Tanggal kedaluwarsa</label><div class="input plain"><input id="eExp" type="date" value="${esc(it.expiry)}"></div></div>
                <div class="modal-actions" style="justify-content:space-between">
                    <button type="button" class="btn btn-sm" id="eDel" style="color:var(--red)"><i class="fa-regular fa-trash-can"></i> Hapus</button>
                    <span style="display:flex;gap:10px"><button type="button" class="btn btn-outline" data-close>Batal</button><button type="submit" class="btn btn-orange">Simpan</button></span>
                </div>
            </form>`, { label: 'Ubah bahan' });
        m.el.querySelector('#editForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const exp = m.el.querySelector('#eExp').value;
            if (!exp) return;
            const zone = m.el.querySelector('#eZone').value;
            Store.update(id, { qty: Number(m.el.querySelector('#eQty').value) || 0, zone, expiry: exp, place: it.zone === zone ? it.place : M.ZONES[zone] });
            m.close(); M.toast('Perubahan disimpan.'); render();
        });
        m.el.querySelector('#eDel').addEventListener('click', () => { m.close(); removeItem(id); });
    }

    function removeItem(id) {
        const entry = Store.remove(id);
        if (!entry) return;
        render();
        M.toast(`${entry.item.name} dibuang dari stok.`, { action: { label: 'Urungkan', onClick: () => { Store.restore(entry); render(); } } });
    }

    /* ---------- Events ---------- */
    document.addEventListener('click', (e) => {
        const t = e.target.closest('[data-tab],[data-zone],[data-soon],[data-del],[data-edit]');
        if (!t) return;
        if (t.dataset.tab) { state.tab = t.dataset.tab; render(); }
        else if (t.dataset.zone) { state.zone = state.zone === t.dataset.zone ? null : t.dataset.zone; render(); }
        else if (t.dataset.soon) {
            const it = Store.items().find((i) => i.id === t.dataset.soon);
            Store.update(it.id, { useSoon: !it.useSoon });
            M.toast(it.useSoon ? `${it.name} dikeluarkan dari prioritas.` : `${it.name} ditandai Use Soon.`, { duration: 1800 });
            render();
        }
        else if (t.dataset.del) removeItem(t.dataset.del);
        else if (t.dataset.edit) openEdit(t.dataset.edit);
    });
    $('sortSel').addEventListener('change', (e) => { state.sort = e.target.value; renderList(); });
    $('densityBtn').addEventListener('click', (e) => {
        state.compact = !state.compact;
        e.currentTarget.classList.toggle('active', state.compact);
        e.currentTarget.setAttribute('aria-pressed', String(state.compact));
        renderList();
    });
    $('addBtn').addEventListener('click', () => window.MakanApaShell.openAddItem(render));
    $('donutRefresh').addEventListener('click', () => { render(); M.toast('Data diperbarui.', { duration: 1500 }); });
    $('tipsLink').addEventListener('click', (e) => {
        e.preventDefault();
        M.openModal(`
            <div class="modal-head"><div><h3>12 Trik Simpan Bahan</h3><p>Biar bahan awet dan nggak terbuang.</p></div>
            <button class="icon-btn" data-close aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button></div>
            <ol style="padding-left:20px;display:flex;flex-direction:column;gap:10px;font-size:14px">${TIPS.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>`,
            { label: 'Tips menyimpan bahan' });
    });

    render();
})();
