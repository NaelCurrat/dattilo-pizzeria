/* ============================================================
   DATTILO PIZZERIA — GSAP + ScrollTrigger Animations
   Digital Cover-inspired: text reveals, clip-path, parallax
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Loader ---
    const loader = document.getElementById('loader');
    if (loader) {
        const hide = () => { loader.classList.add('hidden'); };
        window.addEventListener('load', () => setTimeout(hide, 800));
        setTimeout(hide, 3000);
    }

    // --- Custom Cursor ---
    const cursor = document.getElementById('cursor');
    if (cursor && window.matchMedia('(hover: hover)').matches) {
        let cx = 0, cy = 0, tx = 0, ty = 0;
        document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
        (function loop() {
            cx += (tx - cx) * 0.15;
            cy += (ty - cy) * 0.15;
            cursor.style.left = cx + 'px';
            cursor.style.top = cy + 'px';
            requestAnimationFrame(loop);
        })();
        document.querySelectorAll('a, button, .menu-card').forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    // --- Sticky Nav ---
    const nav = document.getElementById('nav');
    if (nav) {
        const check = () => nav.classList.toggle('scrolled', window.scrollY > 60);
        window.addEventListener('scroll', check, { passive: true });
        check();
    }

    // --- Hamburger ---
    const burger = document.getElementById('burger');
    const mobMenu = document.getElementById('mob-menu');
    if (burger && mobMenu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            mobMenu.classList.toggle('open');
            document.body.style.overflow = mobMenu.classList.contains('open') ? 'hidden' : '';
        });
        mobMenu.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => {
                burger.classList.remove('active');
                mobMenu.classList.remove('open');
                document.body.style.overflow = '';
            })
        );
    }

    // --- GSAP Animations (only on index with GSAP loaded) ---
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReduced) {
        gsap.registerPlugin(ScrollTrigger);

        // Hero parallax image
        const heroImg = document.querySelector('.hero-img');
        if (heroImg) {
            gsap.to(heroImg, {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }

        // Hero title — words slide up
        gsap.utils.toArray('.hero-title [data-anim="title"]').forEach((row, i) => {
            const word = row.querySelector('.title-word');
            if (word) {
                gsap.to(word, {
                    y: 0,
                    duration: 1.2,
                    delay: 0.8 + i * 0.15,
                    ease: 'power4.out'
                });
            }
        });

        // Hero fade elements
        gsap.utils.toArray('.hero-content [data-anim="fade"]').forEach((el, i) => {
            gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 1,
                delay: 1.4 + i * 0.2,
                ease: 'power3.out'
            });
        });

        // Scroll indicator
        const scrollInd = document.querySelector('.scroll-indicator');
        if (scrollInd) {
            gsap.to(scrollInd, { opacity: 1, y: 0, duration: 1, delay: 2, ease: 'power3.out' });
        }

        // --- Scroll-triggered title reveals ---
        gsap.utils.toArray('[data-anim="title"]').forEach(row => {
            if (row.closest('.hero-title')) return;
            const word = row.querySelector('.title-word');
            if (!word) return;
            gsap.to(word, {
                y: 0,
                duration: 1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: row,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // --- Scroll-triggered fade elements ---
        gsap.utils.toArray('[data-anim="fade"]').forEach(el => {
            if (el.closest('.hero-content') || el.closest('.scroll-indicator')) return;
            gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // --- Cards stagger ---
        gsap.utils.toArray('[data-anim="card"]').forEach((card, i) => {
            gsap.to(card, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 88%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // --- Gallery clip-path reveal ---
        gsap.utils.toArray('[data-anim="img-reveal"] .gallery-clip').forEach(clip => {
            gsap.to(clip, {
                clipPath: 'inset(0% 0 0 0)',
                duration: 1.2,
                ease: 'power4.inOut',
                scrollTrigger: {
                    trigger: clip,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // --- Gallery image parallax ---
        gsap.utils.toArray('.gallery-clip img').forEach(img => {
            gsap.to(img, {
                y: -30,
                ease: 'none',
                scrollTrigger: {
                    trigger: img.closest('.gallery-card'),
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        });

    } else if (!prefersReduced) {
        // Fallback: IntersectionObserver for pages without GSAP
        const reveals = document.querySelectorAll('.reveal, [data-anim="fade"], [data-anim="card"]');
        if (reveals.length) {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        e.target.classList.add('visible');
                        e.target.style.opacity = '1';
                        e.target.style.transform = 'none';
                        obs.unobserve(e.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
            reveals.forEach(el => obs.observe(el));
        }
    }

    // --- Menu Card Overlay ---
    const cards = document.querySelectorAll('.menu-card');
    const overlay = document.getElementById('pizza-overlay');
    const details = document.getElementById('pizza-details');
    const closeBtn = document.getElementById('close-overlay');

    if (cards.length && overlay && details) {
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const t = card.dataset.title || '';
                const d = card.dataset.desc || '';
                const src = card.dataset.img || '';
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
            setTimeout(() => { overlay.style.display = 'none'; }, 350);
        };

        if (closeBtn) closeBtn.addEventListener('click', close);
        overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && overlay.classList.contains('show')) close();
        });
    }

});
