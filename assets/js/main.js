/* ============================================
   MAIN JAVASCRIPT
   Navigation, Smooth Scroll, Core Functionality
   ============================================ */

// ===== DOM ELEMENTS =====
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');
const contactForm = document.getElementById('contact-form');

// ===== HEADER SCROLL EFFECT =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== MOBILE MENU TOGGLE =====
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
}

// ===== CLOSE MENU ON LINK CLICK =====
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== SMOOTH SCROLL TO SECTIONS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== ACTIVE NAVIGATION LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// Particle animation removed - hero section redesigned

// ===== STATS COUNTER ANIMATION =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ===== INTERSECTION OBSERVER FOR COUNTERS =====
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            
            if (!counter.classList.contains('counted')) {
                animateCounter(counter, target);
                counter.classList.add('counted');
            }
        }
    });
}, observerOptions);

// Observe all counters
document.querySelectorAll('.stat-number, .counter').forEach(counter => {
    counterObserver.observe(counter);
});

// ===== CONTACT FORM HANDLING =====
if (contactForm) {
    // Set minimum date to today and prevent typing
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
        
        // Prevent typing in date field but allow calendar to open
        dateInput.addEventListener('keydown', (e) => {
            e.preventDefault();
            return false;
        });
        
        dateInput.addEventListener('keypress', (e) => {
            e.preventDefault();
            return false;
        });
        
        // Open calendar on click
        dateInput.addEventListener('click', function() {
            this.showPicker();
        });
    }
    
    // Generate time options with 15/30/45/60 minute intervals (24-hour format)
    function generateTimeOptions() {
        const times = [];
        for (let hour = 0; hour < 24; hour++) {
            times.push(`${hour.toString().padStart(2, '0')}:00`);
            times.push(`${hour.toString().padStart(2, '0')}:15`);
            times.push(`${hour.toString().padStart(2, '0')}:30`);
            times.push(`${hour.toString().padStart(2, '0')}:45`);
        }
        return times;
    }
    
    // Populate time dropdown
    const timeFromSelect = document.getElementById('time-from');
    const timeOptions = generateTimeOptions();
    
    if (timeFromSelect) {
        timeOptions.forEach(time => {
            const option = document.createElement('option');
            option.value = time;
            option.textContent = time;
            timeFromSelect.appendChild(option);
        });
    }
    
    // Function to calculate "To Time" from "From Time" + Duration
    function calculateToTime(fromTime, durationMinutes) {
        if (!fromTime || !durationMinutes) return '';
        
        const [hours, minutes] = fromTime.split(':').map(Number);
        const totalMinutes = hours * 60 + minutes + parseInt(durationMinutes);
        const endHours = Math.floor(totalMinutes / 60) % 24;
        const endMinutes = totalMinutes % 60;
        
        return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
    }
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service').value;
        const date = document.getElementById('date').value;
        const timeFrom = document.getElementById('time-from').value;
        const duration = document.getElementById('duration').value;
        const message = document.getElementById('message').value;
        
        // Calculate "To Time" from "From Time" + Duration
        const timeTo = calculateToTime(timeFrom, duration);
        
        // Format date
        let formattedDate = '';
        if (date) {
            const dateObj = new Date(date);
            formattedDate = dateObj.toLocaleDateString('en-IN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
        }
        
        // Format duration text
        const formatDuration = (minutes) => {
            if (!minutes) return '';
            const mins = parseInt(minutes);
            if (mins < 60) {
                return `${mins} minutes`;
            } else if (mins === 60) {
                return '1 hour';
            } else if (mins === 90) {
                return '1.5 hours';
            } else if (mins === 120) {
                return '2 hours';
            } else if (mins === 150) {
                return '2.5 hours';
            } else if (mins === 180) {
                return '3 hours';
            } else if (mins === 210) {
                return '3.5 hours';
            } else if (mins === 240) {
                return '4 hours';
            } else if (mins === 270) {
                return '4.5 hours';
            } else if (mins === 300) {
                return '5 hours';
            } else if (mins === 330) {
                return '5.5 hours';
            } else if (mins === 360) {
                return '6 hours';
            } else {
                const hours = mins / 60;
                return `${hours} hours`;
            }
        };
        
        // Create WhatsApp message
        let whatsappMessage = `Hi! I need cleaning services.\n\n`;
        whatsappMessage += `Name: ${name}\n`;
        whatsappMessage += `Phone: ${phone}\n`;
        if (email) whatsappMessage += `Email: ${email}\n`;
        if (service) whatsappMessage += `Service: ${service}\n`;
        if (date) whatsappMessage += `Preferred Date: ${formattedDate}\n`;
        if (timeFrom && duration) {
            whatsappMessage += `Preferred Time: ${timeFrom} - ${timeTo} (Duration: ${formatDuration(duration)})\n`;
        }
        if (message) whatsappMessage += `Message: ${message}\n`;
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://wa.me/919032044588?text=${encodedMessage}`;
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        contactForm.reset();
        
        // Re-populate time options after reset
        if (timeFromSelect) {
            timeFromSelect.innerHTML = '<option value="">From Time</option>';
            timeOptions.forEach(time => {
                const option = document.createElement('option');
                option.value = time;
                option.textContent = time;
                timeFromSelect.appendChild(option);
            });
        }
        
        // Show success message (optional)
        showNotification('Redirecting to WhatsApp...', 'success');
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : '#0066CC'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to head
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== LAZY LOADING FOR IMAGES =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== PREVENT FORM RESUBMISSION =====
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ===== MOBILE OPTIMIZATIONS =====
function optimizeForMobile() {
    // Detect mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isMobile || isTouch) {
        // Add mobile class to body
        document.body.classList.add('is-mobile');
        
        // Improve touch interactions
        document.querySelectorAll('a, button').forEach(el => {
            el.style.webkitTapHighlightColor = 'rgba(0, 102, 204, 0.2)';
        });
        
        // Prevent double-tap zoom on buttons
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, false);
    }
}

