/* MakanApa? — Masuk & Daftar (demo: akun disimpan di browser) */
(function () {
    'use strict';
    const M = window.MakanApa;
    const $ = (id) => document.getElementById(id);
    const loginForm = $('loginForm');
    const regForm = $('registerForm');

    /* Kalau sudah login, langsung ke dashboard */
    if (M.Auth.user()) { location.replace('dashboard.html'); return; }

    function nextUrl() {
        const n = new URLSearchParams(location.search).get('next');
        // hanya izinkan halaman internal sederhana (cegah open redirect)
        return n && /^[a-z0-9-]+\.html(\?[\w=&%.-]*)?$/i.test(n) ? n : 'dashboard.html';
    }
    // teruskan ?next ke link silang login <-> daftar
    const nx = new URLSearchParams(location.search).get('next');
    if (nx) document.querySelectorAll('#toRegister, .switch-line a[href="login.html"]').forEach((a) => { a.href += '?next=' + encodeURIComponent(nx); });

    function setErr(inputWrap, errEl, msg) {
        if (inputWrap) inputWrap.classList.toggle('invalid', !!msg);
        errEl.textContent = msg || '';
        return !msg;
    }
    function showAlert(msg) {
        $('formAlertText').textContent = msg;
        $('formAlert').hidden = !msg;
    }
    function busy(btn, on, label) {
        btn.disabled = on;
        if (on) { btn.dataset.html = btn.innerHTML; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + label; }
        else if (btn.dataset.html) btn.innerHTML = btn.dataset.html;
    }

    // tampilkan/sembunyikan kata sandi
    $('eye').addEventListener('click', () => {
        const pw = $('password');
        const show = pw.type === 'password';
        pw.type = show ? 'text' : 'password';
        $('eye').innerHTML = `<i class="fa-regular ${show ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
        $('eye').setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
    });
    $('googleBtn').addEventListener('click', () => M.toast('Masuk dengan Google belum tersedia di versi demo.', { type: 'info' }));

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    /* ---------- Login ---------- */
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            showAlert('');
            const id = $('identifier').value.trim();
            const pw = $('password').value;
            let ok = true;
            const looksPhone = /^[+\d][\d\s-]{6,}$/.test(id);
            ok = setErr($('wrapId'), $('errId'),
                !id ? 'Masukkan email atau nomor WhatsApp.' :
                looksPhone ? 'Masuk dengan nomor WhatsApp belum tersedia. Gunakan email.' :
                !EMAIL_RE.test(id) ? 'Format email belum benar.' : '') && ok;
            ok = setErr($('wrapPw'), $('errPw'), pw ? '' : 'Masukkan kata sandi.') && ok;
            if (!ok) return;
            const btn = $('submitBtn');
            busy(btn, true, 'Memproses...');
            try {
                await M.Auth.login(id, pw);
                location.href = nextUrl();
            } catch (err) {
                showAlert(err.message);
                busy(btn, false);
            }
        });
    }

    /* ---------- Daftar ---------- */
    if (regForm) {
        regForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            showAlert('');
            const name = $('name').value.trim();
            const email = $('email').value.trim();
            const pw = $('password').value;
            let ok = true;
            ok = setErr($('wrapName'), $('errName'), name.length >= 2 ? '' : 'Nama lengkap wajib diisi.') && ok;
            ok = setErr($('wrapEmail'), $('errEmail'), !email ? 'Email wajib diisi.' : !EMAIL_RE.test(email) ? 'Format email belum benar.' : '') && ok;
            ok = setErr($('wrapPw'), $('errPw'), pw.length >= 8 ? '' : 'Kata sandi minimal 8 karakter.') && ok;
            $('errTerms').textContent = $('terms').checked ? '' : 'Setujui Syarat & Privasi untuk melanjutkan.';
            ok = $('terms').checked && ok;
            if (!ok) return;
            const btn = $('submitBtn');
            busy(btn, true, 'Mendaftarkan...');
            try {
                await M.Auth.register({ name, email, password: pw });
                location.href = nextUrl();
            } catch (err) {
                showAlert(err.message);
                busy(btn, false);
            }
        });
    }
})();
