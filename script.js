/* ======================================
   BURGER MENU
   ====================================== */

document.addEventListener('DOMContentLoaded', function() {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('primary-nav');

    if (burger && nav) {
        burger.addEventListener('click', function() {
            const isOpen = nav.classList.toggle('nav--open');
            burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
        });

        nav.querySelectorAll('.nav__link').forEach(function(link) {
            link.addEventListener('click', function() {
                nav.classList.remove('nav--open');
                burger.setAttribute('aria-expanded', 'false');
                burger.setAttribute('aria-label', 'Открыть меню');
            });
        });
    }
});

/* ======================================
   FILTER FUNCTIONALITY
   ====================================== */

document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('.filters__btn');
    const articleCards = document.querySelectorAll('.article-card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.textContent.toLowerCase().trim();

                // Update active button
                filterBtns.forEach(b => {
                    b.classList.remove('filters__btn--active');
                    b.setAttribute('aria-pressed', 'false');
                });
                this.classList.add('filters__btn--active');
                this.setAttribute('aria-pressed', 'true');

                // Filter articles (basic implementation)
                articleCards.forEach(card => {
                    if (filter === 'все') {
                        card.style.display = 'block';
                        card.classList.add('fade-in');
                    } else {
                        const category = card.querySelector('.article-card__category');
                        if (category && category.textContent.toLowerCase().includes(filter)) {
                            card.style.display = 'block';
                            card.classList.add('fade-in');
                        } else {
                            card.style.display = 'none';
                            card.classList.remove('fade-in');
                        }
                    }
                });
            });
        });
    }
});

/* ======================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ====================================== */

document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        const href = e.target.getAttribute('href');
        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

/* ======================================
   LAZY LOADING FOR IMAGES
   ====================================== */

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ======================================
   KEYBOARD NAVIGATION
   ====================================== */

document.addEventListener('keydown', function(e) {
    // Skip to main content with keyboard shortcut
    if (e.altKey && e.key === 'm') {
        document.querySelector('.main').focus();
    }
});

/* ======================================
   LOAD MORE FUNCTIONALITY
   ====================================== */

const loadMoreBtn = document.querySelector('.btn--primary');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
        this.textContent = 'Загрузка...';
        this.disabled = true;

        // Simulate loading
        setTimeout(() => {
            this.textContent = 'Ещё статьи загружены!';
            setTimeout(() => {
                this.textContent = 'Загрузить ещё статьи';
                this.disabled = false;
            }, 2000);
        }, 1500);
    });
}