// ===== HANDLE ORIENTATION CHANGE =====
function handleOrientationChange() {
    // Recalculate heights on orientation change
    setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
        
        // Update carousel if testimonials are visible
        if (window.testimonials) {
            window.testimonials.next();
            setTimeout(() => window.testimonials.prev(), 100);
        }
    }, 100);
}

window.addEventListener('orientationchange', handleOrientationChange);
window.addEventListener('resize', () => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && navMenu) {
        navMenu.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== IMPROVE MOBILE SCROLL PERFORMANCE =====
let ticking = false;
function updateOnScroll() {
    activateNavLink();
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
}, { passive: true });

// ===== INITIALIZE ON DOM LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    // Activate first nav link
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }
    
    // Initialize tooltips if needed
    initializeTooltips();
    
    // Optimize for mobile
    optimizeForMobile();
    
    // Set initial viewport height for mobile
    if (window.innerWidth <= 768) {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
        
        window.addEventListener('resize', () => {
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        });
    }
});

// ===== TOOLTIP FUNCTIONALITY =====
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const text = e.target.getAttribute('data-tooltip');
    if (!text) return;
    
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: #1A202C;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 6px;
        font-size: 0.875rem;
        white-space: nowrap;
        z-index: 10000;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    
    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 10);
    
    e.target._tooltip = tooltip;
}

function hideTooltip(e) {
    if (e.target._tooltip) {
        e.target._tooltip.remove();
        e.target._tooltip = null;
    }
}

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    activateNavLink();
}, 100));

// ===== CONSOLE MESSAGE =====
console.log('%c VNS Cleaning Services - Professional Deep Cleaning', 'color: #0066CC; font-size: 20px; font-weight: bold;');
console.log('%c Website built with ❤️ for Andhra Pradesh', 'color: #00C896; font-size: 14px;');

