window.onload = function () {
    console.log("✅ All files fully loaded. Initializing system...");

    /* -------------------
       Scroll Spy Effect
    ------------------- */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 70) { // adjust for navbar height
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    /* -------------------
       Carousel Effect
    ------------------- */
    function initCarousel(container) {
        const cards = container.querySelectorAll('.carousel-card');
        const btnNext = container.querySelector('.carousel-btn.next');
        const btnPrev = container.querySelector('.carousel-btn.prev');
        const total = cards.length;
        let current = 0;

        function updateCarousel() {
            cards.forEach((card, i) => {
                const offset = i - current;
                const scale = i === current ? 1.3 : 0.8;
                const zIndex = i === current ? 10 : 5;
                const x = offset * 300;
                card.style.transform = `translateX(${x}px) scale(${scale})`;
                card.style.zIndex = zIndex;
                card.style.opacity = i === current ? 1 : 0.6;
            });
        }

        btnNext.addEventListener('click', () => {
            current = (current + 1) % total;
            updateCarousel();
        });

        btnPrev.addEventListener('click', () => {
            current = (current - 1 + total) % total;
            updateCarousel();
        });

        updateCarousel();
    }

    // Initialize all carousels
    document.querySelectorAll('.carousel-container').forEach(initCarousel);

    console.log("🚀 System initialized successfully!");
};
