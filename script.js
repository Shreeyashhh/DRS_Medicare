document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // Mobile Menu Toggle
    // -------------------------------------------------------------
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            // Toggle icon between hamburger and times
            const icon = menuBtn.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('open')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
        
        // Close menu when a link is clicked (mobile)
        const navLinksList = navMenu.querySelectorAll('.nav-link');
        navLinksList.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // -------------------------------------------------------------
    // Sticky Header Scroll Effect
    // -------------------------------------------------------------
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // -------------------------------------------------------------
    // Scroll Spy & Navigation Highlight
    // -------------------------------------------------------------
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function scrollSpy() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-link[href*="${sectionId}"]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-link[href*="${sectionId}"]`)?.classList.remove('active');
            }
        });
    }
    window.addEventListener('scroll', scrollSpy);

    // -------------------------------------------------------------
    // Scroll Reveal Animation (Intersection Observer)
    // -------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once revealed to keep animations clean (optional, but good for performance)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // -------------------------------------------------------------
    // Testimonials Carousel
    // -------------------------------------------------------------
    const slides = document.querySelectorAll('.testimonial-slide');
    const container = document.getElementById('testimonialContainer');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('dotsContainer');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    if (container && totalSlides > 0) {
        // Create indicator dots dynamically
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
        
        const dots = document.querySelectorAll('.dot');
        
        function updateCarousel() {
            container.style.transform = `translateX(-${currentSlide * 100}%)`;
            dots.forEach((dot, idx) => {
                if (idx === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }
        
        function goToSlide(slideIndex) {
            currentSlide = slideIndex;
            updateCarousel();
        }
        
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        
        // Auto play every 6 seconds
        let autoPlay = setInterval(nextSlide, 6000);
        
        // Pause auto play on mouse hover
        const sliderWrapper = document.getElementById('testimonialSlider');
        if (sliderWrapper) {
            sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoPlay));
            sliderWrapper.addEventListener('mouseleave', () => {
                clearInterval(autoPlay);
                autoPlay = setInterval(nextSlide, 6000);
            });
        }
    }

    // -------------------------------------------------------------
    // Modal - Appointment Booking
    // -------------------------------------------------------------
    const modal = document.getElementById('bookingModal');
    const openModalBtns = document.querySelectorAll('.js-open-booking');
    const closeModalBtn = document.getElementById('closeModal');
    
    function openModal() {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop page scrolling
    }
    
    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Re-enable page scrolling
    }
    
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside the modal container
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // -------------------------------------------------------------
    // Toast Notification System
    // -------------------------------------------------------------
    const toastContainer = document.getElementById('toastContainer');
    
    function showToast(title, message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const iconClass = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
        
        toast.innerHTML = `
            <div class="toast-icon"><i class="fas ${iconClass}"></i></div>
            <div class="toast-content">
                <h5>${title}</h5>
                <p>${message}</p>
            </div>
        `;
        
        toastContainer.appendChild(toast);
        
        // Trigger reflow for slide animation
        setTimeout(() => toast.classList.add('show'), 10);
        
        // Remove toast after 4 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    // -------------------------------------------------------------
    // Form Submission Handling
    // -------------------------------------------------------------
    
    // 1. Appointment Booking Form (Modal)
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data
            const name = document.getElementById('bookName').value;
            const email = document.getElementById('bookEmail').value;
            const phone = document.getElementById('bookPhone').value;
            const doctor = document.getElementById('bookDoctor').value;
            const date = document.getElementById('bookDate').value;
            
            // Simple validation
            if (!name || !phone || !doctor || !date) {
                showToast('Validation Error', 'Please fill in all required fields.', 'error');
                return;
            }
            
            // Simulated submission success
            closeModal();
            showToast(
                'Booking Confirmed!', 
                `Thank you, ${name}. Your consultancy with ${doctor} is scheduled for ${date}. We will contact you soon.`, 
                'success'
            );
            
            bookingForm.reset();
        });
    }

    // 2. Contact/Quick Message Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const message = document.getElementById('contactMessage').value;
            
            if (!name || !email || !message) {
                showToast('Validation Error', 'Please fill in all fields.', 'error');
                return;
            }
            
            showToast(
                'Message Sent!', 
                `Hello ${name}, your query has been recorded. Our team will get back to you shortly.`, 
                'success'
            );
            
            contactForm.reset();
        });
    }
});
