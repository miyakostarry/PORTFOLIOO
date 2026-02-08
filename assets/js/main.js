/**
 * Vartika Singh - Portfolio
 * Main JavaScript - Animations, theme toggle, scroll effects
 */

document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initScrollProgress();
    initRevealAnimations();
    initSmoothScroll();
    initBackToTop();
    initMobileNav();
    initResumePlaceholder();
});

/**
 * Theme Toggle - Dark/Light mode with localStorage persistence
 */
function initTheme() {
    const toggle = document.getElementById('themeToggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Load saved preference or use system preference (default: dark)
    const savedTheme = localStorage.getItem('theme');
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'dark');
    
    document.documentElement.setAttribute('data-theme', initialTheme);
    
    toggle.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });
}

/**
 * Scroll Progress Bar - Updates width based on scroll position
 */
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    
    window.addEventListener('scroll', function () {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        progressBar.style.width = progress + '%';
        progressBar.setAttribute('aria-valuenow', Math.round(progress));
    });
}

/**
 * Reveal Animations - Elements animate in when scrolled into view
 */
function initRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal');
    const threshold = 0.1;
    const rootMargin = '0px 0px -50px 0px';
    
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold, rootMargin });
    
    reveals.forEach(function (el) {
        observer.observe(el);
    });
}

/**
 * Smooth Scroll - For anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Close mobile menu if open
                document.querySelector('.nav').classList.remove('nav--open');
            }
        });
    });
}

/**
 * Back to Top Button - Show/hide based on scroll position
 */
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    
    function updateVisibility() {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', updateVisibility);
    updateVisibility();
    
    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const nav = document.querySelector('.nav');
    const toggle = document.getElementById('navToggle');
    
    toggle.addEventListener('click', function () {
        nav.classList.toggle('nav--open');
        toggle.setAttribute('aria-expanded', nav.classList.contains('nav--open'));
    });
}

/**
 * Resume Link - Placeholder: show message if PDF not found
 */
function initResumePlaceholder() {
    const resumeLink = document.querySelector('a[href="assets/resume.pdf"]');
    
    if (resumeLink) {
        resumeLink.addEventListener('click', function (e) {
            e.preventDefault();
            fetch('assets/resume.pdf', { method: 'HEAD' })
                .then(function (res) {
                    if (res.ok) {
                        window.location.href = 'assets/resume.pdf';
                    } else {
                        alert('Resume coming soon! Add your PDF to assets/resume.pdf when ready.');
                    }
                })
                .catch(function () {
                    alert('Resume coming soon! Add your PDF to assets/resume.pdf when ready.');
                });
        });
    }
}
