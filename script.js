let currentProduct = {};
let cartItems = 0;

function openProductModal(title, description, price, image) {
    currentProduct = { title, description, price, image };
    const titleEl = document.getElementById('modalTitle');
    const descEl = document.getElementById('modalDescription');
    const priceEl = document.getElementById('modalPrice');
    const imgEl = document.getElementById('modalImage');

    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = description;
    if (priceEl) priceEl.textContent = '$' + Number(price).toFixed(2);
    if (imgEl) imgEl.src = image || '';

    const modal = document.getElementById('productModal');
    if (modal) modal.style.display = 'flex';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) modal.style.display = 'none';
}

function addToCart() {
    cartItems++;
    const cartCountEl = document.querySelector('.cart-count');
    if (cartCountEl) {
        cartCountEl.textContent = cartItems;
        cartCountEl.style.animation = 'pulse 0.5s ease-in-out';
        setTimeout(() => cartCountEl.style.animation = '', 500);
    }
    closeProductModal();
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('productModal');
    if (modal && event.target === modal) {
        closeProductModal();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    console.log('StyleHub website loaded successfully!');

    const carousel = document.querySelector('#heroCarousel');
    if (carousel) {
        const carouselInner = carousel.querySelector('.carousel-inner');
        const slides = carousel.querySelectorAll('.carousel-item');
        const prevBtn = carousel.querySelector('.carousel-control-prev');
        const nextBtn = carousel.querySelector('.carousel-control-next');
        const indicators = carousel.querySelectorAll('.carousel-indicators .indicator');

        let currentIndex = 0;
        let slideInterval = null;
        const slideDelay = 4000;

        function goToSlide(index) {
            if (!carouselInner || slides.length === 0) return;
            const safeIndex = ((index % slides.length) + slides.length) % slides.length;
            carouselInner.style.transform = `translateX(-${safeIndex * 100}%)`;
            slides.forEach((slide, i) => slide.classList.toggle('active', i === safeIndex));
            if (indicators.length) indicators.forEach((btn, i) => btn.classList.toggle('active', i === safeIndex));
            currentIndex = safeIndex;
        }

        function nextSlide() {
            goToSlide(currentIndex + 1);
        }

        function prevSlide() {
            goToSlide(currentIndex - 1);
        }

        function startAutoSlide() {
            stopAutoSlide();
            slideInterval = setInterval(nextSlide, slideDelay);
        }

        function stopAutoSlide() {
            if (slideInterval) {
                clearInterval(slideInterval);
                slideInterval = null;
            }
        }

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoSlide(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoSlide(); });

        if (indicators.length) {
            indicators.forEach((btn, index) => {
                btn.addEventListener('click', () => {
                    goToSlide(index);
                    startAutoSlide();
                });
            });
        }
        let startX = 0;
        let isTouching = false;
        carouselInner?.addEventListener('touchstart', (e) => {
            stopAutoSlide();
            isTouching = true;
            startX = e.touches[0].clientX;
        });
        carouselInner?.addEventListener('touchmove', (e) => {
            if (!isTouching) return;
            const dx = e.touches[0].clientX - startX;

        });
        carouselInner?.addEventListener('touchend', (e) => {
            isTouching = false;
            const dx = (e.changedTouches[0].clientX - startX);
            if (Math.abs(dx) > 50) {
                if (dx < 0) nextSlide(); else prevSlide();
            }
            startAutoSlide();
        });

        goToSlide(0);
        startAutoSlide();
    }

    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    if (searchInput && searchBtn) {
        function performSearch(term) {
            if (term) {
                console.log(`Searching for: ${term}`);
                alert(`Searching for: ${term}`);
            }
        }
        searchBtn.addEventListener('click', () => performSearch(searchInput.value.trim()));
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch(searchInput.value.trim());
        });
    }

    const cartIcon = document.querySelector('.cart-icon');
    const cartCountEl = document.querySelector('.cart-count');
    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            alert(cartItems === 0 ? 'Your cart is empty!' : `You have ${cartItems} items in your cart!`);
        });
    }
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('a');
        const menu = dropdown.querySelector('.dropdown-menu');
        if (toggle && menu) {
            toggle.addEventListener('click', (e) => {

                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdowns.forEach(d => {
                        if (d !== dropdown) {
                            const otherMenu = d.querySelector('.dropdown-menu');
                            if (otherMenu) otherMenu.style.display = 'none';
                        }
                    });
                    menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
                }
            });
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });

                if (navMenu && navMenu.classList.contains('active') && navToggle) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            }
        });
    });

    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        });
    }

    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.parentElement;
            faqItem.classList.toggle('active');
        });
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});
