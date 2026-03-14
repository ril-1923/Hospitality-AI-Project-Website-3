// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initScrollToTop();
    initDateValidation();
    initForms();
    initRatingSystem();
    initTooltips();
    initAnimations();
    loadFeedback();
    
    // Set minimum date for booking forms
    setMinimumDates();
});

// Navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('mainNav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Scroll to top functionality
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Set minimum dates for date inputs
function setMinimumDates() {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowString = tomorrow.toISOString().split('T')[0];
    
    // Set minimum dates for booking form
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    
    if (checkInInput) {
        checkInInput.min = today;
        checkInInput.addEventListener('change', function() {
            const checkInDate = new Date(this.value);
            checkInDate.setDate(checkInDate.getDate() + 1);
            checkOutInput.min = checkInDate.toISOString().split('T')[0];
            calculateBookingTotal();
        });
    }
    
    if (checkOutInput) {
        checkOutInput.min = tomorrowString;
        checkOutInput.addEventListener('change', calculateBookingTotal);
    }
    
    // Set maximum date for feedback stay date (today)
    const stayDateInput = document.getElementById('stayDate');
    if (stayDateInput) {
        stayDateInput.max = today;
    }
}

// Date validation
function initDateValidation() {
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    
    if (checkInInput && checkOutInput) {
        checkInInput.addEventListener('change', function() {
            validateDates();
            calculateBookingTotal();
        });
        
        checkOutInput.addEventListener('change', function() {
            validateDates();
            calculateBookingTotal();
        });
    }
}

function validateDates() {
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    
    if (checkIn && checkOut) {
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        
        if (checkOutDate <= checkInDate) {
            alert('Check-out date must be after check-in date');
            document.getElementById('checkOut').value = '';
        }
    }
}

// Room selection function
function selectRoom(type, price) {
    const roomTypeSelect = document.getElementById('roomType');
    if (roomTypeSelect) {
        roomTypeSelect.value = type;
        calculateBookingTotal();
        
        // Scroll to booking form
        document.getElementById('booking').scrollIntoView({
            behavior: 'smooth'
        });
    }
}

// Calculate booking total
function calculateBookingTotal() {
    const checkIn = document.getElementById('checkIn')?.value;
    const checkOut = document.getElementById('checkOut')?.value;
    const roomType = document.getElementById('roomType')?.value;
    const summaryDiv = document.getElementById('bookingSummary');
    
    if (!summaryDiv) return;
    
    if (checkIn && checkOut && roomType) {
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
        
        let pricePerNight = 0;
        let roomName = '';
        
        switch (roomType) {
            case 'standard':
                pricePerNight = 99;
                roomName = 'Standard Room';
                break;
            case 'deluxe':
                pricePerNight = 159;
                roomName = 'Deluxe Room';
                break;
            case 'suite':
                pricePerNight = 299;
                roomName = 'Luxury Suite';
                break;
        }
        
        const subtotal = nights * pricePerNight;
        const taxes = subtotal * 0.12; // 12% tax
        const total = subtotal + taxes;
        
        summaryDiv.innerHTML = `
            <div class="d-flex justify-content-between mb-2">
                <span>${roomName}</span>
                <span>$${pricePerNight}/night</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>${nights} night(s)</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Taxes & Fees</span>
                <span>$${taxes.toFixed(2)}</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span class="text-gold">$${total.toFixed(2)}</span>
            </div>
        `;
    } else {
        summaryDiv.innerHTML = '<p class="text-muted">Please select dates and room type to see pricing</p>';
    }
}

// Form initialization and handling
function initForms() {
    // Booking Form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Feedback Form
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', handleFeedbackSubmit);
    }
    
    // Newsletter Forms
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterModalForm = document.getElementById('newsletterModalForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    if (newsletterModalForm) {
        newsletterModalForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
    
    // Register Form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterSubmit);
    }
}

