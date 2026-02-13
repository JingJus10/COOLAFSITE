document.addEventListener('DOMContentLoaded', function() {
    // ==========================================
    // DOM Elements
    // ==========================================
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');
    const loadingScreen = document.getElementById('loading-screen');
    const progressBar = document.getElementById('progress-bar');
    const backToTop = document.getElementById('back-to-top');
    const cookieBanner = document.getElementById('cookie-banner');

    const acceptCookies = document.getElementById('accept-cookies');
    const declineCookies = document.getElementById('decline-cookies');
    const sliderHandles = document.querySelectorAll('.slider-handle');
    const learnMoreBtn = document.getElementById('learn-more-btn');
    const contactForm = document.querySelector('.contact-form');
    const newsletterForm = document.querySelector('.newsletter-form');

    // ==========================================
    // Loading Screen
    // ==========================================
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 500);
    });

    // ==========================================
    // Progress Bar
    // ==========================================
    function updateProgressBar() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }

    window.addEventListener('scroll', updateProgressBar);

    // ==========================================
    // Cookie Banner
    // ==========================================
    function showCookieBanner() {
        if (!localStorage.getItem('cookiesAccepted') && !localStorage.getItem('cookiesDeclined')) {
            setTimeout(() => {
                cookieBanner.classList.add('show');
            }, 1000);
        }
    }

    acceptCookies.addEventListener('click', function() {
        localStorage.setItem('cookiesAccepted', 'true');
        cookieBanner.classList.remove('show');
    });

    declineCookies.addEventListener('click', function() {
        localStorage.setItem('cookiesDeclined', 'true');
        cookieBanner.classList.remove('show');
    });

    showCookieBanner();

    // ==========================================
    // Smooth Scroll Navigation

    // ==========================================
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Update active nav link
                navLinks.forEach(link => link.classList.remove('active'));
                this.classList.add('active');
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                
                // Smooth scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Learn More button
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active nav link
                navLinks.forEach(link => link.classList.remove('active'));
                const aboutLink = document.querySelector('.nav-link[href="#about"]');
                if (aboutLink) {
                    aboutLink.classList.add('active');
                }
            }
        });
    }

    // ==========================================
    // Active Section Detection on Scroll
    // ==========================================
    function updateActiveNavOnScroll() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavOnScroll);

    // ==========================================
    // Hamburger Menu
    // ==========================================
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        const isExpanded = this.classList.contains('active');
        this.setAttribute('aria-expanded', isExpanded);
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });

    // Keyboard support for hamburger
    hamburger.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });

    // ==========================================
    // Navbar Background on Scroll
    // ==========================================
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // Back to Top Button
    // ==========================================
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================
    // Before/After Slider
    // ==========================================
    sliderHandles.forEach(handle => {
        const container = handle.closest('.before-after-container');
        const beforeImage = container.querySelector('.before-image');
        let isDragging = false;

        function updateSlider(x) {
            const rect = container.getBoundingClientRect();
            let percentage = ((x - rect.left) / rect.width) * 100;
            percentage = Math.max(0, Math.min(100, percentage));
            
            handle.style.left = percentage + '%';
            beforeImage.style.width = percentage + '%';
            handle.setAttribute('aria-valuenow', Math.round(percentage));
        }

        handle.addEventListener('mousedown', function(e) {
            isDragging = true;
            e.preventDefault();
        });

        handle.addEventListener('touchstart', function(e) {
            isDragging = true;
        });

        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            updateSlider(e.clientX);
        });

        document.addEventListener('touchmove', function(e) {
            if (!isDragging) return;
            updateSlider(e.touches[0].clientX);
        });

        document.addEventListener('mouseup', function() {
            isDragging = false;
        });

        document.addEventListener('touchend', function() {
            isDragging = false;
        });

        // Keyboard support
        handle.addEventListener('keydown', function(e) {
            const currentValue = parseInt(this.getAttribute('aria-valuenow'));
            let newValue = currentValue;

            if (e.key === 'ArrowLeft') {
                newValue = Math.max(0, currentValue - 5);
            } else if (e.key === 'ArrowRight') {
                newValue = Math.min(100, currentValue + 5);
            }

            if (newValue !== currentValue) {
                e.preventDefault();
                this.style.left = newValue + '%';
                beforeImage.style.width = newValue + '%';
                this.setAttribute('aria-valuenow', newValue);
            }
        });

        // Click on container to jump
        container.addEventListener('click', function(e) {
            if (e.target === handle || e.target.closest('.slider-handle')) return;
            updateSlider(e.clientX);
        });
    });

    // ==========================================
    // Contact Form
    // ==========================================
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                // Show success message
                alert(`Thank you, ${name}! Your message has been sent successfully. I'll get back to you soon!`);
                contactForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    // ==========================================
    // Newsletter Form
    // ==========================================
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('newsletter-email').value;
            
            if (email) {
                alert('Thank you for subscribing! You\'ll receive fitness tips and updates soon.');
                newsletterForm.reset();
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }

    // ==========================================
    // Scroll Animations (Intersection Observer)
    // ==========================================
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Element is visible - animate in
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            } else {
                // Element is not visible - reset animation
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
            }
        });
    }, observerOptions);

    // Observe cards and elements
    const animatedElements = document.querySelectorAll('.blog-card, .portfolio-card, .testimonial-card, .transformation-card, .video-card, .contact-item, .stat-box');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });


    // ==========================================
    // Pull to Refresh (Mobile)
    // ==========================================
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    });

    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].clientY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 100;
        const diff = touchStartY - touchEndY;
        
        // Pull down to refresh (only at top of page)
        if (touchEndY > touchStartY + swipeThreshold && window.scrollY === 0) {
            // Optional: Add pull-to-refresh functionality
            console.log('Pull to refresh triggered');
        }
    }

    // ==========================================
    // Initialize
    // ==========================================
    // Set initial active nav link
    const homeLink = document.querySelector('.nav-link[href="#home"]');
    if (homeLink) {
        homeLink.classList.add('active');
    }

    // Console welcome message
    console.log('%c👋 Welcome to Coach Jus Fitness!', 'color: #c0392b; font-size: 20px; font-weight: bold;');
    console.log('%c💪 Ready to transform your body and life?', 'color: #e74c3c; font-size: 14px;');
});
