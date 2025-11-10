// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.querySelector('.nav-links');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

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
        // Close mobile menu if open
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// FAQ Toggle Function
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const answer = element.nextElementSibling;
    const toggle = element.querySelector('.faq-toggle');
    const isOpening = !faqItem.classList.contains('active');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item.active').forEach(otherItem => {
        if (otherItem !== faqItem) {
            otherItem.classList.remove('active');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            const otherToggle = otherItem.querySelector('.faq-toggle');
            otherAnswer.classList.remove('active');
            otherToggle.textContent = '+';
        }
    });
    
    // Toggle current FAQ item
    faqItem.classList.toggle('active');
    answer.classList.toggle('active');
    
    // Update toggle icon
    if (isOpening) {
        toggle.textContent = '−';
    } else {
        toggle.textContent = '+';
    }
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Envoi en cours...';
    submitButton.disabled = true;
    
    try {
        // Using Web3Forms for email delivery
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                access_key: 'YOUR_WEB3FORMS_ACCESS_KEY', // Replace with actual key
                subject: `Nouvelle demande de contact - RapidFlow - ${data.company}`,
                from_name: 'RapidFlow Website',
                to: 'rapidflow.pro@gmail.com',
                name: data.name,
                email: data.email,
                company: data.company,
                phone: data.phone || 'Non fourni',
                message: data.message
            })
        });
        
        if (response.ok) {
            // Success message
            showMessage('Votre message a été envoyé avec succès ! Nous vous répondrons sous 24h.', 'success');
            contactForm.reset();
        } else {
            throw new Error('Erreur lors de l\'envoi');
        }
        
    } catch (error) {
        // Fallback: Show email instructions
        showMessage(`Erreur lors de l'envoi. Veuillez nous contacter directement à rapidflow.pro@gmail.com`, 'error');
        console.error('Form submission error:', error);
    } finally {
        // Reset button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
});

// Message display function
function showMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = text;
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1001;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// Scroll to contact function
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Calendly integration - Enhanced with custom styling
document.querySelectorAll('.calendly-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Custom Calendly popup with branding
        Calendly.initPopupWidget({
            url: 'https://calendly.com/rapidflow-pro/30min',
            parentElement: document.body,
            color: '#8B5CF6',
            textColor: '#FFFFFF',
            branding: true
        });
        
        return false;
    });
});

// Add CSS animations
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
    
    .nav-links.active {
        display: flex;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        padding: 1rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        border-radius: 0 0 0.5rem 0.5rem;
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
`;
document.head.appendChild(style);

// Form validation
function validateForm(formData) {
    const errors = [];
    
    if (!formData.name || formData.name.length < 2) {
        errors.push('Le nom doit contenir au moins 2 caractères');
    }
    
    if (!formData.email || !formData.email.includes('@')) {
        errors.push('Veuillez entrer une adresse email valide');
    }
    
    if (!formData.company || formData.company.length < 2) {
        errors.push('Le nom de l\'entreprise est requis');
    }
    
    if (!formData.message || formData.message.length < 10) {
        errors.push('Le message doit contenir au moins 10 caractères');
    }
    
    return errors;
}

// Enhanced form submission with validation
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Validate form
    const errors = validateForm(data);
    if (errors.length > 0) {
        showMessage(errors.join('. '), 'error');
        return;
    }
    
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Envoi en cours...';
    submitButton.disabled = true;
    
    try {
        // Using a simple email service (replace with your preferred service)
        const emailData = {
            to: 'rapidflow.pro@gmail.com',
            subject: `Nouvelle demande de contact - RapidFlow - ${data.company}`,
            html: `
                <h2>Nouvelle demande de contact</h2>
                <p><strong>Nom:</strong> ${data.name}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Entreprise:</strong> ${data.company}</p>
                <p><strong>Téléphone:</strong> ${data.phone || 'Non fourni'}</p>
                <p><strong>Message:</strong></p>
                <p>${data.message.replace(/\n/g, '<br>')}</p>
            `
        };
        
        // Simulate email sending (replace with actual email service)
        await simulateEmailSend(emailData);
        
        // Success message
        showMessage('Votre message a été envoyé avec succès ! Nous vous répondrons sous 24h.', 'success');
        contactForm.reset();
        
    } catch (error) {
        showMessage(`Erreur lors de l'envoi. Veuillez nous contacter directement à rapidflow.pro@gmail.com`, 'error');
        console.error('Form submission error:', error);
    } finally {
        // Reset button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
});

// Simulate email sending (replace with actual email service)
function simulateEmailSend(emailData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate success 90% of the time
            if (Math.random() > 0.1) {
                resolve({ success: true });
            } else {
                reject(new Error('Email service error'));
            }
        }, 1500);
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    console.log('RapidFlow website loaded successfully!');
    
    // Add loading animation to workflow illustration
    const workflowIllustration = document.querySelector('.workflow-illustration');
    if (workflowIllustration) {
        workflowIllustration.style.animationDelay = '0.5s';
    }
    
    // Add hover effects to cards
    document.querySelectorAll('.solution-card, .problem-card, .case-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});