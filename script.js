// ==================== NAVBAR SCROLL EFFECT ====================
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==================== SMOOTH SCROLLING ====================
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

// ==================== PARALLAX EFFECT ====================
// Disable parallax on mobile devices for better performance
const isMobile = window.innerWidth <= 968 || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

if (!isMobile) {
    window.addEventListener('scroll', () => {
        const parallaxElements = document.querySelectorAll('.parallax-element');
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(window.pageYOffset * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
} else {
    // Remove parallax class on mobile
    document.querySelectorAll('.parallax-element').forEach(element => {
        element.style.transform = 'none';
    });
}

// ==================== INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// ==================== DYNAMIC SHOOTING STARS ====================
function createShootingStar() {
    // Reduce frequency on mobile devices
    if (isMobile && Math.random() > 0.5) return;
    
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.top = Math.random() * 50 + '%';
    star.style.left = Math.random() * 50 + '%';
    star.style.width = Math.random() * 50 + 50 + 'px';
    star.style.animationDelay = Math.random() * 3 + 's';
    
    const container = document.querySelector('.stars-container');
    if (container) {
        container.appendChild(star);
        
        // Remove the shooting star after animation completes
        setTimeout(() => {
            if (star.parentNode) {
                star.remove();
            }
        }, 3000);
    }
}

// Create shooting stars less frequently on mobile
const shootingStarInterval = isMobile ? 8000 : 5000;
setInterval(createShootingStar, shootingStarInterval);

// ==================== STATS COUNTER ANIMATION ====================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const isPercentage = element.textContent.includes('%');
    const hasPlus = element.textContent.includes('+');
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (isPercentage ? '%' : '') + (hasPlus ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (isPercentage ? '%' : '') + (hasPlus ? '+' : '');
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                animateCounter(stat, number);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutSection = document.querySelector('#about');
if (aboutSection) {
    statsObserver.observe(aboutSection);
}

// ==================== TESTIMONIAL CARD TILT EFFECT ====================
// Only enable on non-touch devices
if (!isMobile) {
    document.querySelectorAll('.testimonial-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ==================== COSMIC CIRCLES PULSE EFFECT ====================
const cosmicCircles = document.querySelectorAll('.cosmic-circle, .cosmic-ring');
cosmicCircles.forEach(circle => {
    setInterval(() => {
        circle.style.opacity = '0.5';
        setTimeout(() => {
            circle.style.opacity = '1';
        }, 1000);
    }, 5000);
});

// ==================== INITIALIZE ON DOM LOAD ====================
document.addEventListener('DOMContentLoaded', () => {
    console.log('The 27 Nakshatras - Website Loaded Successfully');
    
    // Add active class to current nav link
    const currentHash = window.location.hash || '#home';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentHash) {
            link.style.color = 'var(--gold-accent)';
        }
    });

    // Fix iOS viewport height issue
    const setVh = () => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    setVh();
    window.addEventListener('resize', setVh);

    // Prevent horizontal scroll on mobile
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflowX = 'hidden';

    // Force images to load on iOS
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.style.display = 'block';
        } else {
            img.addEventListener('load', () => {
                img.style.display = 'block';
            });
            img.addEventListener('error', () => {
                console.error('Image failed to load:', img.src);
            });
        }
    });
});

// ==================== UPDATE ACTIVE NAV ON SCROLL ====================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--gold-accent)';
        }
    });
});