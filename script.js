document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    const overlay = document.getElementById('pizza-overlay');
    const pizzaDetails = document.getElementById('pizza-details');
    const closeBtn = document.getElementById('close-overlay');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h4').innerText;
            const desc = card.querySelector('p').innerText;
            const imgSrc = card.querySelector('img').src;

            pizzaDetails.innerHTML = `
                <img src="${imgSrc}" alt="${title}" class="overlay-pizza-img">
                <h4>${title}</h4>
                <p>${desc}</p>
            `;

            overlay.style.display = 'flex';
            setTimeout(() => overlay.classList.add('show'), 10);
        });
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('show');
        setTimeout(() => overlay.style.display = 'none', 300);
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('show');
            setTimeout(() => overlay.style.display = 'none', 300);
        }
    });
});