/**
 * Dr. Ishant Mundey Physiotherapy & Rehabilitation Centre
 * Main Client-Side JavaScript Logic
 * Zero-dependencies, ultra-fast loading, conversion & SEO optimized.
 * Author: Antigravity
 * OS: Windows-compatible
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- UI Elements ---
  const headerNav = document.getElementById('header-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const menuBackdrop = document.getElementById('menu-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const faqItems = document.querySelectorAll('.faq-item');
  const bookingForm = document.getElementById('appointment-form');
  const successToast = document.getElementById('success-toast');
  const successToastClose = document.getElementById('success-toast-close');
  const counterElements = document.querySelectorAll('.counter-anim');
  const revealElements = document.querySelectorAll('.reveal');

  // --- Sticky Navbar Transition ---
  const handleNavbarScroll = () => {
    if (window.scrollY > 30) {
      headerNav.classList.add('scrolled');
    } else {
      headerNav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Run once in case page loads scrolled down

  // --- Mobile Drawer Navigation (Accessibility Guarded) ---
  const toggleMobileMenu = () => {
    const isOpen = mobileNav.classList.contains('active');
    
    if (isOpen) {
      // Close menu
      mobileNav.classList.remove('active');
      menuToggle.classList.remove('active');
      menuBackdrop.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    } else {
      // Open menu
      mobileNav.classList.add('active');
      menuToggle.classList.add('active');
      menuBackdrop.classList.add('active');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
      
      // Accessibility focus trap inside drawer
      const focusableElements = mobileNav.querySelectorAll('a, button');
      if (focusableElements.length > 0) {
        setTimeout(() => focusableElements[0].focus(), 100);
      }
    }
  };

  menuToggle.addEventListener('click', toggleMobileMenu);
  menuBackdrop.addEventListener('click', toggleMobileMenu);

  // Close mobile drawer on link selection
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // Handle ESC key to close mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
      toggleMobileMenu();
    }
  });

  // --- ScrollSpy: Highlight Active Menu Link ---
  const scrollspyOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Highlights as section occupies center viewport
    threshold: 0
  };

  const scrollspyCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Desktop Navbar
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        // Mobile Drawer Navbar
        mobileLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const scrollspyObserver = new IntersectionObserver(scrollspyCallback, scrollspyOptions);
  
  // Observe sections
  document.querySelectorAll('section[id]').forEach(section => {
    scrollspyObserver.observe(section);
  });

  // --- Interactive Services Categories (Tabs) ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const serviceCards = document.querySelectorAll('.service-card-wrapper');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      // Add active to current button
      button.classList.add('active');

      const filter = button.getAttribute('data-filter');

      // Filter cards
      serviceCards.forEach(card => {
        const categories = card.getAttribute('data-categories').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'block';
          // Animate entrance
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease';
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- Interactive FAQ Accordion (Accessible states) ---
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    
    // Set initial dynamic accessibility states
    trigger.setAttribute('aria-expanded', 'false');
    panel.style.maxHeight = '0px';

    trigger.addEventListener('click', () => {
      const isAlreadyActive = item.classList.contains('active');

      // Close all FAQs first (collapsible accordion style)
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        otherItem.querySelector('.faq-panel').style.maxHeight = '0px';
      });

      if (!isAlreadyActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        // Calculate exact content height for smooth transition
        const answerElement = panel.querySelector('.faq-answer');
        panel.style.maxHeight = `${answerElement.offsetHeight}px`;
      }
    });
  });

  // --- Testimonial Slider ---
  let currentSlide = 0;
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const dotsContainer = document.getElementById('slider-dots');

  if (testimonialSlides.length > 0) {
    // Generate indicator dots
    testimonialSlides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      if (idx === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to testimonial slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const updateSlider = () => {
      // Slide track offset calculation
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      
      // Update dots state
      const dots = dotsContainer.querySelectorAll('.slider-dot');
      dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };

    const goToSlide = (idx) => {
      currentSlide = idx;
      updateSlider();
    };

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % testimonialSlides.length;
      updateSlider();
    };

    const prevSlide = () => {
      currentSlide = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
      updateSlider();
    };

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Auto rotate testimonials
    let sliderTimer = setInterval(nextSlide, 7000);

    // Reset timer on manual navigation
    const resetSliderTimer = () => {
      clearInterval(sliderTimer);
      sliderTimer = setInterval(nextSlide, 7000);
    };

    [prevBtn, nextBtn, dotsContainer].forEach(el => {
      el.addEventListener('click', resetSliderTimer);
    });
  }

  // --- Statistics Counters Animation ---
  const counterObserverOptions = {
    threshold: 0.5, // Trigger when 50% visible
    rootMargin: '0px'
  };

  const counterCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target'));
        const isDecimal = el.getAttribute('data-decimal') === 'true';
        let count = 0;
        const speed = 60; // Higher = faster
        const increment = target / speed;

        const updateCounter = () => {
          count += increment;
          if (count < target) {
            el.innerText = isDecimal ? count.toFixed(1) : Math.floor(count);
            setTimeout(updateCounter, 20);
          } else {
            el.innerText = isDecimal ? target.toFixed(1) : target;
          }
        };

        updateCounter();
        observer.unobserve(el); // Animate only once
      }
    });
  };

  const counterObserver = new IntersectionObserver(counterCallback, counterObserverOptions);
  counterElements.forEach(el => counterObserver.observe(el));

  // --- Scroll Reveal Animations ---
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Appointment Booking Form Handling & WhatsApp Integration ---
  if (bookingForm) {
    // Phone validation utility
    const isValidIndianPhone = (phone) => {
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      return cleanPhone.length === 10 && (cleanPhone.startsWith('9') || cleanPhone.startsWith('8') || cleanPhone.startsWith('7') || cleanPhone.startsWith('6'));
    };

    // Date validation: Prevent booking in the past
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
    }

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve field values
      const name = document.getElementById('booking-name').value.trim();
      const phone = document.getElementById('booking-phone').value.trim();
      const problem = document.getElementById('booking-problem').value;
      const date = document.getElementById('booking-date').value;
      const time = document.getElementById('booking-time').value;
      const message = document.getElementById('booking-message').value.trim();

      // Perform checks
      if (!name) {
        alert('Please enter your name.');
        return;
      }

      if (!phone || !isValidIndianPhone(phone)) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }

      if (problem === "") {
        alert('Please select your pain area or treatment required.');
        return;
      }

      if (!date) {
        alert('Please select your preferred appointment date.');
        return;
      }

      if (time === "") {
        alert('Please select your preferred time slot.');
        return;
      }

      // Store in localStorage as backup log
      const appointmentDetails = {
        name,
        phone,
        problem,
        date,
        time,
        message,
        timestamp: new Date().toISOString()
      };

      const existingBookings = JSON.parse(localStorage.getItem('mundey_appointments') || '[]');
      existingBookings.push(appointmentDetails);
      localStorage.setItem('mundey_appointments', JSON.stringify(existingBookings));

      // Construct WhatsApp Direct Message
      const clinicWhatsAppNumber = '918800506607'; // Format: Country code without '+' or spaces
      const waText = `Hello Dr. Ishant Kumar, I would like to book a physiotherapy appointment. Below are my details:\n\n` +
                     `• *Name:* ${name}\n` +
                     `• *Phone:* ${phone}\n` +
                     `• *Condition:* ${problem}\n` +
                     `• *Date:* ${date}\n` +
                     `• *Time Slot:* ${time}\n` +
                     (message ? `• *Note:* ${message}` : '');
                     
      const encodedText = encodeURIComponent(waText);
      const whatsappURL = `https://wa.me/${clinicWhatsAppNumber}?text=${encodedText}`;

      // Trigger conversion tracking events if setup (Analytics placeholders)
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'appointment_form_submit', {
          'event_category': 'Engagement',
          'event_label': problem
        });
      }

      // Show success toast on UI
      successToast.classList.add('active');

      // Clear the form
      bookingForm.reset();

      // Automatically close success toast and redirect to WhatsApp after a brief delay
      setTimeout(() => {
        successToast.classList.remove('active');
        // Redirect to WhatsApp
        window.open(whatsappURL, '_blank');
      }, 2500);
    });
  }

  // Success toast manually close button
  if (successToastClose) {
    successToastClose.addEventListener('click', () => {
      successToast.classList.remove('active');
    });
  }

  // --- Dynamic WhatsApp Click Event Tracking ---
  const whatsappButtons = document.querySelectorAll('a[href^="https://wa.me"]');
  whatsappButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_click', {
          'event_category': 'Contact',
          'event_label': btn.getAttribute('id') || 'floating_icon'
        });
      }
    });
  });

  // --- Dynamic Phone Call Click Event Tracking ---
  const callButtons = document.querySelectorAll('a[href^="tel:"]');
  callButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'call_click', {
          'event_category': 'Contact',
          'event_label': btn.getAttribute('id') || 'navigation_cta'
        });
      }
    });
  });
});
