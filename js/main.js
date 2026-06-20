// ===== main.js =====
// ===== CLEAN VERSION =====

'use strict';

document.addEventListener('DOMContentLoaded', function() {

    // ========== 1. HEADER SCROLL EFFECT ==========
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
                navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.classList.remove('navbar-scrolled');
                navbar.style.backgroundColor = '#ffffff';
                navbar.style.backdropFilter = 'none';
            }
        });
    }

    // ========== 2. CLOSE MOBILE MENU ON LINK CLICK ==========
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.getElementById('navbarMain');
    if (navbarCollapse) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                    new bootstrap.Collapse(navbarCollapse).hide();
                }
            });
        });
    }

    // ========== 3. SMOOTH SCROLL FOR INTERNAL LINKS (SKIP "#") ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === "#") return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ========== 4. DARK MODE TOGGLE ==========
    const themeToggle = document.getElementById('theme-toggle');
    const searchIcon = document.getElementById('search-icon');

    if (themeToggle) {
        // Restore saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        themeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            document.body.classList.toggle('dark-mode');

            if (document.body.classList.contains('dark-mode')) {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'dark');
            } else {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // ========== 5. SEARCH ICON PLACEHOLDER ==========
    if (searchIcon) {
        searchIcon.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Search functionality will be added later.');
        });
    }

    // ========== 6. TYPING EFFECT FOR THREE PHRASES ==========
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const phrases = ['DigitMarketing', 'Brand Identity', 'Creative Agency'];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = '';

        function typeEffect() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                currentText = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentText = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            typingElement.textContent = currentText;

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(typeEffect, 500);
            } else {
                const speed = isDeleting ? 50 : 100;
                setTimeout(typeEffect, speed);
            }
        }

        typeEffect();
    }

    // ========== 7. FAQ ACCORDION (MANUAL) ==========
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ========== 8. TESTIMONIALS CAROUSEL (OWL CAROUSEL) ==========
    $(document).ready(function() {
        $('#testimonial-carousel').owlCarousel({
            loop: true,
            margin: 30,
            nav: false,
            dots: true,
            autoplay: true,
            autoplayTimeout: 5000,
            autoplayHoverPause: true,
            responsive: {
                0: { items: 1 },
                768: { items: 1 },
                992: { items: 1 }
            }
        });
    });

    // ========== 9. BACK TO TOP BUTTON ==========
    window.onscroll = function() {
        scrollFunction();
    };

    function scrollFunction() {
        const movetop = document.getElementById("movetop");
        if (movetop) {
            if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
                movetop.style.display = "block";
            } else {
                movetop.style.display = "none";
            }
        }
    }

    window.topFunction = function() {
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    };
});