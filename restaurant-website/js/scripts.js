document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('main-nav');
    toggle.addEventListener('click', () => {
        if (nav.style.display === 'block') { nav.style.display = 'none' } else { nav.style.display = 'block' }
    });

    const form = document.getElementById('contact-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = form.elements['name'].value.trim();
        const email = form.elements['email'].value.trim();
        if (!name || !email) { alert('Please enter name and email.'); return }
        alert('Thanks, ' + name + '! We will contact you at ' + email + '.');
        form.reset();
    });

    // Fallback for images that fail to load (replaces with a placeholder)
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', () => {
            if (!img.dataset.fallback) {
                img.dataset.fallback = '1';
                img.src = 'https://via.placeholder.com/800x600?text=Image+Unavailable';
            }
        });
    });
});