document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile menu toggle
    const menuBtn = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    const menuIcon = menuBtn.querySelector('i');

    function setMenu(open) {
        navLinks.classList.toggle('active', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuIcon.classList.toggle('fa-bars', !open);
        menuIcon.classList.toggle('fa-xmark', open);
    }
    menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

    // 2. Smooth scroll dengan offset header sticky
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const id = anchor.getAttribute('href');
            if (id === '#' || anchor.hasAttribute('data-soon')) return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
            history.replaceState(null, '', id);
        });
    });

    // 3. Scroll spy: elemen tujuan diambil dari link navigasi (termasuk #resep-cerdas)
    const spyLinks = [...navLinks.querySelectorAll('a[href^="#"]')];
    const spyTargets = spyLinks.map((a) => document.querySelector(a.getAttribute('href')));

    function updateSpy() {
        let current = 0;
        spyTargets.forEach((el, i) => {
            if (el && el.getBoundingClientRect().top <= 140) current = i;
        });
        spyLinks.forEach((a, i) => a.classList.toggle('active', i === current));
    }
    window.addEventListener('scroll', updateSpy, { passive: true });
    updateSpy();

    // 4. Tab resep di mockup (hanya tampilan)
    document.querySelectorAll('.recipe-tabs').forEach((tabs) => {
        tabs.addEventListener('click', (e) => {
            const tab = e.target.closest('.recipe-tab');
            if (!tab) return;
            tabs.querySelectorAll('.recipe-tab').forEach((t) => {
                t.classList.toggle('active', t === tab);
                t.setAttribute('aria-selected', String(t === tab));
            });
        });
    });

    // 5. Reveal saat scroll
    const items = document.querySelectorAll('.feature-row, .step-card, .cta-banner, .section-header');
    items.forEach((el) => el.classList.add('reveal'));
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
        }, { threshold: 0.12 });
        items.forEach((el) => io.observe(el));
    } else {
        items.forEach((el) => el.classList.add('in'));
    }
});
