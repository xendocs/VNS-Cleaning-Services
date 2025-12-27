// ===== REALISTIC STAR RATINGS =====
function createStarRating(container, rating) {
    if (!container) return;
    
    // Clear existing stars
    container.innerHTML = '';
    
    const fullStars = Math.floor(rating);
    const decimal = rating % 1;
    const hasHalfStar = decimal >= 0.3 && decimal < 0.7;
    const hasMoreThanHalf = decimal >= 0.7;
    
    // Create stars container
    const starsContainer = document.createElement('div');
    starsContainer.className = 'testimonial-card__rating-stars';
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        star.setAttribute('viewBox', '0 0 24 24');
        star.setAttribute('width', '18');
        star.setAttribute('height', '18');
        star.setAttribute('fill', '#FFD700');
        star.innerHTML = '<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>';
        starsContainer.appendChild(star);
    }
    
    // Add half star or full star based on decimal
    if (hasMoreThanHalf && fullStars < 5) {
        // Show as full star if > 0.7
        const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        star.setAttribute('viewBox', '0 0 24 24');
        star.setAttribute('width', '18');
        star.setAttribute('height', '18');
        star.setAttribute('fill', '#FFD700');
        star.innerHTML = '<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>';
        starsContainer.appendChild(star);
    } else if (hasHalfStar && fullStars < 5) {
        // Show half star
        const halfStar = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        halfStar.setAttribute('viewBox', '0 0 24 24');
        halfStar.setAttribute('width', '18');
        halfStar.setAttribute('height', '18');
        halfStar.style.position = 'relative';
        halfStar.innerHTML = `
            <defs>
                <linearGradient id="half-${rating}" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="50%" style="stop-color:#FFD700;stop-opacity:1" />
                    <stop offset="50%" style="stop-color:#E5E7EB;stop-opacity:1" />
                </linearGradient>
            </defs>
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="url(#half-${rating})"/>
        `;
        starsContainer.appendChild(halfStar);
    }
    
    // Add empty stars
    const totalStars = 5;
    const starsShown = fullStars + (hasMoreThanHalf ? 1 : 0) + (hasHalfStar ? 1 : 0);
    const emptyStars = totalStars - starsShown;
    for (let i = 0; i < emptyStars; i++) {
        const emptyStar = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        emptyStar.setAttribute('viewBox', '0 0 24 24');
        emptyStar.setAttribute('width', '18');
        emptyStar.setAttribute('height', '18');
        emptyStar.setAttribute('fill', '#E5E7EB');
        emptyStar.innerHTML = '<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>';
        emptyStar.classList.add('empty');
        starsContainer.appendChild(emptyStar);
    }
    
    // Add rating number
    const ratingNumber = document.createElement('span');
    ratingNumber.className = 'testimonial-card__rating-number';
    ratingNumber.textContent = rating.toFixed(1);
    
    container.appendChild(starsContainer);
    container.appendChild(ratingNumber);
}

// Initialize ratings when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const ratingContainers = document.querySelectorAll('.testimonial-card__rating[data-rating]');
        ratingContainers.forEach(container => {
            const rating = parseFloat(container.getAttribute('data-rating'));
            if (rating) {
                createStarRating(container, rating);
            }
        });
    }, 100);
});

