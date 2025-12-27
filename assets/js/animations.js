/* ============================================
   ANIMATIONS JAVASCRIPT
   Scroll-triggered Animations & Effects
   ============================================ */

// ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
const animationObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            animationObserver.unobserve(entry.target);
        }
    });
}, animationObserverOptions);

// ===== INITIALIZE SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.classList.add('fade-in');
        section.style.transitionDelay = `${index * 0.1}s`;
        animationObserver.observe(section);
    });
    
    // Add stagger animation to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.classList.add('stagger-item');
        animationObserver.observe(card);
    });
    
    // Add slide-in animations to feature items
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach((item, index) => {
        if (index % 2 === 0) {
            item.classList.add('slide-in-left');
        } else {
            item.classList.add('slide-in-right');
        }
        animationObserver.observe(item);
    });
    
    // Add scale-in animation to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.classList.add('scale-in');
        animationObserver.observe(card);
    });
    
    // Add fade-in-up to testimonial cards
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        card.classList.add('fade-in-up-stagger');
        animationObserver.observe(card);
    });
    
    // Add slide-in-up to contact cards
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach((card, index) => {
        card.classList.add('slide-in-up');
        card.style.transitionDelay = `${index * 0.1}s`;
        animationObserver.observe(card);
    });
}

// ===== PARALLAX SCROLL EFFECT =====
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ===== COUNTER ANIMATION =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const isPercentage = target.toString().includes('%');
    const numericTarget = isPercentage ? parseInt(target) : target;
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= numericTarget) {
            element.textContent = isPercentage ? `${numericTarget}%` : numericTarget;
            clearInterval(timer);
        } else {
            element.textContent = isPercentage ? `${Math.floor(start)}%` : Math.floor(start);
        }
    }, 16);
}

// ===== OBSERVE COUNTERS =====
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = counter.getAttribute('data-target');
            
            if (!counter.classList.contains('counted')) {
                animateCounter(counter, target);
                counter.classList.add('counted');
            }
        }
    });
}, {
    threshold: 0.5
});

// Observe all counters
document.querySelectorAll('.stat-number[data-target], .counter[data-target]').forEach(counter => {
    counterObserver.observe(counter);
});

// Floating cards animation removed - hero section redesigned

// ===== HOVER TILT EFFECT =====
function initTiltEffect() {
    const tiltElements = document.querySelectorAll('.service-card, .testimonial-card');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ===== SCROLL PROGRESS INDICATOR =====
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #0066CC, #00C896);
        z-index: 10000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}


// ===== INITIALIZE ALL ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
    initializeScrollAnimations();
    initParallax();
    initTiltEffect();
    initScrollProgress();
});

// ===== RESPECT REDUCED MOTION PREFERENCE =====
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable animations for users who prefer reduced motion
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
    });
}

// ===== EXPORT FUNCTIONS =====
window.animations = {
    init: initializeScrollAnimations,
    parallax: initParallax,
    counter: animateCounter
};

