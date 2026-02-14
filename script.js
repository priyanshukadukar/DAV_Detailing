// Header animation on page load
document.addEventListener('DOMContentLoaded', function() {
    const header = document.getElementById('mainHeader');

    // Show header with animation after a short delay
    setTimeout(() => {
        header.classList.remove('header-hidden');
        header.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

        // Animate nav items
        const navItems = document.querySelectorAll('nav a, .btn');
        navItems.forEach((item, index) => {
            item.style.animationDelay = `${0.1 * (index + 1)}s`;
        });
    }, 300);
});

// Mobile menu toggle
function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    const menuToggle = document.querySelector(".menu-toggle");

    navMenu.classList.toggle("active");
    menuToggle.classList.toggle("active");

    // Close menu when clicking a link
    if (navMenu.classList.contains("active")) {
        const navLinks = document.querySelectorAll("nav a");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }
}

// Header scroll effect
let lastScroll = 0;
window.addEventListener("scroll", () => {
    const header = document.getElementById("mainHeader");
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    // Hide/show header on scroll
    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        header.style.transform = "translateY(-100%)";
    } else {
        // Scrolling up
        header.style.transform = "translateY(0)";
    }
    lastScroll = currentScroll;

    // Trigger animations on scroll
    animateOnScroll();
});

// Smooth parallax effect
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Hero section parallax
    const text = document.querySelector(".outline-text");
    const car = document.querySelector(".car-container");

    if (text) {
        text.style.transform = `translateX(-50%) translateY(${scrollY * 0.25}px)`;
    }

    if (car) {
        car.style.transform = `translateY(${scrollY * -0.15}px)`;
    }

    // About section background parallax
    const aboutBg = document.querySelector(".about-bg");
    if (aboutBg) {
        aboutBg.style.transform = `translateX(-50%) translateY(${scrollY * 0.2}px)`;
        aboutBg.style.left = "50%";
        aboutBg.style.top = "50%";
    }
});

// Initialize when page loads
document.addEventListener("DOMContentLoaded", function () {
    // Add click event to book now button
    const bookBtn = document.querySelector(".btn");
    if (bookBtn) {
        bookBtn.addEventListener("click", function () {
            alert("Booking feature would open a scheduling form in a real implementation.");
            // Animation feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }

    // Add click events to other buttons
    const videoBtn = document.querySelector(".video-btn");
    if (videoBtn) {
        videoBtn.addEventListener("click", function () {
            alert("This would play a full-length video showcasing our detailing process.");
            // Animation feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }

    const aboutBtn = document.querySelector(".about-btn");
    if (aboutBtn) {
        aboutBtn.addEventListener("click", function () {
            alert("This would navigate to a more detailed about page.");
            // Animation feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }

    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card, .xpel-card, .ppf-card, .ceramic-card, .wrap-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Initialize animations on load
    animateOnScroll();
});

// Video content visibility observer
document.addEventListener("DOMContentLoaded", () => {
    const videoContent = document.querySelector(".video-content");
    const videoSection = document.querySelector("#video");
    const aboutSection = document.querySelector("#about");

    if (!videoContent || !videoSection || !aboutSection) return;

    /* Show text when Video section enters */
    const videoObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    videoContent.classList.add("visible");
                    videoContent.classList.remove("hidden");
                }
            });
        },
        { threshold: 0.4 }
    );

    /* Hide text when About section enters */
    const aboutObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    videoContent.classList.remove("visible");
                    videoContent.classList.add("hidden");
                }
            });
        },
        { threshold: 0.2 }
    );

    videoObserver.observe(videoSection);
    aboutObserver.observe(aboutSection);
});

// Animation on scroll function
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll, .scale-in, .rotate-in, .bounce-in, .slide-in-left, .slide-in-right, .fade-in-left, .fade-in-right, .fade-in-up');

    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if (elementPosition < screenPosition) {
            element.classList.add('animated');

            // Special handling for XPEL hero
            if (element.classList.contains('xpel-hero')) {
                element.classList.add('animated');
            }
        }
    });
}

// Initialize scroll animation
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const navMenu = document.getElementById("navMenu");
    const menuToggle = document.querySelector(".menu-toggle");

    if (navMenu.classList.contains("active") &&
        !navMenu.contains(e.target) &&
        !menuToggle.contains(e.target)) {
        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");
    }
});

// Additional interactive animations
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effect to services
    const serviceItems = document.querySelectorAll('.services-list li');
    serviceItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 100);
        });
    });

    // Add click animation to map link
    const mapLink = document.querySelector('.map-link');
    mapLink.addEventListener('click', function(e) {
        e.preventDefault();
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
            alert('This would open Google Maps in a real implementation');
        }, 200);
    });

    // Animate rating stars
    const stars = document.querySelectorAll('.stars i');
    stars.forEach((star, index) => {
        star.style.animationDelay = `${index * 0.2}s`;
        star.style.animation = `starTwinkle 2s ease-in-out infinite ${index * 0.2}s`;
    });

    // Add star twinkle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes starTwinkle {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.8; }
        }
        .stars i {
            animation: starTwinkle 2s ease-in-out infinite;
        }
    `;
    document.head.appendChild(style);
});

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('quoteForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');

    // Form validation and submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Show loading animation
        submitBtn.classList.add('loading');
        submitBtn.textContent = 'Sending...';

        // Simulate API call
        setTimeout(() => {
            // Reset button
            submitBtn.classList.remove('loading');
            submitBtn.textContent = 'Submit Request';

            // Show success message
            successMessage.style.display = 'block';

            // Hide success message after 3 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 3000);

            // Reset form
            form.reset();
        }, 1500);
    });

    // Add hover effect to social icons
    const socialIcons = document.querySelectorAll('.social div');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
        });

        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        // Add click event
        icon.addEventListener('click', function() {
            const platform = this.classList[0];
            let url = '#';

            switch(platform) {
                case 'facebook':
                    url = 'https://facebook.com/onestopcarcare';
                    break;
                case 'instagram':
                    url = 'https://instagram.com/onestopcarcare';
                    break;
                case 'google':
                    url = 'https://maps.google.com/?q=2320+King+George+Blvd+Surrey+BC';
                    break;
            }

            window.open(url, '_blank');
        });
    });

    // Add animation to form inputs on focus
    const inputs = document.querySelectorAll('.form input, .form select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });

    // Copy email to clipboard
    const emailIcon = document.querySelector('.info:nth-child(2) .icon');
    emailIcon.addEventListener('click', function() {
        const email = 'contact@onestopcarcare.ca';
        navigator.clipboard.writeText(email).then(() => {
            const original = this.innerHTML;
            this.innerHTML = '✓';
            this.style.background = 'rgba(27, 181, 18, 0.8)';

            setTimeout(() => {
                this.innerHTML = original;
                this.style.background = 'rgba(255, 255, 255, 0.18)';
            }, 2000);
        });
    });
});