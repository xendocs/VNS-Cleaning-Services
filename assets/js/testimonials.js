/* ============================================
   TESTIMONIALS JAVASCRIPT
   Carousel/Slider with Dust Cleaning Animation
   ============================================ */

// ===== TESTIMONIALS CAROUSEL =====
let testimonialsTrack;
let testimonialsPrev;
let testimonialsNext;
let testimonialsDots;
let dustOverlay;
let dustParticles;
let cleaningBrush;
let testimonialsSlider;

let currentSlide = 0;
let slideInterval;
const autoSlideDelay = 4000; // 4 seconds - visible movement
let dustParticleElements = [];
let isCleaning = false;
let isAutoScrolling = true;

// ===== CREATE DUST PARTICLES =====
function createDustParticles() {
    if (!dustParticles) return;
    
    const particleCount = 80;
    dustParticleElements = [];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'dust-particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 3 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        // Random opacity
        particle.style.opacity = Math.random() * 0.5 + 0.3;
        
        dustParticles.appendChild(particle);
        dustParticleElements.push(particle);
    }
}

// ===== TRIGGER CLEANING ANIMATION =====
function triggerCleaningAnimation() {
    if (isCleaning || !dustOverlay || !cleaningBrush) return;
    
    isCleaning = true;
    
    // Show dust overlay
    dustOverlay.classList.add('active');
    
    // Animate brush
    cleaningBrush.classList.add('active');
    
    // Clean dust particles with delay
    dustParticleElements.forEach((particle, index) => {
        setTimeout(() => {
            particle.classList.add('cleaning');
            
            // Create sparkle effect
            createSparkle(particle);
        }, index * 15);
    });
    
    // Add cleaning class to active card
    const cards = testimonialsTrack.querySelectorAll('.testimonial-card');
    if (cards[currentSlide]) {
        cards[currentSlide].classList.add('cleaning');
    }
    
    // Reset after animation
    setTimeout(() => {
        cleaningBrush.classList.remove('active');
        cleaningBrush.style.left = '-100px';
        
        setTimeout(() => {
            dustOverlay.classList.remove('active');
            isCleaning = false;
            
            // Reset particles for next time
            dustParticleElements.forEach(particle => {
                particle.classList.remove('cleaning');
                particle.style.opacity = Math.random() * 0.5 + 0.3;
            });
        }, 500);
    }, 2000);
}

// ===== CREATE SPARKLE EFFECT =====
function createSparkle(particle) {
    const rect = particle.getBoundingClientRect();
    const container = dustParticles.getBoundingClientRect();
    
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = (rect.left - container.left + rect.width / 2) + 'px';
    sparkle.style.top = (rect.top - container.top + rect.height / 2) + 'px';
    
    dustParticles.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 800);
}

// ===== INITIALIZE CAROUSEL =====
function initTestimonialsCarousel() {
    // Get elements
    testimonialsTrack = document.getElementById('testimonials-track');
    testimonialsPrev = document.getElementById('testimonials-prev');
    testimonialsNext = document.getElementById('testimonials-next');
    testimonialsDots = document.getElementById('testimonials-dots');
    dustOverlay = document.getElementById('dust-overlay');
    dustParticles = document.getElementById('dust-particles');
    cleaningBrush = document.getElementById('cleaning-brush');
    testimonialsSlider = testimonialsTrack?.parentElement;
    
    if (!testimonialsTrack || !testimonialsSlider) {
        return;
    }
    
    const testimonialCards = testimonialsTrack.querySelectorAll('.testimonial-card');
    const totalSlides = testimonialCards.length;
    
    if (totalSlides === 0) {
        return;
    }
    
    // Create dust particles
    createDustParticles();
    
    // Create dots
    if (testimonialsDots) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = 'testimonials__dot';
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            testimonialsDots.appendChild(dot);
        }
    }
    
    // Set initial active card
    if (testimonialCards[0]) {
        testimonialCards[0].classList.add('active');
    }
    
    // Set initial position
    updateCarousel();
    
    // Add button listeners
    if (testimonialsNext) {
        testimonialsNext.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });
    }
    
    if (testimonialsPrev) {
        testimonialsPrev.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });
    }
    
    // Pause on hover
    testimonialsSlider.addEventListener('mouseenter', () => {
        isAutoScrolling = false;
        stopAutoSlide();
    });
    
    testimonialsSlider.addEventListener('mouseleave', () => {
        isAutoScrolling = true;
        startAutoSlide();
    });
    
    // Pause on manual scroll
    let scrollTimeout;
    testimonialsSlider.addEventListener('scroll', () => {
        isAutoScrolling = false;
        stopAutoSlide();
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            isAutoScrolling = true;
            startAutoSlide();
        }, 5000);
    }, { passive: true });
    
    // Start auto-slide immediately after initialization
    setTimeout(() => {
        isAutoScrolling = true;
        startAutoSlide();
    }, 1000);
}

