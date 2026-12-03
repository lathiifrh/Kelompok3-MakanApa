/* ==========================================================
   MakanApa? — app shell: sidebar, topbar, notifikasi, menu akun,
   dan modal "Tambah Bahan" (dipakai dashboard & rekomendasi).
   ========================================================== */
(function () {
    'use strict';
    const M = window.MakanApa;
    const { esc, Store } = M;

    const ZONE_OPTS = Object.entries(M.ZONES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
    const UNITS = ['butir', 'ikat', 'buah', 'gram', 'kg', 'ml', 'liter', 'papan', 'kotak', 'botol', 'bungkus', 'siung', 'lembar', 'porsi'];

    function sidebarHTML(page) {
        const link = (href, id, icon, label) =>
            `<a href="${href}" class="side-link ${page === id ? 'active' : ''}" ${page === id ? 'aria-current="page"' : ''}><i class="fa-solid ${icon}"></i><span>${label}</span></a>`;
        return `
            <a href="index.html" data-brand aria-label="MakanApa? beranda"></a>
            <nav class="side-nav" aria-label="Menu utama">
                ${link('dashboard.html', 'stok', 'fa-box-archive', 'Stok Bahan')}
                ${link('resep.html', 'resep', 'fa-book-open', 'Rekomendasi Resep')}
            </nav>
            <a href="index.html" class="side-back"><i class="fa-solid fa-arrow-left"></i> Kembali ke Beranda</a>`;
    }

    function topbarHTML(user) {
        return `
            <button class="icon-btn menu-btn" id="menuBtn" aria-label="Buka menu"><i class="fa-solid fa-bars"></i></button>
            <div class="hub-title">MakanApa? Kitchen Hub</div>
            <form class="top-search" id="topSearch" role="search">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="search" id="topSearchInput" placeholder="Cari bahan, resep, tips..." aria-label="Cari bahan atau resep" autocomplete="off">
            </form>
            <div class="top-actions">
                <div class="pop-wrap">
                    <button class="top-icon" id="bellBtn" aria-label="Notifikasi" aria-haspopup="true" aria-expanded="false">
                        <i class="fa-regular fa-bell"></i><span class="dot" id="bellDot" hidden></span>
                    </button>
                    <div class="popover" id="bellPop" hidden></div>
                </div>
                <div class="pop-wrap">
                    <button class="avatar" id="avatarBtn" aria-label="Akun" aria-haspopup="true" aria-expanded="false"><i class="fa-solid fa-user"></i></button>
                    <div class="popover account" id="accountPop" hidden>
                        <div class="acc-name">${esc(user ? user.name : 'Tamu')}</div>
                        <div class="acc-mail">${esc(user ? user.email : 'Belum masuk')}</div>
                        ${user
                            ? '<button class="acc-out" id="logoutBtn"><i class="fa-solid fa-arrow-right-from-bracket"></i> Keluar</button>'
                            : '<a class="acc-out" href="login.html"><i class="fa-solid fa-arrow-right-to-bracket"></i> Masuk</a>'}
                    </div>
                </div>
            </div>`;
    }

    function notifications() {
        const list = [];
        Store.items().forEach((it) => {
            const d = Store.daysLeft(it);
            const st = Store.status(it);
            if (st === 'expired') list.push({ tone: 'red', icon: 'fa-triangle-exclamation', text: `${it.name} sudah kedaluwarsa`, sub: 'Sebaiknya dibuang atau dikomposkan', sort: -1 });
            else if (d === 0) list.push({ tone: 'red', icon: 'fa-clock', text: `${it.name} habis hari ini`, sub: 'Olah sekarang sebelum terbuang', sort: 0 });
            else if (st === 'soon') list.push({ tone: 'orange', icon: 'fa-clock', text: `${it.name} perlu segera diolah`, sub: `${d} hari lagi`, sort: d });
        });
        return list.sort((a, b) => a.sort - b.sort);
    }

    function setupPopovers() {
        const pairs = [['bellBtn', 'bellPop'], ['avatarBtn', 'accountPop']];
        const closeAll = () => pairs.forEach(([b, p]) => {
            document.getElementById(p).hidden = true;
            document.getElementById(b).setAttribute('aria-expanded', 'false');
        });
        pairs.forEach(([b, p]) => {
            document.getElementById(b).addEventListener('click', (e) => {
                e.stopPropagation();
                const pop = document.getElementById(p);
                const wasHidden = pop.hidden;
                closeAll();
                if (p === 'bellPop' && wasHidden) renderBell();
                pop.hidden = !wasHidden;
                document.getElementById(b).setAttribute('aria-expanded', String(wasHidden));
            });
        });
        document.addEventListener('click', (e) => { if (!e.target.closest('.pop-wrap')) closeAll(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
        const out = document.getElementById('logoutBtn');
        if (out) out.addEventListener('click', () => { M.Auth.logout(); location.href = 'login.html'; });
    }

    function renderBell() {
        const list = notifications();
        const pop = document.getElementById('bellPop');
        pop.innerHTML = `<div class="pop-title">Notifikasi</div>` + (list.length
            ? list.slice(0, 6).map((n) => `<div class="notif ${n.tone}"><i class="fa-solid ${n.icon}"></i><div><strong>${esc(n.text)}</strong><span>${esc(n.sub)}</span></div></div>`).join('')
            : '<div class="notif-empty"><i class="fa-regular fa-face-smile"></i> Semua bahan aman. Mantap!</div>');
        document.getElementById('bellDot').hidden = list.length === 0;
    }

    /* ---------- Modal tambah bahan ---------- */
    function openAddItem(onSaved) {
        const m = M.openModal(`
            <div class="modal-head">
                <div><h3>Tambah Bahan</h3><p>Catat bahan baru supaya MakanApa bisa memantau masa simpannya.</p></div>
                <button class="icon-btn" data-close aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <form id="addForm" novalidate>
                <div class="field"><label for="fName">Nama bahan</label>
                    <div class="input plain"><input id="fName" name="name" placeholder="Contoh: Tahu Putih" required maxlength="40"></div>
                    <div class="error" id="eName"></div></div>
                <div class="form-row">
                    <div class="field"><label for="fQty">Jumlah</label>
                        <div class="input plain"><input id="fQty" name="qty" type="number" min="0" step="any" value="1" required></div></div>
                    <div class="field"><label for="fUnit">Satuan</label>
                        <div class="input plain"><select id="fUnit" name="unit">${UNITS.map((u) => `<option>${u}</option>`).join('')}</select></div></div>
                </div>
                <div class="form-row">
                    <div class="field"><label for="fZone">Disimpan di</label>
                        <div class="input plain"><select id="fZone" name="zone">${ZONE_OPTS}</select></div></div>
                    <div class="field"><label for="fExp">Tanggal kedaluwarsa</label>
                        <div class="input plain"><input id="fExp" name="expiry" type="date" value="${M.addDays(5)}" required></div>
                        <div class="error" id="eExp"></div></div>
                </div>
                <div class="field"><label for="fPrice">Perkiraan harga (opsional)</label>
                    <div class="input plain"><input id="fPrice" name="price" type="number" min="0" step="500" placeholder="Rp"></div></div>
                <div class="modal-actions">
                    <button type="button" class="btn btn-outline" data-close>Batal</button>
                    <button type="submit" class="btn btn-orange">Simpan Bahan</button>
                </div>
            </form>`, { label: 'Tambah bahan' });

        const form = m.el.querySelector('#addForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const $ = (id) => m.el.querySelector('#' + id);
            const name = $('fName').value.trim();
            const exp = $('fExp').value;
            $('eName').textContent = name ? '' : 'Nama bahan wajib diisi.';
            $('eExp').textContent = exp ? '' : 'Pilih tanggal kedaluwarsa.';
            if (!name || !exp) return;
            const zone = $('fZone').value;
            const item = Store.add({
                name, qty: Number($('fQty').value) || 1, unit: $('fUnit').value, zone,
                place: M.ZONES[zone], expiry: exp, price: Number($('fPrice').value) || 0
            });
            m.close();
            M.toast(`${item.name} ditambahkan ke stok.`);
            if (onSaved) onSaved(item);
        });
    }

    /* ---------- Init ---------- */
    function init(page, opts) {
        opts = opts || {};
        if (!M.Auth.guard()) return false;
        const user = M.Auth.user();

        const side = document.getElementById('sidebar');
        const top = document.getElementById('topbar');
        side.innerHTML = sidebarHTML(page);
        top.innerHTML = topbarHTML(user);
        M.renderBrands();
        setupPopovers();
        document.getElementById('bellDot').hidden = notifications().length === 0;

        // sidebar drawer (mobile)
        const app = document.querySelector('.app');
        const backdrop = document.createElement('div');
        backdrop.className = 'side-backdrop';
        app.appendChild(backdrop);
        const toggle = (open) => app.classList.toggle('side-open', open);
        document.getElementById('menuBtn').addEventListener('click', () => toggle(true));
        backdrop.addEventListener('click', () => toggle(false));
        side.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });

        // search
        const form = document.getElementById('topSearch');
        const input = document.getElementById('topSearchInput');
        const q = new URLSearchParams(location.search).get('q');
        if (q && opts.onSearch) input.value = q;
        if (opts.onSearch) input.addEventListener('input', () => opts.onSearch(input.value.trim()));
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const v = input.value.trim();
            if (opts.onSearch) opts.onSearch(v);
            else location.href = 'resep.html' + (v ? '?q=' + encodeURIComponent(v) : '');
        });
        return { searchValue: () => input.value.trim(), initialQuery: q || '', refreshBell: renderBell };
    }

    window.MakanApaShell = { init, openAddItem };
})();
