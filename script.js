document.addEventListener('DOMContentLoaded', () => {

    // --- Loader ---
    const loader = document.getElementById('page-loader');
    if (loader) {
        const hide = () => loader.classList.add('hidden');
        window.addEventListener('load', () => setTimeout(hide, 500));
        setTimeout(hide, 2500);
    }

    // --- Sticky Nav ---
    const nav = document.getElementById('main-nav');
    if (nav) {
        const check = () => nav.classList.toggle('scrolled', window.scrollY > 60);
        window.addEventListener('scroll', check, { passive: true });
        check();
    }

    // --- Hamburger ---
    const burger = document.getElementById('hamburger');
    const mobile = document.getElementById('mobile-menu');
    if (burger && mobile) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            mobile.classList.toggle('open');
            document.body.style.overflow = mobile.classList.contains('open') ? 'hidden' : '';
        });
        mobile.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => {
                burger.classList.remove('active');
                mobile.classList.remove('open');
                document.body.style.overflow = '';
            })
        );
    }

    // --- Scroll Reveal ---
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
        reveals.forEach(el => obs.observe(el));
    }

    // --- Menu Card Overlay ---
    const cards = document.querySelectorAll('.menu-card');
    const overlay = document.getElementById('pizza-overlay');
    const details = document.getElementById('pizza-details');
    const closeBtn = document.getElementById('close-overlay');

    if (cards.length && overlay && details) {
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const t = card.dataset.title || card.querySelector('h3')?.textContent || '';
                const d = card.dataset.desc || card.querySelector('p')?.textContent || '';
                const src = card.dataset.img || card.querySelector('img')?.src || '';
                details.innerHTML =
                    '<img src="' + src + '" alt="' + t + '" class="overlay-pizza-img">' +
                    '<h4>' + t + '</h4>' +
                    '<p>' + d + '</p>';
                overlay.style.display = 'flex';
                requestAnimationFrame(() => overlay.classList.add('show'));
            });
        });

        const close = () => {
            overlay.classList.remove('show');
            setTimeout(() => overlay.style.display = 'none', 350);
        };

        if (closeBtn) closeBtn.addEventListener('click', close);
        overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && overlay.classList.contains('show')) close();
        });
    }

    // --- Smooth anchor scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

});