// ===== UPDATE CAROUSEL POSITION =====
function updateCarousel() {
    if (!testimonialsTrack || !testimonialsSlider) {
        return;
    }
    
    const testimonialCards = testimonialsTrack.querySelectorAll('.testimonial-card');
    const totalSlides = testimonialCards.length;
    
    if (totalSlides === 0) return;
    
    // Update active card
    testimonialCards.forEach((card, index) => {
        if (index === currentSlide) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
    
    // Get actual card width
    const firstCard = testimonialCards[0];
    if (!firstCard) return;
    
    const cardRect = firstCard.getBoundingClientRect();
    const cardWidth = cardRect.width;
    const gap = 24; // 1.5rem gap
    const sliderWidth = testimonialsSlider.offsetWidth;
    
    // Calculate transform - move by one card width + gap
    const translateX = -(currentSlide * (cardWidth + gap));
    
    // Apply transform with smooth transition
    testimonialsTrack.style.transform = `translateX(${translateX}px)`;
    testimonialsTrack.style.transition = 'transform 1s ease-in-out';
    
    
    // Update dots
    updateDots();
    
    // Trigger cleaning animation
    setTimeout(() => {
        triggerCleaningAnimation();
    }, 300);
}

// ===== UPDATE DOTS =====
function updateDots() {
    if (!testimonialsDots) return;
    
    const dots = testimonialsDots.querySelectorAll('.testimonials__dot');
    dots.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// ===== NAVIGATE TO SPECIFIC SLIDE =====
function goToSlide(index) {
    const testimonialCards = testimonialsTrack?.querySelectorAll('.testimonial-card');
    if (!testimonialCards) return;
    
    const totalSlides = testimonialCards.length;
    if (index < 0) {
        currentSlide = totalSlides - 1;
    } else if (index >= totalSlides) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }
    
    updateCarousel();
    resetAutoSlide();
}

// ===== NEXT SLIDE =====
function nextSlide() {
    if (!testimonialsTrack || !testimonialsSlider) {
        return;
    }
    
    const testimonialCards = testimonialsTrack.querySelectorAll('.testimonial-card');
    if (!testimonialCards || testimonialCards.length === 0) return;
    
    const totalSlides = testimonialCards.length;
    currentSlide = (currentSlide + 1) % totalSlides;
    
    updateCarousel();
}

// ===== PREVIOUS SLIDE =====
function prevSlide() {
    if (!testimonialsTrack) return;
    
    const testimonialCards = testimonialsTrack.querySelectorAll('.testimonial-card');
    if (!testimonialCards || testimonialCards.length === 0) return;
    
    const totalSlides = testimonialCards.length;
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
    
    // Reset auto-slide when manually navigating
    resetAutoSlide();
}

// ===== AUTO SLIDE =====
function startAutoSlide() {
    if (!isAutoScrolling) {
        return;
    }
    
    if (!testimonialsTrack || !testimonialsSlider) {
        return;
    }
    
    stopAutoSlide(); // Clear any existing interval
    
    
    slideInterval = setInterval(() => {
        if (isAutoScrolling && testimonialsTrack && testimonialsSlider) {
            nextSlide();
        } else {
        }
    }, autoSlideDelay);
    
}

function stopAutoSlide() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

function resetAutoSlide() {
    if (!isAutoScrolling) return;
    stopAutoSlide();
    startAutoSlide();
}

// ===== EVENT LISTENERS =====
// These will be set up in initTestimonialsCarousel

// ===== TOUCH/SWIPE SUPPORT =====
let touchStartX = 0;
let touchEndX = 0;

if (testimonialsTrack) {
    testimonialsTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    testimonialsTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            nextSlide();
        } else {
            // Swipe right - previous slide
            prevSlide();
        }
    }
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Only navigate if testimonials section is in view
    const testimonialsSection = document.getElementById('testimonials');
    if (!testimonialsSection) return;
    
    const rect = testimonialsSection.getBoundingClientRect();
    const isInView = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isInView) {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    }
});

