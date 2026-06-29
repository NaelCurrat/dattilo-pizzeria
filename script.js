document.addEventListener('DOMContentLoaded', () => {

    // --- Page Loader ---
    const loader = document.getElementById('page-loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => loader.classList.add('hidden'), 600);
        });
        setTimeout(() => loader.classList.add('hidden'), 3000);
    }

    // --- Sticky Nav ---
    const nav = document.getElementById('main-nav');
    if (nav) {
        const onScroll = () => {
            nav.classList.toggle('scrolled', window.scrollY > 50);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // --- Hamburger Menu ---
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
            });
        });
    }

    // --- Scroll Reveal ---
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        reveals.forEach(el => observer.observe(el));
    }

    // --- Pizza Overlay (Menu page) ---
    const cards = document.querySelectorAll('.menu-card');
    const overlay = document.getElementById('pizza-overlay');
    const details = document.getElementById('pizza-details');
    const closeBtn = document.getElementById('close-overlay');

    if (cards.length > 0 && overlay && details) {
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const title = card.dataset.title || card.querySelector('h3')?.innerText || '';
                const desc = card.dataset.desc || card.querySelector('p')?.innerText || '';
                const imgSrc = card.dataset.img || card.querySelector('img')?.src || '';

                details.innerHTML = `
                    <img src="${imgSrc}" alt="${title}" class="overlay-pizza-img">
                    <h4>${title}</h4>
                    <p>${desc}</p>
                `;

                overlay.style.display = 'flex';
                requestAnimationFrame(() => {
                    overlay.classList.add('show');
                });
            });
        });

        const closeOverlay = () => {
            overlay.classList.remove('show');
            setTimeout(() => {
                overlay.style.display = 'none';
            }, 300);
        };

        if (closeBtn) {
            closeBtn.addEventListener('click', closeOverlay);
        }

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeOverlay();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('show')) {
                closeOverlay();
            }
        });
    }

    // --- Smooth anchor scroll (for any # links) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});
