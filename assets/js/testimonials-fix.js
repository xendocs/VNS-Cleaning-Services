// CONTINUOUS SCROLLING TESTIMONIALS - Like a train rolling
(function() {
    'use strict';
    
    let scrollPosition = 0;
    let animationFrame;
    let isScrolling = false;
    
    function startContinuousScroll() {
        const track = document.getElementById('testimonials-track');
        const slider = track?.parentElement;
        const cards = track?.querySelectorAll('.testimonial-card');
        
        if (!track || !cards || cards.length === 0) {
            setTimeout(startContinuousScroll, 1000);
            return;
        }
        
        
        // Get card width
        const firstCard = cards[0];
        const cardWidth = firstCard.offsetWidth || 350;
        const gap = 24; // 1.5rem
        const cardWithGap = cardWidth + gap;
        
        // Duplicate cards for infinite loop
        const totalCards = cards.length;
        const cardsToShow = 3;
        const totalWidth = totalCards * cardWithGap;
        
        // Clone cards for seamless loop
        cards.forEach((card, index) => {
            const clone = card.cloneNode(true);
            clone.classList.add('testimonial-clone');
            track.appendChild(clone);
        });
        
        // Set track width
        track.style.width = `${totalCards * 2 * cardWithGap}px`;
        
        // Continuous scroll animation
        function animate() {
            if (!isScrolling) {
                scrollPosition += 0.5; // Slow continuous scroll speed
                
                // Reset position when we've scrolled through all cards
                if (scrollPosition >= totalCards * cardWithGap) {
                    scrollPosition = 0;
                }
                
                track.style.transform = `translateX(-${scrollPosition}px)`;
                track.style.transition = 'none'; // No transition for smooth continuous scroll
            }
            
            animationFrame = requestAnimationFrame(animate);
        }
        
        // Start animation
        isScrolling = false;
        animate();
        
        // Pause on hover
        if (slider) {
            slider.addEventListener('mouseenter', () => {
                isScrolling = true;
            });
            
            slider.addEventListener('mouseleave', () => {
                isScrolling = false;
            });
        }
        
    }
    
    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(startContinuousScroll, 1500);
        });
    } else {
        setTimeout(startContinuousScroll, 1500);
    }
    
    // Expose globally
    window.startContinuousTestimonials = startContinuousScroll;
})();

