// DOM Elements
const navbar = document.getElementById('navbar');
const buyButton = document.getElementById('buyButton');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.navmenu');

// Navbar scroll effect
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.navlink');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animation observer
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

    // Add animate-in class to elements that should animate
    const animateElements = document.querySelectorAll(
        '.instruction-card, .product-showcase, .creator-card, .section-title'
    );
    
    animateElements.forEach(el => {
        el.classList.add('animate-in');
        observer.observe(el);
    });
}

// Enhanced buy button functionality
function initBuyButton() {
    let isProcessing = false;
    
    buyButton.addEventListener('click', async function(e) {
        e.preventDefault();
        
        if (isProcessing) return;
        
        isProcessing = true;
        
        // Add loading state
        buyButton.classList.add('loading');
        buyButton.style.transform = 'scale(0.98)';
        
        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Success state
        buyButton.classList.remove('loading');
        buyButton.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
        buyButton.innerHTML = '<span class="btn-text">Thank You! Order Received</span>';
        buyButton.style.transform = 'scale(1)';
        
        // Add success animation
        buyButton.style.animation = 'pulse 0.6s ease-in-out';
        
        // Show success message
        showSuccessMessage();
        
        // Reset after delay
        setTimeout(() => {
            buyButton.style.background = 'linear-gradient(135deg, var(--primary-green), var(--secondary-green))';
            buyButton.innerHTML = '<span class="btn-text">BUY NOW</span><div class="btn-loading"><div class="spinner"></div></div>';
            buyButton.style.animation = '';
            isProcessing = false;
        }, 3000);
    });
}

// Success message display
function showSuccessMessage() {
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div class="success-content">
            <div class="success-icon">✓</div>
            <h3>Order Confirmed!</h3>
            <p>You'll receive an email confirmation shortly.</p>
        </div>
    `;
    
    // Add styles
    successMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        padding: 40px;
        text-align: center;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transition: all 0.3s ease;
        border: 2px solid var(--primary-green);
    `;
    
    document.body.appendChild(successMessage);
    
    // Animate in
    setTimeout(() => {
        successMessage.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);
    
    // Remove after delay
    setTimeout(() => {
        successMessage.style.transform = 'translate(-50%, -50%) scale(0)';
        setTimeout(() => {
            document.body.removeChild(successMessage);
        }, 300);
    }, 2500);
}

// Mobile menu toggle
function initMobileMenu() {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.navlink').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// Parallax effect for hero section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const shapes = document.querySelectorAll('.shape');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (hero) {
            heroContent.style.transform = `translateY(${rate}px)`;
            
            shapes.forEach((shape, index) => {
                const shapeRate = rate * (0.3 + index * 0.1);
                shape.style.transform = `translateY(${shapeRate}px)`;
            });
        }
    });
}

// Enhanced hover effects for cards
function initCardEffects() {
    const cards = document.querySelectorAll('.instruction-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotateX(5deg)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg)';
            this.style.boxShadow = '';
        });
    });
}

// Typing animation for hero title
function initTypingAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 500);
}

// Floating animation for game image
function initFloatingAnimation() {
    const gameImage = document.querySelector('.game-image');
    if (gameImage) {
        let floatDirection = 1;
        let currentFloat = 0;
        
        setInterval(() => {
            currentFloat += floatDirection * 0.5;
            if (currentFloat > 10 || currentFloat < -10) {
                floatDirection *= -1;
            }
            gameImage.style.transform = `translateY(${currentFloat}px)`;
        }, 50);
    }
}

// Progress indicator
function initProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--jungle-orange), var(--accent-blue));
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize all functionality
function init() {
    // Core functionality
    initSmoothScrolling();
    initScrollAnimations();
    initBuyButton();
    initMobileMenu();
    
    // Enhanced effects
    initParallaxEffect();
    initCardEffects();
    initTypingAnimation();
    initFloatingAnimation();
    initProgressIndicator();
    
    // Event listeners
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Performance optimization
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleNavbarScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Additional CSS for success message and mobile menu
const additionalStyles = `
    .success-content .success-icon {
        font-size: 3rem;
        color: var(--primary-green);
        margin-bottom: 20px;
    }
    
    .success-content h3 {
        font-family: 'Orbitron', sans-serif;
        color: var(--primary-green);
        margin-bottom: 10px;
    }
    
    .success-content p {
        color: var(--gray-text);
    }
    
    @media (max-width: 768px) {
        .navmenu.active {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(45, 143, 71, 0.95);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 20px;
            gap: 20px;
            border-radius: 0 0 20px 20px;
        }
        
        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
    
    .scroll-progress {
        box-shadow: 0 0 10px rgba(255, 107, 53, 0.5);
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Start everything when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Optional: Add some fun Easter eggs
document.addEventListener('keydown', (e) => {
    // Konami code: ↑↑↓↓←→←→BA
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 
                       'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    
    if (!window.konamiProgress) window.konamiProgress = 0;
    
    if (e.code === konamiCode[window.konamiProgress]) {
        window.konamiProgress++;
        if (window.konamiProgress === konamiCode.length) {
            // Easter egg activated!
            document.body.style.animation = 'rainbow 2s ease-in-out';
            setTimeout(() => {
                document.body.style.animation = '';
                window.konamiProgress = 0;
            }, 2000);
        }
    } else {
        window.konamiProgress = 0;
    }
});

// Rainbow animation for Easter egg
const rainbowKeyframes = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        25% { filter: hue-rotate(90deg); }
        50% { filter: hue-rotate(180deg); }
        75% { filter: hue-rotate(270deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = rainbowKeyframes;
document.head.appendChild(rainbowStyle);