// ===== RESPONSIVE HANDLING =====
function handleResize() {
    updateCarousel();
}

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(handleResize, 250);
});

// ===== HANDLE MANUAL SCROLL =====
function handleManualScroll() {
    if (!testimonialsTrack) return;
    
    const slider = testimonialsTrack.parentElement;
    if (!slider) return;
    
    const testimonialCards = testimonialsTrack.querySelectorAll('.testimonial-card');
    const scrollLeft = slider.scrollLeft;
    const sliderWidth = slider.offsetWidth;
    
    // Find which card is most visible
    let mostVisibleIndex = 0;
    let maxVisibility = 0;
    
    testimonialCards.forEach((card, index) => {
        const cardLeft = card.offsetLeft;
        const cardWidth = card.offsetWidth;
        const cardRight = cardLeft + cardWidth;
        const visibleLeft = Math.max(0, scrollLeft);
        const visibleRight = scrollLeft + sliderWidth;
        
        const visibleWidth = Math.min(cardRight, visibleRight) - Math.max(cardLeft, visibleLeft);
        const visibility = visibleWidth / cardWidth;
        
        if (visibility > maxVisibility) {
            maxVisibility = visibility;
            mostVisibleIndex = index;
        }
    });
    
    if (mostVisibleIndex !== currentSlide) {
        currentSlide = mostVisibleIndex;
        updateDots();
        
        // Trigger cleaning animation
        triggerCleaningAnimation();
    }
}

// ===== HANDLE SCROLL FOR TESTIMONIALS =====
function handleTestimonialsScroll() {
    const testimonialsSection = document.getElementById('testimonials');
    if (!testimonialsSection) return;
    
    const rect = testimonialsSection.getBoundingClientRect();
    const isInView = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isInView && dustParticleElements.length === 0) {
        createDustParticles();
    }
}

// ===== INITIALIZE ON DOM LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for DOM to be fully ready
    setTimeout(() => {
        initTestimonialsCarousel();
        
        // Add scroll listener for manual scrolling
        const slider = testimonialsTrack?.parentElement;
        if (slider) {
            let scrollTimeout;
            let isUserScrolling = false;
            
            slider.addEventListener('scroll', () => {
                isUserScrolling = true;
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    handleManualScroll();
                    isUserScrolling = false;
                }, 150);
            }, { passive: true });
        }
        
        // Check if testimonials section is in view
        window.addEventListener('scroll', handleTestimonialsScroll, { passive: true });
        handleTestimonialsScroll();
        
        // Force start auto-scroll
        setTimeout(() => {
            if (isAutoScrolling) {
                startAutoSlide();
            }
        }, 1000);
    }, 100);
});

// ===== EXPORT FUNCTIONS =====
window.testimonials = {
    next: nextSlide,
    prev: prevSlide,
    goTo: goToSlide,
    start: startAutoSlide,
    stop: stopAutoSlide
};

