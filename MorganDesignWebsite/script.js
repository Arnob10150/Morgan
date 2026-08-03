/**
 * script.js
 * Morgan Design BD
 * Interactivity and Animations
 */

document.addEventListener("DOMContentLoaded", function () {
    // 1. Initialize AOS Animation Library
    // Ensures scroll animations are smooth and trigger at the right time
    AOS.init({
        duration: 800,
        easing: 'ease-in-out-cubic',
        once: true,
        offset: 50,
        disable: 'mobile' // Optional: disables on mobile for better performance, but let's keep it responsive
    });

    // We can override the disable behavior above by re-initializing or just letting it run on mobile too.
    // Given modern phones, AOS is fine. We will re-init just to be sure it runs everywhere.
    AOS.init({
        duration: 800,
        easing: 'ease-in-out-cubic',
        once: true,
        offset: 50
    });

    // 2. Navbar Scroll Effect
    // Adds a solid background to the transparent navbar when scrolling down
    const mainNav = document.getElementById('mainNav');

    if (mainNav) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                mainNav.classList.add('navbar-scrolled');
            } else {
                mainNav.classList.remove('navbar-scrolled');
            }
        });
    }

    // 3. Auto update copyright year in footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a.nav-link[href^="#"], a.btn[href^="#"], a.link-arrow[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                // Close mobile menu if open
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }

                // Scroll to element accounting for fixed header height (approx 80px)
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 5. Contact Form Submission Handler (Prevent Default for Demo)
    const contactForm = document.querySelector('.contact-form-wrapper form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Simple loading state
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
            submitBtn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Inquiry Sent Successfully';
                submitBtn.classList.remove('btn-premium-dark');
                submitBtn.classList.add('btn-success');

                this.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.classList.add('btn-premium-dark');
                    submitBtn.classList.remove('btn-success');
                }, 3000);
            }, 1500);
        });
    }
});
