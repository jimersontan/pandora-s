// Mobile menu toggle
function toggleMenu() {
    const menu = document.querySelector('.nav-menu');
    if (menu) menu.classList.toggle('open');
}

// Close menu when clicking a link (mobile)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        const menu = document.querySelector('.nav-menu');
        if (menu) menu.classList.remove('open');
    });
});

// Contact form validation
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.querySelector('[name="name"]');
        const email = form.querySelector('[name="email"]');
        const message = form.querySelector('[name="message"]');

        let valid = true;
        clearErrors(form);

        if (!name || !name.value.trim()) {
            showError(name, 'Name is required');
            valid = false;
        }

        if (!email || !email.value.trim()) {
            showError(email, 'Email is required');
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            showError(email, 'Please enter a valid email');
            valid = false;
        }

        if (!message || !message.value.trim()) {
            showError(message, 'Message is required');
            valid = false;
        }

        if (valid) {
            const btn = form.querySelector('.btn-submit');
            if (btn) {
                btn.disabled = true;
                btn.textContent = 'Sending...';
            }
            setTimeout(() => {
                alert('Thank you for your message. I\'ll get back to you soon.');
                form.reset();
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = 'Send Message';
                }
            }, 600);
        }
    });
});

function showError(input, message) {
    if (!input) return;
    const group = input.closest('.form-group');
    if (!group) return;
    let err = group.querySelector('.error');
    if (!err) {
        err = document.createElement('span');
        err.className = 'error';
        group.appendChild(err);
    }
    err.textContent = message;
}

function clearErrors(form) {
    form.querySelectorAll('.error').forEach(el => el.remove());
}
