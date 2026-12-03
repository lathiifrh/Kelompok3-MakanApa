/* ==========================================================
   MakanApa? — shared helpers: storage, auth (demo), inventory,
   dates, toast, modal, brand logo.
   Semua data disimpan di localStorage browser (tanpa backend).
   ========================================================== */
(function () {
    'use strict';

    /* ---------- Config ---------- */
    const CONFIG = {
        requireAuth: true,                      // false = halaman app bisa dibuka tanpa login
        logoSrc: 'assets/makanapalogofull.png'  // taruh logo PNG-mu di sini; kalau tidak ada, logo teks dipakai
    };

    /* ---------- Safe storage ---------- */
    const mem = {};
    const KEYS = {
        users: 'makanapa.users',
        session: 'makanapa.session',
        inventory: 'makanapa.inventory.v1',
        prefs: 'makanapa.prefs',
        selected: 'makanapa.selected',
        saved: 'makanapa.saved'
    };
    function read(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return key in mem ? mem[key] : fallback;
        }
    }
    function write(key, value) {
        mem[key] = value;
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    }

    /* ---------- Utils ---------- */
    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const uid = () => Math.random().toString(36).slice(2, 10);
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    function parseISO(iso) {
        const [y, m, d] = iso.split('-').map(Number);
        return new Date(y, m - 1, d);
    }
    function toISO(date) {
        const p = (n) => String(n).padStart(2, '0');
        return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
    }
    function today() {
        const t = new Date();
        return new Date(t.getFullYear(), t.getMonth(), t.getDate());
    }
    function addDays(n) {
        const t = today();
        t.setDate(t.getDate() + n);
        return toISO(t);
    }
    function daysBetween(iso) { // iso - today
        return Math.round((parseISO(iso) - today()) / 86400000);
    }
    function fmtShort(iso) {
        const d = parseISO(iso);
        return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
    }
    function idNumber(n) { return Number(n).toLocaleString('id-ID'); }
    function initials(name) {
        return String(name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
    }

    /* ---------- Brand logo ---------- */
    function brandHTML() {
        const fallback = '<img class="brand-mark" src="assets/logo-icon.png?v=2" alt=""><span class="brand-text">Makan<b>Apa?</b></span>';
        return `<img class="brand-img" src="${CONFIG.logoSrc}" alt="MakanApa?" ` +
            `onerror="this.outerHTML=window.MakanApa.brandFallback">`;
    }
    function renderBrands() {
        document.querySelectorAll('[data-brand]').forEach((el) => {
            el.innerHTML = brandHTML();
            el.classList.add('brand');
        });
    }

    /* ---------- Toast ---------- */
    function toast(message, opts) {
        opts = opts || {};
        let stack = document.querySelector('.toast-stack');
        if (!stack) {
            stack = document.createElement('div');
            stack.className = 'toast-stack';
            stack.setAttribute('aria-live', 'polite');
            document.body.appendChild(stack);
        }
        const type = opts.type || 'success';
        const icon = { success: 'fa-circle-check', error: 'fa-circle-exclamation', info: 'fa-circle-info' }[type];
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${esc(message)}</span>`;
        let timer;
        const remove = () => { clearTimeout(timer); el.remove(); };
        if (opts.action) {
            const b = document.createElement('button');
            b.textContent = opts.action.label;
            b.addEventListener('click', () => { opts.action.onClick(); remove(); });
            el.appendChild(b);
        }
        stack.appendChild(el);
        timer = setTimeout(remove, opts.duration || (opts.action ? 6000 : 3200));
        return remove;
    }

    /* ---------- Modal ---------- */
    function openModal(html, opts) {
        opts = opts || {};
        const wrap = document.createElement('div');
        wrap.className = 'modal-backdrop';
        wrap.innerHTML = `<div class="modal ${opts.cls || ''}" role="dialog" aria-modal="true" aria-label="${esc(opts.label || 'Dialog')}">${html}</div>`;
        document.body.appendChild(wrap);
        document.body.classList.add('modal-open');
        const onKey = (e) => { if (e.key === 'Escape') close(); };
        function close() {
            document.removeEventListener('keydown', onKey);
            wrap.remove();
            if (!document.querySelector('.modal-backdrop')) document.body.classList.remove('modal-open');
            if (opts.onClose) opts.onClose();
        }
        document.addEventListener('keydown', onKey);
        wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) close(); });
        wrap.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
        requestAnimationFrame(() => wrap.classList.add('show'));
        const focusable = wrap.querySelector('input:not([type=hidden]), select, textarea');
        if (focusable) focusable.focus();
        return { el: wrap.firstElementChild, close };
    }
    function confirmModal(title, text, confirmLabel) {
        return new Promise((resolve) => {
            let done = false;
            const m = openModal(
                `<div class="modal-head"><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></div>
                 <div class="modal-actions">
                   <button class="btn btn-outline" data-close>Batal</button>
                   <button class="btn btn-orange" data-ok>${esc(confirmLabel || 'Ya')}</button>
                 </div>`,
                { label: title, onClose: () => { if (!done) resolve(false); } }
            );
            m.el.querySelector('[data-ok]').addEventListener('click', () => { done = true; resolve(true); m.close(); });
        });
    }

    /* ---------- Auth (DEMO — hanya di browser, bukan keamanan sungguhan) ---------- */
    async function hash(text, salt) {
        const data = salt + '::' + text;
        try {
            if (window.crypto && crypto.subtle) {
                const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
                return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
            }
        } catch (e) { /* fall through */ }
        let h = 5381;
        for (let i = 0; i < data.length; i++) h = ((h << 5) + h) ^ data.charCodeAt(i);
        return 'x' + (h >>> 0).toString(16);
    }
    const Auth = {
        user() { return read(KEYS.session, null); },
        async register({ name, email, password }) {
            const users = read(KEYS.users, []);
            const mail = email.trim().toLowerCase();
            if (users.some((u) => u.email === mail)) throw new Error('Email ini sudah terdaftar. Silakan masuk.');
            const salt = uid() + uid();
            const user = { id: uid(), name: name.trim(), email: mail, salt, pass: await hash(password, salt) };
            users.push(user);
            write(KEYS.users, users);
            write(KEYS.session, { id: user.id, name: user.name, email: user.email });
            return user;
        },
        async login(identifier, password) {
            const users = read(KEYS.users, []);
            const id = identifier.trim().toLowerCase();
            const user = users.find((u) => u.email === id);
            if (!user) throw new Error('Akun tidak ditemukan. Cek lagi emailnya atau daftar dulu.');
            if ((await hash(password, user.salt)) !== user.pass) throw new Error('Kata sandi salah. Coba lagi ya.');
            write(KEYS.session, { id: user.id, name: user.name, email: user.email });
            return user;
        },
        logout() {
            try { localStorage.removeItem(KEYS.session); } catch (e) { /* noop */ }
            delete mem[KEYS.session];
        },
        guard() {
            if (!CONFIG.requireAuth || Auth.user()) return true;
            const here = location.pathname.split('/').pop() || 'dashboard.html';
            location.replace('login.html?next=' + encodeURIComponent(here + location.search));
            return false;
        }
    };

    /* ---------- Inventory ---------- */
    // Nama bahan -> key resep. Urutan penting (yang lebih spesifik di atas).
    const KEYWORDS = [
        ['bawang putih', 'bawangputih'], ['bawang merah', 'bawangmerah'], ['cabai rawit', 'cabairawit'], ['cabe rawit', 'cabairawit'],
        ['cabai merah', 'cabaimerah'], ['cabe merah', 'cabaimerah'], ['saus tiram', 'saustiram'], ['kecap', 'kecap'],
        ['kaldu', 'kaldu'], ['daun salam', 'daunsalam'], ['daun jeruk', 'daunjeruk'], ['minyak', 'minyak'],
        ['bayam', 'bayam'], ['telur', 'telur'], ['tempe', 'tempe'], ['tahu', 'tahu'], ['tomat', 'tomat'],
        ['ayam', 'ayam'], ['ikan', 'ikan'], ['susu', 'susu'], ['wortel', 'wortel'], ['keju', 'keju'],
        ['kemangi', 'kemangi'], ['garam', 'garam'], ['beras', 'beras']
    ];
    function keyFor(name) {
        const n = String(name).toLowerCase();
        for (const [kw, key] of KEYWORDS) if (n.includes(kw)) return key;
        return n.replace(/[^a-z0-9]+/g, '');
    }
    const STAPLES = ['garam', 'kaldu', 'minyak', 'beras'];
    const ZONES = { chiller: 'Chiller', freezer: 'Freezer', pantry: 'Rak Pantry' };

    function seedInventory() {
        const mk = (key, name, qty, unit, zone, place, days, added, soon, extra) => Object.assign({
            id: uid(), key, name, qty, unit, zone, place, expiry: addDays(days), addedAt: addDays(-added),
            useSoon: soon, saveGrams: 100, price: 0, icon: 'fa-utensils'
        }, extra || {});
        return [
            mk('bayam', 'Bayam Segar', 2, 'ikat', 'chiller', 'Lemari Sayur', 0, 2, true, { icon: 'fa-leaf', saveGrams: 150, price: 5000 }),
            mk('tempe', 'Tempe Kedelai Segar', 1, 'papan', 'chiller', 'Chiller', 1, 3, true, { icon: 'fa-table-cells-large', saveGrams: 100, price: 5000 }),
            mk('telur', 'Telur Ayam Negeri', 10, 'butir', 'chiller', 'Pintu Kulkas', 2, 4, true, { icon: 'fa-egg', saveGrams: 120, price: 28000 }),
            mk('tomat', 'Tomat Merah Segar', 4, 'buah', 'chiller', 'Rak Sayur', 2, 3, true, { icon: 'fa-apple-whole', saveGrams: 110, price: 8000 }),
            mk('ayam', 'Daging Dada Ayam', 500, 'gram', 'freezer', 'Freezer', 4, 6, false, { icon: 'fa-drumstick-bite', price: 32000 }),
            mk('ikan', 'Ikan Dori Fillet', 300, 'gram', 'freezer', 'Freezer', 25, 5, false, { icon: 'fa-fish', price: 28000 }),
            mk('susu', 'Susu UHT Full Cream', 1, 'kotak (950ml)', 'chiller', 'Pintu Kulkas Utama', 5, 2, false, { icon: 'fa-glass-water', price: 19000 }),
            mk('wortel', 'Wortel Organik', 300, 'gram', 'chiller', 'Lemari Sayur', 8, 3, false, { icon: 'fa-carrot', price: 9000 }),
            mk('tahu', 'Tahu Sutra Putih', 1, 'kotak', 'chiller', 'Chiller Kulkas', -1, 6, false, { icon: 'fa-triangle-exclamation', price: 6500 }),
            mk('cabaimerah', 'Cabai Merah Keriting', 100, 'gram', 'chiller', 'Rak Sayur', 4, 2, false, { icon: 'fa-pepper-hot', price: 7000 }),
            mk('cabairawit', 'Cabai Rawit', 50, 'gram', 'chiller', 'Rak Sayur', 6, 2, false, { icon: 'fa-pepper-hot', price: 5000 }),
            mk('bawangputih', 'Bawang Putih', 250, 'gram', 'pantry', 'Rak Pantry', 20, 7, false, { icon: 'fa-seedling', price: 10000 }),
            mk('bawangmerah', 'Bawang Merah', 250, 'gram', 'pantry', 'Rak Pantry', 14, 7, false, { icon: 'fa-seedling', price: 12000 }),
            mk('kecap', 'Kecap Manis', 1, 'botol', 'pantry', 'Rak Pantry', 120, 30, false, { icon: 'fa-bottle-droplet', price: 15000 }),
            mk('garam', 'Garam Dapur', 1, 'bungkus', 'pantry', 'Rak Pantry', 300, 40, false, { icon: 'fa-jar', price: 4000 }),
            mk('kaldu', 'Kaldu Jamur', 1, 'bungkus', 'pantry', 'Rak Pantry', 150, 20, false, { icon: 'fa-jar', price: 9000 }),
            mk('minyak', 'Minyak Goreng', 1, 'liter', 'pantry', 'Rak Pantry', 90, 14, false, { icon: 'fa-bottle-droplet', price: 18000 }),
            mk('beras', 'Beras Putih', 3, 'kg', 'pantry', 'Rak Pantry', 180, 10, false, { icon: 'fa-wheat-awn', price: 45000 })
        ];
    }

    const Store = {
        items() {
            let items = read(KEYS.inventory, null);
            if (!Array.isArray(items)) { items = seedInventory(); write(KEYS.inventory, items); }
            return items;
        },
        save(items) { write(KEYS.inventory, items); },
        add(item) {
            const items = Store.items();
            const full = Object.assign({
                id: uid(), key: keyFor(item.name), zone: 'chiller', place: ZONES[item.zone] || 'Chiller',
                addedAt: toISO(today()), useSoon: false, saveGrams: 100, price: 0, icon: 'fa-utensils'
            }, item);
            const d = daysBetween(full.expiry);
            if (d >= 0 && d <= 3 && item.useSoon === undefined) full.useSoon = true;
            items.push(full);
            Store.save(items);
            return full;
        },
        update(id, patch) {
            const items = Store.items();
            const it = items.find((i) => i.id === id);
            if (it) { Object.assign(it, patch); Store.save(items); }
            return it;
        },
        remove(id) {
            const items = Store.items();
            const idx = items.findIndex((i) => i.id === id);
            if (idx < 0) return null;
            const [removed] = items.splice(idx, 1);
            Store.save(items);
            return { item: removed, index: idx };
        },
        restore(entry) {
            const items = Store.items();
            items.splice(Math.min(entry.index, items.length), 0, entry.item);
            Store.save(items);
        },
        daysLeft(it) { return daysBetween(it.expiry); },
        status(it) {
            if (daysBetween(it.expiry) < 0) return 'expired';
            return it.useSoon ? 'soon' : 'fresh';
        },
        stats() {
            const items = Store.items();
            const s = { total: items.length, fresh: 0, soon: 0, expired: 0, zones: { chiller: 0, freezer: 0, pantry: 0 }, wasteRp: 0, maxSoonDays: 0 };
            items.forEach((it) => {
                const st = Store.status(it);
                s[st]++;
                if (s.zones[it.zone] !== undefined) s.zones[it.zone]++;
                if (st === 'expired') s.wasteRp += Number(it.price) || 0;
                if (st === 'soon') s.maxSoonDays = Math.max(s.maxSoonDays, Math.max(0, Store.daysLeft(it)));
            });
            s.usablePct = s.total ? Math.round(((s.fresh + s.soon) / s.total) * 100) : 0;
            s.primePct = s.total ? Math.round((s.fresh / s.total) * 100) : 0;
            return s;
        }
    };

    /* ---------- Prefs & misc ---------- */
    const Prefs = {
        get() { return Object.assign({ spice: 'any', maxTime: 0 }, read(KEYS.prefs, {})); },
        set(p) { write(KEYS.prefs, p); }
    };
    const Saved = {
        all() { return read(KEYS.saved, []); },
        has(id) { return Saved.all().includes(id); },
        toggle(id) {
            const list = Saved.all();
            const i = list.indexOf(id);
            if (i >= 0) list.splice(i, 1); else list.push(id);
            write(KEYS.saved, list);
            return i < 0;
        }
    };

    /* ---------- "Segera hadir" links ---------- */
    document.addEventListener('click', (e) => {
        const a = e.target.closest('a[data-soon]');
        if (a) {
            e.preventDefault();
            toast('Halaman ini belum tersedia — segera hadir ya.', { type: 'info' });
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        renderBrands();
        document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
    });

    window.MakanApa = {
        CONFIG, KEYS, read, write, esc, uid, parseISO, toISO, today, addDays, daysBetween, fmtShort, idNumber, initials,
        keyFor, STAPLES, ZONES, toast, openModal, confirmModal, Auth, Store, Prefs, Saved, renderBrands,
        brandFallback: '<img class="brand-mark" src="assets/logo-icon.png?v=2" alt=""><span class="brand-text">Makan<b>Apa?</b></span>'
    };
})();
