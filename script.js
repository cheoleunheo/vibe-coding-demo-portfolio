// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initScrollEffects();
    initButtonInteractions();
    initServiceCardAnimations();
    initGlitchEffect();
    initSmoothScrolling();
});

// Scroll Effects
function initScrollEffects() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const servicesSection = document.querySelector('.services');
    
    // Scroll indicator click event
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            servicesSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }
    
    // Hide scroll indicator when scrolled
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });
}

// Button Interactions
function initButtonInteractions() {
    const showProfileBtn = document.querySelector('.btn-outline');
    const knowMoreBtn = document.querySelector('.btn-primary');
    
    // Show Profile Button
    if (showProfileBtn) {
        showProfileBtn.addEventListener('click', function() {
            // Add ripple effect
            createRippleEffect(this);
            
            // Navigate to portfolio page
            setTimeout(() => {
                window.location.href = 'portfolio.html';
            }, 200);
        });
    }
    
    // Know More Button
    if (knowMoreBtn) {
        knowMoreBtn.addEventListener('click', function() {
            // Add ripple effect
            createRippleEffect(this);
            
            // Scroll to services section
            setTimeout(() => {
                document.querySelector('.services').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 200);
        });
    }
}

// Ripple Effect for Buttons
function createRippleEffect(button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Service Card Animations
function initServiceCardAnimations() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
    });
}

// Enhanced Glitch Effect
function initGlitchEffect() {
    const glitchElement = document.querySelector('.glitch-effect');
    const heroImage = document.querySelector('.hero-image img');
    
    if (glitchElement && heroImage) {
        // Random glitch intervals
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance every interval
                glitchElement.style.display = 'block';
                glitchElement.style.animation = 'none';
                
                setTimeout(() => {
                    glitchElement.style.animation = 'glitch 0.5s ease-in-out';
                }, 10);
                
                setTimeout(() => {
                    glitchElement.style.display = 'none';
                }, 500);
            }
        }, 3000);
    }
}

// Smooth Scrolling for all anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
});

// Typing Effect for Hero Text
function initTypingEffect() {
    const textElement = document.querySelector('.hero-text h1');
    if (!textElement) return;
    
    const originalText = textElement.textContent;
    textElement.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            textElement.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);
}

// Initialize typing effect when page loads
window.addEventListener('load', initTypingEffect);

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn-outline .ripple {
        background: rgba(0, 255, 136, 0.3);
    }
    
    .btn-primary .ripple {
        background: rgba(255, 255, 255, 0.3);
    }
`;
document.head.appendChild(style);

// Mobile Menu Toggle (for future expansion)
function initMobileMenu() {
    // This function can be expanded when adding a mobile menu
    console.log('Mobile menu functionality ready for expansion');
}

// Performance optimization: Throttle scroll events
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
const throttledScrollHandler = throttle(() => {
    // Scroll-based animations and effects
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage) {
        const rate = scrolled * -0.3;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Console welcome message
console.log('%c🚀 WP Dev Portfolio Loaded Successfully!', 'color: #00ff88; font-size: 16px; font-weight: bold;');
console.log('%cMade with ❤️ for modern web development', 'color: #cccccc; font-size: 12px;');
