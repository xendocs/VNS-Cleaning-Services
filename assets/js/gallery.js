/* ============================================
   GALLERY JAVASCRIPT
   Lightbox, Filters, Image Gallery
   ============================================ */

// ===== GALLERY FILTERS =====
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentImageIndex = 0;
let filteredImages = [];

// ===== FILTER FUNCTIONALITY =====
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        // Filter gallery items
        galleryItems.forEach((item, index) => {
            const category = item.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
                // Add fade-in animation
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, index * 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ===== LIGHTBOX FUNCTIONALITY =====
function openLightbox(imageSrc, index) {
    if (!lightbox || !lightboxImage) return;
    
    currentImageIndex = index;
    lightboxImage.src = imageSrc;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Update filtered images array
    updateFilteredImages();
}

function closeLightbox() {
    if (!lightbox) return;
    
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showNextImage() {
    if (filteredImages.length === 0) return;
    
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    lightboxImage.src = filteredImages[currentImageIndex];
    animateImageChange();
}

function showPrevImage() {
    if (filteredImages.length === 0) return;
    
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    lightboxImage.src = filteredImages[currentImageIndex];
    animateImageChange();
}

function updateFilteredImages() {
    filteredImages = [];
    const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';
    
    galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (activeFilter === 'all' || category === activeFilter) {
            // Check for actual img tag first
            const img = item.querySelector('.gallery-item__image img');
            if (img && img.src) {
                filteredImages.push(img.src);
            } else {
                // Fallback to placeholder-image with background
                const placeholder = item.querySelector('.placeholder-image');
                if (placeholder) {
                    const bgImage = window.getComputedStyle(placeholder).backgroundImage;
                    if (bgImage && bgImage !== 'none') {
                        filteredImages.push(bgImage.slice(5, -2)); // Remove url("") wrapper
                    }
                }
            }
        }
    });
    
    // Find current index in filtered array
    const currentSrc = lightboxImage.src;
    currentImageIndex = filteredImages.findIndex(src => src === currentSrc);
    if (currentImageIndex === -1) currentImageIndex = 0;
}

function animateImageChange() {
    lightboxImage.style.opacity = '0';
    lightboxImage.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        lightboxImage.style.opacity = '1';
        lightboxImage.style.transform = 'scale(1)';
    }, 150);
}

// ===== GALLERY ITEM CLICK HANDLERS =====
galleryItems.forEach((item, index) => {
    const viewButton = item.querySelector('.gallery-item__view');
    
    if (viewButton) {
        viewButton.addEventListener('click', (e) => {
            e.stopPropagation();
            // Check for actual img tag first
            const img = item.querySelector('.gallery-item__image img');
            if (img && img.src) {
                openLightbox(img.src, index);
            } else {
                // Fallback to placeholder-image with background
                const placeholder = item.querySelector('.placeholder-image');
                if (placeholder) {
                    const bgImage = window.getComputedStyle(placeholder).backgroundImage;
                    if (bgImage && bgImage !== 'none') {
                        const imageSrc = bgImage.slice(5, -2); // Remove url("") wrapper
                        openLightbox(imageSrc, index);
                    }
                }
            }
        });
    }
    
    // Also allow clicking on the item itself
    item.addEventListener('click', (e) => {
        if (e.target === viewButton || e.target.tagName === 'IMG') return;
        const viewBtn = item.querySelector('.gallery-item__view');
        if (viewBtn) viewBtn.click();
    });
});

// ===== LIGHTBOX CONTROLS =====
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPrevImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextImage);
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowRight':
            showNextImage();
            break;
        case 'ArrowLeft':
            showPrevImage();
            break;
    }
});

// ===== CLOSE LIGHTBOX ON BACKGROUND CLICK =====
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// ===== IMAGE LOADING ANIMATION =====
if (lightboxImage) {
    lightboxImage.addEventListener('load', () => {
        lightboxImage.style.opacity = '1';
        lightboxImage.style.transform = 'scale(1)';
    });
    
    // Set initial styles
    lightboxImage.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
}

// ===== LAZY LOADING FOR GALLERY IMAGES =====
if ('IntersectionObserver' in window) {
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const item = entry.target;
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
                galleryObserver.unobserve(item);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        galleryObserver.observe(item);
    });
}

// ===== TOUCH GESTURES FOR MOBILE =====
let touchStartX = 0;
let touchEndX = 0;

if (lightbox) {
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next image
            showNextImage();
        } else {
            // Swipe right - previous image
            showPrevImage();
        }
    }
}

// ===== INITIALIZE GALLERY =====
document.addEventListener('DOMContentLoaded', () => {
    // Set initial filter to 'all'
    const allFilter = document.querySelector('.filter-btn[data-filter="all"]');
    if (allFilter) {
        allFilter.click();
    }
    
    // Add smooth transitions to gallery items
    galleryItems.forEach(item => {
        item.style.transition = 'all 0.3s ease';
    });
});

// ===== EXPORT FUNCTIONS FOR GLOBAL USE =====
window.gallery = {
    open: openLightbox,
    close: closeLightbox,
    next: showNextImage,
    prev: showPrevImage
};

