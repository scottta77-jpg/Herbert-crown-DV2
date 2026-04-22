document.addEventListener('DOMContentLoaded', () => {
    
    // ── CUSTOM CURSOR ──
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        follower.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
    });
    
    document.querySelectorAll('a, button, input, select, textarea').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    // ── SCROLL REVEAL ──
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // revealObserver.unobserve(entry.target); // Keep observing if we want it to hide/show again, or unobserve for single reveal
            }
        });
    }, revealOptions);

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });

    // ── STICKY NAV & PARALLAX ──
    const nav = document.getElementById('main-nav');
    const heroBg = document.querySelector('.hero-bg');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        // Nav state
        if (scrolled > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Hero Parallax
        if (scrolled < window.innerHeight) {
            if (heroBg) {
                heroBg.style.transform = `scale(1.1) translateY(${scrolled * 0.2}px)`;
            }
        }
    });

    // ── MOBILE MENU (Minimal) ──
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('mobile-active');
        });
    }

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('mobile-active');
        });
    });

    // ── FORM SUBMISSION PREVIEW ──
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        const submitBtn = contactForm.querySelector('.btn-submit');
        submitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.style.opacity = '0.7';
            
            setTimeout(() => {
                submitBtn.innerText = 'Inquiry Sent';
                submitBtn.style.background = 'var(--white)';
                submitBtn.style.color = 'var(--dark)';
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.style.background = 'var(--gold)';
                    submitBtn.style.color = 'var(--dark)';
                    submitBtn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }
});