// Form submission handlers
function handleBookingSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bookingData = {
        name: document.getElementById('guestName').value,
        email: document.getElementById('guestEmail').value,
        checkIn: document.getElementById('checkIn').value,
        checkOut: document.getElementById('checkOut').value,
        roomType: document.getElementById('roomType').value,
        guests: document.getElementById('guests').value,
        specialRequests: document.getElementById('specialRequests').value
    };
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.booking-btn-text');
    const btnLoading = submitBtn.querySelector('.booking-btn-loading');
    
    btnText.classList.add('d-none');
    btnLoading.classList.remove('d-none');
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Save booking to localStorage
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookingData.id = Date.now();
        bookingData.status = 'confirmed';
        bookings.push(bookingData);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        
        // Reset loading state
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        submitBtn.disabled = false;
        
        // Show success message
        alert('Booking confirmed! You will receive a confirmation email shortly.');
        e.target.reset();
        document.getElementById('bookingSummary').innerHTML = '<p class="text-muted">Please select dates and room type to see pricing</p>';
    }, 2000);
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const contactData = {
        name: document.getElementById('contactName').value,
        email: document.getElementById('contactEmail').value,
        phone: document.getElementById('contactPhone').value,
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value,
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.contact-btn-text');
    const btnLoading = submitBtn.querySelector('.contact-btn-loading');
    
    btnText.classList.add('d-none');
    btnLoading.classList.remove('d-none');
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Save contact message to localStorage
        const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        contactData.id = Date.now();
        contacts.push(contactData);
        localStorage.setItem('contacts', JSON.stringify(contacts));
        
        // Reset loading state
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        submitBtn.disabled = false;
        
        // Show success message
        alert('Message sent successfully! We will get back to you within 24 hours.');
        e.target.reset();
    }, 2000);
}

function handleFeedbackSubmit(e) {
    e.preventDefault();
    
    const rating = document.getElementById('rating').value;
    if (!rating) {
        alert('Please provide a rating');
        return;
    }
    
    const feedbackData = {
        name: document.getElementById('feedbackName').value,
        email: document.getElementById('feedbackEmail').value,
        stayDate: document.getElementById('stayDate').value,
        roomType: document.getElementById('roomType').value,
        rating: parseInt(rating),
        comment: document.getElementById('feedbackComment').value,
        allowPublic: document.getElementById('allowPublic').checked,
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.feedback-btn-text');
    const btnLoading = submitBtn.querySelector('.feedback-btn-loading');
    
    btnText.classList.add('d-none');
    btnLoading.classList.remove('d-none');
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Save feedback to localStorage
        const feedback = JSON.parse(localStorage.getItem('feedback') || '[]');
        feedbackData.id = Date.now();
        feedback.unshift(feedbackData); // Add to beginning of array
        localStorage.setItem('feedback', JSON.stringify(feedback));
        
        // Reset loading state
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        submitBtn.disabled = false;
        
        // Show success message
        alert('Thank you for your feedback! Your review helps us improve our service.');
        e.target.reset();
        
        // Reset rating stars
        const stars = document.querySelectorAll('#ratingStars i');
        stars.forEach(star => star.classList.remove('active'));
        document.getElementById('rating').value = '';
        
        // Reload feedback display
        loadFeedback();
    }, 2000);
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    // Save to localStorage
    const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
    if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
        alert('Successfully subscribed to our newsletter!');
    } else {
        alert('You are already subscribed to our newsletter.');
    }
    
    e.target.reset();
    
    // Close modal if it exists
    const modal = bootstrap.Modal.getInstance(document.getElementById('newsletterModal'));
    if (modal) {
        modal.hide();
    }
}

function handleLoginSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple demo login (in real app, this would be handled by backend)
    if (email && password) {
        alert('Login successful! (Demo mode)');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        if (modal) {
            modal.hide();
        }
        
        e.target.reset();
    }
}

function handleRegisterSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    // Simple demo registration
    alert('Account created successfully! (Demo mode)');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
    if (modal) {
        modal.hide();
    }
    
    e.target.reset();
}

