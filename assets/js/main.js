/**
 * Phoenix Homes Real Estate - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    /**
     * Header scroll class
     */
    const header = document.querySelector('.header');
    const headerScrolled = () => {
        if (window.scrollY > 100) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    };
    window.addEventListener('load', headerScrolled);
    window.addEventListener('scroll', headerScrolled);

    /**
     * Mobile navigation toggle
     */
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileNavToggle) {
        mobileNavToggle.addEventListener('click', function(e) {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    /**
     * Close mobile nav when clicking on links
     */
    document.querySelectorAll('.nav-menu a').forEach(item => {
        item.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileNavToggle.classList.remove('active');
            }
        });
    });

    /**
     * Property search filters
     */
    const propertyFilters = document.querySelectorAll('.property-filter');
    if (propertyFilters.length > 0) {
        propertyFilters.forEach(filter => {
            filter.addEventListener('change', filterProperties);
        });
    }

    function filterProperties() {
        const propertyType = document.querySelector('.filter-type').value;
        const propertyLocation = document.querySelector('.filter-location').value;
        const propertyBedrooms = document.querySelector('.filter-bedrooms').value;
        const propertyMinPrice = document.querySelector('.filter-min-price').value;
        const propertyMaxPrice = document.querySelector('.filter-max-price').value;
        
        const properties = document.querySelectorAll('.property-card');
        
        properties.forEach(property => {
            const type = property.dataset.type;
            const location = property.dataset.location;
            const bedrooms = parseInt(property.dataset.bedrooms);
            const price = parseInt(property.dataset.price);
            
            let isVisible = true;
            
            if (propertyType && propertyType !== 'all' && type !== propertyType) {
                isVisible = false;
            }
            
            if (propertyLocation && propertyLocation !== 'all' && location !== propertyLocation) {
                isVisible = false;
            }
            
            if (propertyBedrooms && propertyBedrooms !== 'all' && bedrooms < parseInt(propertyBedrooms)) {
                isVisible = false;
            }
            
            if (propertyMinPrice && price < parseInt(propertyMinPrice)) {
                isVisible = false;
            }
            
            if (propertyMaxPrice && price > parseInt(propertyMaxPrice)) {
                isVisible = false;
            }
            
            if (isVisible) {
                property.style.display = 'block';
            } else {
                property.style.display = 'none';
            }
        });
    }

    /**
     * Property image slider
     */
    const propertySliders = document.querySelectorAll('.property-slider');
    if (propertySliders.length > 0) {
        propertySliders.forEach(slider => {
            const slides = slider.querySelectorAll('.property-slide');
            const prevBtn = slider.querySelector('.slider-prev');
            const nextBtn = slider.querySelector('.slider-next');
            let currentSlide = 0;
            
            function showSlide(n) {
                slides.forEach(slide => slide.style.display = 'none');
                currentSlide = (n + slides.length) % slides.length;
                slides[currentSlide].style.display = 'block';
            }
            
            if (prevBtn && nextBtn) {
                prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
                nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
            }
            
            showSlide(0);
        });
    }

    /**
     * Contact form validation
     */
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            
            // Simple validation
            if (!name.value.trim()) {
                isValid = false;
                showError(name, 'Please enter your name');
            } else {
                removeError(name);
            }
            
            if (!email.value.trim()) {
                isValid = false;
                showError(email, 'Please enter your email');
            } else if (!isValidEmail(email.value)) {
                isValid = false;
                showError(email, 'Please enter a valid email');
            } else {
                removeError(email);
            }
            
            if (!subject.value.trim()) {
                isValid = false;
                showError(subject, 'Please enter a subject');
            } else {
                removeError(subject);
            }
            
            if (!message.value.trim()) {
                isValid = false;
                showError(message, 'Please enter your message');
            } else {
                removeError(message);
            }
            
            if (isValid) {
                // Here you would typically send the form data to a server
                // For now, we'll just show a success message
                const formElements = contactForm.elements;
                for (let i = 0; i < formElements.length; i++) {
                    if (formElements[i].type !== 'submit') {
                        formElements[i].value = '';
                    }
                }
                
                const successMessage = document.createElement('div');
                successMessage.className = 'alert alert-success';
                successMessage.textContent = 'Your message has been sent. Thank you!';
                contactForm.prepend(successMessage);
                
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            }
        });
    }

    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorElement = formGroup.querySelector('.error-message') || document.createElement('div');
        
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        
        if (!formGroup.querySelector('.error-message')) {
            formGroup.appendChild(errorElement);
        }
        
        input.classList.add('is-invalid');
    }

    function removeError(input) {
        const formGroup = input.parentElement;
        const errorElement = formGroup.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.remove();
        }
        
        input.classList.remove('is-invalid');
    }

    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    /**
     * Smooth scroll for anchor links
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /**
     * Animation on scroll
     */
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    function checkIfInView() {
        const windowHeight = window.innerHeight;
        const windowTopPosition = window.scrollY;
        const windowBottomPosition = windowTopPosition + windowHeight;
        
        animatedElements.forEach(element => {
            const elementHeight = element.offsetHeight;
            const elementTopPosition = element.offsetTop;
            const elementBottomPosition = elementTopPosition + elementHeight;
            
            // Check if element is in view
            if (
                (elementBottomPosition >= windowTopPosition) &&
                (elementTopPosition <= windowBottomPosition)
            ) {
                element.classList.add('animated');
            }
        });
    }
    
    window.addEventListener('scroll', checkIfInView);
    window.addEventListener('load', checkIfInView);
});