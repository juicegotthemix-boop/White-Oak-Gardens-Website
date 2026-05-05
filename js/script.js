document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up, .reveal-scale');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Modal Logic
    const modal = document.getElementById('appointmentModal');
    const openBtns = [
        document.getElementById('bookAppointmentNav'),
        document.getElementById('bookAppointmentHero')
    ];
    const closeBtn = document.getElementById('closeModal');
    const form = document.getElementById('appointmentForm');

    openBtns.forEach(btn => {
        if(btn) {
            btn.addEventListener('click', () => {
                modal.classList.add('active');
            });
        }
    });

    if(closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Handle form submission
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, we would send this data to a backend
            alert('Thank you! Your appointment request has been received. We will contact you shortly to confirm.');
            modal.classList.remove('active');
            form.reset();
        });
    }

    // Contact Us Button
    const contactBtn = document.getElementById('contactUsBtn');
    if(contactBtn) {
        contactBtn.addEventListener('click', () => {
            alert('Thank you for your interest! Please call us at (555) 123-4567 or email leasing@whiteoakgardens.com.');
        });
    }
});
