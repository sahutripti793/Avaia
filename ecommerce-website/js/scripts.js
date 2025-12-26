// Smooth scrolling for navigation links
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

// Add to cart functionality (basic implementation)
const addToCartButtons = document.querySelectorAll('.add-to-cart');
let cartCount = 0;

addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
        cartCount++;
        // You can update a cart icon or display a message here
        alert('Product added to cart! Total items: ' + cartCount);
        // In a real application, you'd update the cart icon in the navigation
    });
});

// Simple search functionality (placeholder)
const searchIcon = document.querySelector('.fa-search');
searchIcon.addEventListener('click', function() {
    const searchTerm = prompt('Enter search term:');
    if (searchTerm) {
        alert('Searching for: ' + searchTerm);
        // In a real application, you'd implement actual search functionality
    }
});

// Category card hover effects (already handled in CSS, but can add JS interactions)
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', function() {
        const categoryName = this.querySelector('h3').textContent;
        alert('Redirecting to ' + categoryName + ' category');
        // In a real application, you'd navigate to the category page
    });
});

// Offer card click effects
const offerCards = document.querySelectorAll('.offer-card');
offerCards.forEach(card => {
    card.addEventListener('click', function() {
        const offerTitle = this.querySelector('h3').textContent;
        alert('Applying offer: ' + offerTitle);
        // In a real application, you'd apply the discount or navigate to relevant products
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});

// Lazy loading for images (basic implementation)
const images = document.querySelectorAll('img');
const imageOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px 50px 0px'
};

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            observer.unobserve(img);
        }
    });
}, imageOptions);

images.forEach(img => imageObserver.observe(img));

// Form validation for potential contact forms (placeholder)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Animation on scroll (basic implementation)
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

// Apply animation to sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});