// Rating system initialization
function initRatingSystem() {
    const ratingStars = document.getElementById('ratingStars');
    if (!ratingStars) return;
    
    const stars = ratingStars.querySelectorAll('i');
    const ratingInput = document.getElementById('rating');
    
    stars.forEach((star, index) => {
        star.addEventListener('mouseenter', () => {
            highlightStars(stars, index + 1);
        });
        
        star.addEventListener('mouseleave', () => {
            const currentRating = parseInt(ratingInput.value) || 0;
            highlightStars(stars, currentRating);
        });
        
        star.addEventListener('click', () => {
            const rating = index + 1;
            ratingInput.value = rating;
            highlightStars(stars, rating);
            
            // Add active class to maintain selection
            stars.forEach((s, i) => {
                if (i < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });
}

function highlightStars(stars, count) {
    stars.forEach((star, index) => {
        if (index < count) {
            star.classList.remove('bi-star');
            star.classList.add('bi-star-fill');
        } else {
            star.classList.remove('bi-star-fill');
            star.classList.add('bi-star');
        }
    });
}

// Load and display feedback
function loadFeedback() {
    const feedbackDisplay = document.getElementById('feedbackDisplay');
    if (!feedbackDisplay) return;
    
    const feedback = JSON.parse(localStorage.getItem('feedback') || '[]');
    const publicFeedback = feedback.filter(f => f.allowPublic).slice(0, 6); // Show max 6 items
    
    if (publicFeedback.length === 0) {
        feedbackDisplay.innerHTML = `
            <div class="col-12 text-center">
                <p class="text-muted">No public feedback available yet. Be the first to share your experience!</p>
            </div>
        `;
        return;
    }
    
    feedbackDisplay.innerHTML = publicFeedback.map(f => `
        <div class="col-lg-6 mb-4">
            <div class="feedback-item">
                <div class="feedback-header">
                    <div>
                        <h6 class="mb-1">${f.name}</h6>
                        <small class="text-muted">${formatDate(f.timestamp)}</small>
                    </div>
                    <div class="stars">
                        ${'<i class="bi bi-star-fill"></i>'.repeat(f.rating)}
                        ${'<i class="bi bi-star"></i>'.repeat(5 - f.rating)}
                    </div>
                </div>
                <p class="mb-2">"${f.comment}"</p>
                ${f.roomType ? `<small class="text-muted">Stayed in: ${formatRoomType(f.roomType)}</small>` : ''}
            </div>
        </div>
    `).join('');
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatRoomType(roomType) {
    const types = {
        'standard': 'Standard Room',
        'deluxe': 'Deluxe Room',
        'suite': 'Luxury Suite'
    };
    return types[roomType] || roomType;
}

// Initialize tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Initialize animations
function initAnimations() {
    // Fade-in animation for elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe service cards, room cards, and other elements
    const elementsToAnimate = document.querySelectorAll('.service-card, .room-card, .testimonial-card, .offer-card, .contact-info-card');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

// Smooth scrolling for anchor links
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

// Room type selector change handler
document.addEventListener('change', function(e) {
    if (e.target.id === 'roomType') {
        calculateBookingTotal();
    }
});

// Auto-start testimonial carousel
document.addEventListener('DOMContentLoaded', function() {
    const testimonialCarousel = document.getElementById('testimonialCarousel');
    if (testimonialCarousel) {
        new bootstrap.Carousel(testimonialCarousel, {
            interval: 5000,
            ride: 'carousel'
        });
    }
});

// Handle form validation styling
document.addEventListener('invalid', function(e) {
    e.target.classList.add('is-invalid');
}, true);

document.addEventListener('input', function(e) {
    if (e.target.classList.contains('is-invalid') && e.target.checkValidity()) {
        e.target.classList.remove('is-invalid');
    }
});

// Handle window resize for responsive adjustments
window.addEventListener('resize', function() {
    // Adjust any responsive elements if needed
    if (window.innerWidth > 768) {
        // Desktop adjustments
    } else {
        // Mobile adjustments
    }
});

// Handle page visibility change
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden
    } else {
        // Page is visible
    }
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Service worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker can be registered here for offline functionality
    });
}