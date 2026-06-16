// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Mobile Menu =====
function toggleMenu() {
    const navLinks = document.getElementById('nav-links');
    const hamburger = document.getElementById('hamburger');
    navLinks.classList.toggle('mobile-open');
    hamburger.classList.toggle('open');
}

// Close mobile menu when clicking a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('nav-links').classList.remove('mobile-open');
    });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (navLink) {
            if (scrollPos >= top && scrollPos < top + height) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                navLink.classList.add('active');
            }
        }
    });
});

// ===== Stat Counter Animation =====
function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1800;
    const start = performance.now();
    const startVal = 0;

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(startVal + (target - startVal) * eased);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ===== Scroll Reveal Observer =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

// ===== Stat Counter Observer =====
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// ===== Initialize on DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
    // Add reveal class to elements
    const revealElements = document.querySelectorAll(
        '.ps-card, .tool-detail-card, .course-card, .testimonial-card, .faq-item, .pain-card'
    );
    revealElements.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(i % 4) * 0.1}s`;
        revealObserver.observe(el);
    });

    // Observe stat counters
    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
        statObserver.observe(el);
    });
});

// ===== Audience Tab Switcher =====
function switchTab(audience) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`tab-${audience}`).classList.add('active');

    // Update panels
    document.querySelectorAll('.course-panel').forEach(panel => {
        panel.classList.add('hidden');
    });
    document.getElementById(`panel-${audience}`).classList.remove('hidden');
}

// ===== FAQ Toggle =====
function toggleFaq(item) {
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

    // Open clicked if it wasn't open
    if (!isOpen) {
        item.classList.add('open');
    }
}

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const navHeight = 70;
            const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== Parallax subtle on hero glow =====
window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    const glow1 = document.querySelector('.hero-glow-1');
    const glow2 = document.querySelector('.hero-glow-2');
    if (glow1) glow1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
    if (glow2) glow2.style.transform = `translate(${-x * 0.5}px, ${-y * 0.5}px)`;
});

// ===== Track LINE CTA clicks =====
document.getElementById('line-join-btn')?.addEventListener('click', () => {
    console.log('[Eddie Academy] LINE CTA clicked');
    // Google Analytics event (if installed)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', { event_category: 'CTA', event_label: 'LINE Join' });
    }
});

console.log('🤖 Eddie Academy AI Website Loaded!');
