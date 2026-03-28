/* 
   CYBER SHIELD | JavaScript Functionality
   - Navbar Scroll Effect
   - Multi-page Active Link Detection
   - Mobile Menu Toggle
   - Dark/Light Theme Toggle
   - Animated Counters (Threats Page)
   - Scroll Reveal Animations
   - Contact Form Validation (Contact Page)
   - Back to Top Button
*/

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. NAVBAR SCROLL EFFECT ---
    const navbar = document.querySelector('.navbar');
    const backToTop = document.getElementById('back-to-top');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('glass');
                if (backToTop) backToTop.style.display = 'flex';
            } else {
                navbar.classList.remove('glass');
                if (backToTop) backToTop.style.display = 'none';
            }
        });
    }

    // --- 2. MULTI-PAGE ACTIVE LINK DETECTION ---
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;
    const page = currentPath.split("/").pop();

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        // Handle index.html and root path
        if (page === "" || page === "index.html") {
            if (linkHref === "index.html") {
                link.classList.add('active');
            }
        } else if (linkHref === page) {
            link.classList.add('active');
        }
    });

    // --- 3. MOBILE MENU TOGGLE ---
    const hamburger = document.getElementById('hamburger');
    const navLinksList = document.querySelector('.nav-links');

    if (hamburger && navLinksList) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksList.classList.toggle('active');
        });

        // Close mobile menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksList.classList.remove('active');
            });
        });
    }

    // --- 4. THEME TOGGLE (Persistent) ---
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const body = document.body;
        const themeIcon = themeToggle.querySelector('i');

        // Check for saved theme
        const savedTheme = localStorage.getItem('cyber-theme') || 'dark';
        if (savedTheme === 'light') {
            body.classList.remove('cyber-dark');
            body.classList.add('light-mode');
            if (themeIcon) themeIcon.classList.replace('bi-cpu', 'bi-cpu-fill');
        }

        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('cyber-dark')) {
                body.classList.remove('cyber-dark');
                body.classList.add('light-mode');
                if (themeIcon) themeIcon.classList.replace('bi-cpu', 'bi-cpu-fill');
                localStorage.setItem('cyber-theme', 'light');
            } else {
                body.classList.remove('light-mode');
                body.classList.add('cyber-dark');
                if (themeIcon) themeIcon.classList.replace('bi-cpu-fill', 'bi-cpu');
                localStorage.setItem('cyber-theme', 'dark');
            }
        });
    }

    // --- 5. SCROLL REVEAL ANIMATIONS ---
    const revealElements = document.querySelectorAll('.scroll-reveal, .reveal');
    
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // If it's a counter (on threats page), start counting
                    if (entry.target.classList.contains('stat-card')) {
                        const counter = entry.target.querySelector('.counter');
                        if (counter) startCounter(counter);
                    }
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // --- 6. ANIMATED COUNTERS ---
    function startCounter(counter) {
        if (counter.dataset.started === 'true') return;
        counter.dataset.started = 'true';
        
        const targetValue = counter.getAttribute('data-target');
        const target = +targetValue;
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        
        let currentCount = 0;
        const updateCount = () => {
            currentCount += step;
            if (currentCount < target) {
                counter.innerText = Math.ceil(currentCount).toLocaleString();
                requestAnimationFrame(updateCount);
            } else {
                counter.innerText = target.toLocaleString() + (targetValue.includes('+') ? '+' : (target === 24 ? '' : '+'));
            }
        };
        updateCount();
    }

    // --- 7. HERO TEXT TYPING EFFECT ---
    const heroTitle = document.querySelector('.glitch-text');
    if (heroTitle) {
        const text = heroTitle.innerText;
        heroTitle.innerText = '';
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                heroTitle.classList.add('active');
            }
        };
        setTimeout(typeWriter, 500);
    }

    // --- 8. CONTACT FORM VALIDATION ---
    const contactForm = document.getElementById('cyber-contact-form');
    const successModal = document.getElementById('success-modal');
    const closeModal = document.getElementById('close-modal');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            if (name && email && subject && message) {
                const submitBtn = contactForm.querySelector('button');
                const originalText = submitBtn.innerText;
                
                submitBtn.innerText = 'TRANSMITTING...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    if (successModal) successModal.classList.add('active');
                    contactForm.reset();
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
    }

    if (closeModal && successModal) {
        closeModal.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (successModal && e.target === successModal) {
            successModal.classList.remove('active');
        }
    });

    // --- 9. BACK TO TOP FUNCTIONALITY ---
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
