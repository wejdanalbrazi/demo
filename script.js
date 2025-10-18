// Language and Theme Management
const state = {
    language: localStorage.getItem('language') || 'en',
    theme: localStorage.getItem('theme') || 'light'
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeLanguage();
    initializeForm();
    initializeButtons();
    initializeSmoothScroll();
});

// Theme Management
function initializeTheme() {
    document.body.className = state.theme === 'dark' ? 'dark-mode' : 'light-mode';
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', state.theme);
    document.body.className = state.theme === 'dark' ? 'dark-mode' : 'light-mode';
}

// Language Management
function initializeLanguage() {
    const html = document.documentElement;
    html.setAttribute('lang', state.language);
    html.setAttribute('dir', state.language === 'ar' ? 'rtl' : 'ltr');
    updateTranslations();
}

function toggleLanguage() {
    state.language = state.language === 'en' ? 'ar' : 'en';
    localStorage.setItem('language', state.language);
    
    const html = document.documentElement;
    html.setAttribute('lang', state.language);
    html.setAttribute('dir', state.language === 'ar' ? 'rtl' : 'ltr');
    updateTranslations();
}

function updateTranslations() {
    const elements = document.querySelectorAll('[data-en][data-ar]');
    elements.forEach(element => {
        const text = state.language === 'en' ? element.getAttribute('data-en') : element.getAttribute('data-ar');
        
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = text;
        } else if (element.tagName === 'OPTION') {
            element.textContent = text;
        } else {
            element.textContent = text;
        }
    });
}

// Button Event Listeners
function initializeButtons() {
    const langToggle = document.getElementById('langToggle');
    const themeToggle = document.getElementById('themeToggle');
    
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

// Form Handling
function initializeForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                projectType: document.getElementById('projectType').value,
                budgetRange: document.getElementById('budgetRange').value,
                message: document.getElementById('message').value
            };
            
            // Log to console (in a real app, you'd send to a server)
            console.log('Contact Form Submission:', formData);
            
            // Show success message
            if (successMessage) {
                successMessage.style.display = 'block';
                
                // Hide after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }
            
            // Reset form
            form.reset();
        });
    }
}

// Smooth Scrolling for Navigation Links
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Don't prevent default for links that are just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Intersection Observer for Fade-in Animations (Optional Enhancement)
if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe portfolio cards and service cards
    document.addEventListener('DOMContentLoaded', () => {
        const cards = document.querySelectorAll('.portfolio-card, .service-card, .process-step');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    });
}
