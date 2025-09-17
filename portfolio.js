// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initFilterButtons();
    initPortfolioItems();
    initTeamCards();
    initTestimonialSection();
    initScrollAnimations();
    initNavigation();
});

// Filter Buttons Functionality
function initFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Portfolio Items Interactions
function initPortfolioItems() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        const image = item.querySelector('.portfolio-image img');
        const overlay = item.querySelector('.portfolio-overlay');
        const link = item.querySelector('.portfolio-link');
        
        // Add hover effects
        item.addEventListener('mouseenter', function() {
            image.style.transform = 'scale(1.1)';
            image.style.filter = 'grayscale(0%)';
        });
        
        item.addEventListener('mouseleave', function() {
            image.style.transform = 'scale(1)';
            image.style.filter = 'grayscale(100%)';
        });
        
        // Portfolio link click
        if (link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const title = item.querySelector('h3').textContent;
                showPortfolioModal(title, image.src);
            });
        }
    });
}

// Portfolio Modal
function showPortfolioModal(title, imageSrc) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'portfolio-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <img src="${imageSrc}" alt="${title}">
                <h3>${title}</h3>
                <p>This is a detailed view of the ${title} project. Click outside to close.</p>
            </div>
        </div>
    `;
    
    // Add modal styles
    const modalStyles = `
        .portfolio-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .modal-content {
            background: #1a1a1a;
            border-radius: 15px;
            padding: 30px;
            max-width: 600px;
            width: 100%;
            position: relative;
            text-align: center;
            animation: modalSlideIn 0.3s ease-out;
        }
        
        .modal-close {
            position: absolute;
            top: 15px;
            right: 20px;
            background: none;
            border: none;
            color: #ffffff;
            font-size: 2rem;
            cursor: pointer;
            transition: color 0.3s ease;
        }
        
        .modal-close:hover {
            color: #00ff88;
        }
        
        .modal-content img {
            width: 100%;
            max-width: 400px;
            height: auto;
            border-radius: 10px;
            margin-bottom: 20px;
        }
        
        .modal-content h3 {
            color: #00ff88;
            font-size: 1.5rem;
            margin-bottom: 15px;
        }
        
        .modal-content p {
            color: #cccccc;
            line-height: 1.6;
        }
        
        @keyframes modalSlideIn {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#modal-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'modal-styles';
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeModal = () => {
        modal.style.animation = 'modalSlideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    };
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    // Add slide out animation
    const slideOutStyles = `
        @keyframes modalSlideOut {
            from {
                opacity: 1;
                transform: scale(1);
            }
            to {
                opacity: 0;
                transform: scale(0.8);
            }
        }
    `;
    
    if (!document.querySelector('#modal-slideout-styles')) {
        const slideOutStyleSheet = document.createElement('style');
        slideOutStyleSheet.id = 'modal-slideout-styles';
        slideOutStyleSheet.textContent = slideOutStyles;
        document.head.appendChild(slideOutStyleSheet);
    }
}

// Team Cards Interactions
function initTeamCards() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        const socialLinks = card.querySelectorAll('.social-links a');
        
        // Social link interactions
        socialLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const platform = this.querySelector('i').className;
                let platformName = '';
                
                if (platform.includes('facebook')) platformName = 'Facebook';
                else if (platform.includes('twitter')) platformName = 'Twitter';
                else if (platform.includes('linkedin')) platformName = 'LinkedIn';
                else if (platform.includes('instagram')) platformName = 'Instagram';
                
                showSocialModal(platformName);
            });
        });
        
        // Card hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Social Media Modal
function showSocialModal(platform) {
    const modal = document.createElement('div');
    modal.className = 'social-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="social-icon">
                    <i class="fab fa-${platform.toLowerCase()}"></i>
                </div>
                <h3>Connect on ${platform}</h3>
                <p>Follow us on ${platform} for the latest updates and behind-the-scenes content!</p>
                <button class="btn btn-primary">Visit ${platform}</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal
    const closeModal = () => {
        document.body.removeChild(modal);
    };
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// Testimonial Section
function initTestimonialSection() {
    const testimonialSection = document.querySelector('.testimonial-section');
    
    if (testimonialSection) {
        // Add parallax effect
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            testimonialSection.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.portfolio-item, .team-card, .section-header');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Navigation Functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's a link to another page (like index.html), don't prevent default
            if (href && href.includes('.html')) {
                return; // Let the browser handle the navigation
            }
            
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Smooth scrolling for all anchor links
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
    const testimonialSection = document.querySelector('.testimonial-section');
    
    if (testimonialSection) {
        const rate = scrolled * -0.2;
        testimonialSection.style.transform = `translateY(${rate}px)`;
    }
}, 16);

window.addEventListener('scroll', throttledScrollHandler);

// Console welcome message
console.log('%c🎨 Portfolio Page Loaded Successfully!', 'color: #00ff88; font-size: 16px; font-weight: bold;');
console.log('%cExplore the interactive portfolio and team sections', 'color: #cccccc; font-size: 12px;');
