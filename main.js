document.addEventListener('DOMContentLoaded', () => {
  // Initialize standard elements
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initWhatsAppButton();
  initBookingModal();
  initNewsletterForm();

  // Page-specific initializations
  if (document.querySelector('.testimonial-slider')) initTestimonialSlider();
  if (document.querySelector('.counter-number')) initCounters();
  if (document.querySelector('.program-filter-btn')) initProgramFilters();
  if (document.querySelector('.gallery-grid')) initLightboxGallery();
  if (document.getElementById('contactForm')) initContactForm();
});

// Sticky Navbar Scroll Logic
function initNavbar() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      nav.classList.add('glass-nav', 'py-3', 'shadow-lg');
      nav.classList.remove('py-5', 'bg-transparent');
    } else {
      nav.classList.remove('glass-nav', 'py-3', 'shadow-lg');
      nav.classList.add('py-5', 'bg-transparent');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check
}

// Mobile Menu Toggle
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    const isClosed = mobileMenu.classList.contains('mobile-menu-inactive');
    const svg = menuBtn.querySelector('svg');
    
    if (isClosed) {
      mobileMenu.classList.remove('mobile-menu-inactive');
      mobileMenu.classList.add('mobile-menu-active');
      svg.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
    } else {
      mobileMenu.classList.remove('mobile-menu-active');
      mobileMenu.classList.add('mobile-menu-inactive');
      svg.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
    }
  });

  // Close mobile menu when clicking a link
  const links = mobileMenu.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('mobile-menu-active');
      mobileMenu.classList.add('mobile-menu-inactive');
      const svg = menuBtn.querySelector('svg');
      svg.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
    });
  });
}

// Scroll Reveal Animations using Intersection Observer
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once revealed
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
}

// Dynamic Counter Animations
function initCounters() {
  const counters = document.querySelectorAll('.counter-number');
  if (counters.length === 0) return;

  const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.getAttribute('data-suffix') || '';
    const speed = 100; // lower is faster
    const increment = Math.ceil(target / speed);
    
    let current = 0;
    const update = () => {
      current += increment;
      if (current < target) {
        counter.innerText = current + suffix;
        setTimeout(update, 15);
      } else {
        counter.innerText = target + suffix;
      }
    };
    update();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// Programs Filter Tabs Logic
function initProgramFilters() {
  const filterBtns = document.querySelectorAll('.program-filter-btn');
  const programCards = document.querySelectorAll('.program-card');
  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states on buttons
      filterBtns.forEach(b => {
        b.classList.remove('bg-red-600', 'text-white');
        b.classList.add('bg-gray-800', 'text-gray-300');
      });
      btn.classList.remove('bg-gray-800', 'text-gray-300');
      btn.classList.add('bg-red-600', 'text-white');

      const filter = btn.getAttribute('data-filter');

      programCards.forEach(card => {
        const categories = card.getAttribute('data-categories').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'block';
          // Force a reflow to trigger CSS transitions
          card.classList.add('reveal', 'active');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Gallery Lightbox Modal
function initLightboxGallery() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length === 0) return;

  // Create lightbox markup and append to body
  const lightbox = document.createElement('div');
  lightbox.id = 'lightboxModal';
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <span class="close-lightbox">&times;</span>
    <img class="lightbox-content" id="lightboxImage" src="" alt="Zoomed view">
    <div id="lightboxCaption" class="text-center text-white mt-4 font-semibold text-lg"></div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = lightbox.querySelector('.close-lightbox');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('.gallery-overlay h3')?.innerText || '';
      
      lightbox.style.display = 'block';
      lightboxImg.src = img.src;
      lightboxCaption.innerText = caption;
      document.body.style.overflow = 'hidden'; // Lock scroll
    });
  });

  const closeLightbox = () => {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scroll
  };

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Handle escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.style.display === 'block') closeLightbox();
  });
}

// Testimonials Slider with Navigation Bullets & Auto-slide
function initTestimonialSlider() {
  const slider = document.querySelector('.testimonial-slider');
  const slides = slider.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dotsContainer = document.getElementById('testimonial-dots');
  
  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoSlideInterval;

  // Generate Navigation Dots
  if (dotsContainer) {
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = `w-3 h-3 rounded-full transition-all duration-300 ${index === 0 ? 'bg-red-600 w-6' : 'bg-gray-600'}`;
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoSlide();
      });
      dotsContainer.appendChild(dot);
    });
  }

  const updateDots = () => {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('button');
    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.className = 'w-3 h-3 rounded-full transition-all duration-300 bg-red-600 w-6';
      } else {
        dot.className = 'w-3 h-3 rounded-full transition-all duration-300 bg-gray-600';
      }
    });
  };

  const goToSlide = (index) => {
    slides.forEach(slide => {
      slide.classList.add('hidden', 'opacity-0');
    });
    
    currentIndex = (index + slides.length) % slides.length;
    
    slides[currentIndex].classList.remove('hidden');
    // Small delay to trigger transition opacity
    setTimeout(() => {
      slides[currentIndex].classList.remove('opacity-0');
    }, 20);

    updateDots();
  };

  const nextSlide = () => {
    goToSlide(currentIndex + 1);
  };

  const prevSlide = () => {
    goToSlide(currentIndex - 1);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

  const startAutoSlide = () => {
    autoSlideInterval = setInterval(nextSlide, 5000);
  };

  const resetAutoSlide = () => {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  };

  // Initialize
  goToSlide(0);
  startAutoSlide();
}

// Reusable Dynamic Booking Modal Logic
function initBookingModal() {
  // Create booking modal markup dynamically
  const bookingModal = document.createElement('div');
  bookingModal.id = 'bookingModal';
  bookingModal.className = 'fixed inset-0 z-50 hidden overflow-y-auto bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center p-4';
  bookingModal.innerHTML = `
    <div class="relative bg-gray-900 border border-gray-800 text-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl transition-all transform scale-95 opacity-0 duration-300" id="bookingModalContent">
      <!-- Top banner image -->
      <div class="h-32 bg-cover bg-center relative" style="background-image: url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop')">
        <div class="absolute inset-0 bg-black bg-opacity-65 flex items-center px-8">
          <div>
            <h3 class="text-2xl font-bold text-white uppercase tracking-wider">Start Your Journey</h3>
            <p class="text-gray-300 text-sm">Fill in details for your fitness program</p>
          </div>
        </div>
        <button id="closeBookingBtn" class="absolute top-4 right-4 text-white hover:text-red-500 bg-black bg-opacity-50 hover:bg-opacity-80 p-2 rounded-full transition-all" aria-label="Close modal">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <!-- Booking Form -->
      <form id="bookingModalForm" class="p-8 space-y-4">
        <div>
          <label class="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">Full Name</label>
          <input type="text" required class="w-full bg-gray-800 border border-gray-700 rounded-lg py-2.5 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition" placeholder="John Doe">
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">Email Address</label>
            <input type="email" required class="w-full bg-gray-800 border border-gray-700 rounded-lg py-2.5 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition" placeholder="john@example.com">
          </div>
          <div>
            <label class="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">Phone Number</label>
            <input type="tel" required class="w-full bg-gray-800 border border-gray-700 rounded-lg py-2.5 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition" placeholder="98765 43210">
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">Select Program</label>
            <select id="bookingProgramSelect" class="w-full bg-gray-800 border border-gray-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-red-600 transition">
              <option value="trial">Free 1-Day Trial Visit</option>
              <option value="weightloss">Weight Loss Program</option>
              <option value="muscle">Muscle Building</option>
              <option value="strength">Strength Training</option>
              <option value="crossfit">CrossFit</option>
              <option value="yoga">Yoga & Flexibility</option>
              <option value="functional">Functional Fitness</option>
            </select>
          </div>
          <div>
            <label class="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">Preferred Time Slot</label>
            <select class="w-full bg-gray-800 border border-gray-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-red-600 transition">
              <option value="morning_early">Early Morning (6 AM - 9 AM)</option>
              <option value="morning_late">Late Morning (9 AM - 12 PM)</option>
              <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
              <option value="evening">Evening (4 PM - 8 PM)</option>
              <option value="night">Night (8 PM - 10 PM)</option>
            </select>
          </div>
        </div>

        <div class="flex items-center space-x-2 pt-2">
          <input type="checkbox" id="termsCheck" required class="rounded bg-gray-800 border-gray-700 text-red-600 focus:ring-0 focus:ring-offset-0">
          <label for="termsCheck" class="text-xs text-gray-400">I agree to the gym terms & health guidelines.</label>
        </div>

        <button type="submit" class="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg uppercase tracking-wider transition duration-300">
          Submit Booking
        </button>
      </form>

      <!-- Success View -->
      <div id="bookingSuccessMessage" class="hidden p-10 text-center space-y-4">
        <div class="w-16 h-16 bg-red-600 bg-opacity-20 text-red-500 rounded-full flex items-center justify-center mx-auto">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
        </div>
        <h3 class="text-2xl font-bold text-white uppercase tracking-wider">Booking Successful!</h3>
        <p class="text-gray-300 text-sm">Thank you for booking. Our fitness counselor will contact you shortly to confirm your session details.</p>
        <button id="successCloseBtn" class="py-2 px-6 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg uppercase transition">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(bookingModal);

  const modalContent = document.getElementById('bookingModalContent');
  const form = document.getElementById('bookingModalForm');
  const successMsg = document.getElementById('bookingSuccessMessage');
  const closeBtn = document.getElementById('closeBookingBtn');
  const successCloseBtn = document.getElementById('successCloseBtn');
  const programSelect = document.getElementById('bookingProgramSelect');

  window.openBookingModal = (programVal = 'trial') => {
    bookingModal.classList.remove('hidden');
    // Small delay to trigger animation
    setTimeout(() => {
      modalContent.classList.remove('scale-95', 'opacity-0');
      modalContent.classList.add('scale-100', 'opacity-100');
    }, 10);
    
    if (programSelect) {
      programSelect.value = programVal;
    }
    document.body.style.overflow = 'hidden';
  };

  window.closeBookingModal = () => {
    modalContent.classList.remove('scale-100', 'opacity-100');
    modalContent.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      bookingModal.classList.add('hidden');
      form.classList.remove('hidden');
      successMsg.classList.add('hidden');
      form.reset();
    }, 300);
    document.body.style.overflow = 'auto';
  };

  closeBtn.addEventListener('click', window.closeBookingModal);
  successCloseBtn.addEventListener('click', window.closeBookingModal);
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) window.closeBookingModal();
  });

  // Global event delegation for booking triggers
  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-booking-trigger]');
    if (trigger) {
      e.preventDefault();
      const value = trigger.getAttribute('data-booking-val') || 'trial';
      window.openBookingModal(value);
    }
  });

  // Handle Form Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.classList.add('hidden');
    successMsg.classList.remove('hidden');
  });
}

// Floating WhatsApp Button
function initWhatsAppButton() {
  const waBtn = document.createElement('a');
  waBtn.href = 'https://wa.me/919876543210?text=Hi!%20I%20am%20interested%20in%20joining%20the%20gym.%20Can%20I%20get%20more%20details?';
  waBtn.target = '_blank';
  waBtn.rel = 'noopener noreferrer';
  waBtn.className = 'fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-12 h-12 md:w-14 md:h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition duration-300 float-animation';
  waBtn.setAttribute('aria-label', 'Contact on WhatsApp');
  waBtn.innerHTML = `
    <svg class="w-8 h-8 fill-current" viewBox="0 0 24 24">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.579 1.966 14.12 .94 11.5 1.002 6.061 1.002 1.64 5.37 1.636 10.8c-.001 1.701.452 3.36 1.309 4.811L1.93 20.892l5.717-1.738zm11.233-5.263c-.3-.149-1.772-.875-2.046-.975-.276-.101-.476-.149-.676.15-.2.299-.775.975-.95 1.174-.175.199-.35.224-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.795-1.492-1.777-1.666-2.076-.175-.3-.019-.462.13-.611.135-.134.3-.349.45-.524.15-.175.2-.299.3-.499.1-.2.05-.375-.025-.524-.075-.15-.676-1.628-.925-2.228-.243-.584-.489-.504-.676-.514-.174-.008-.375-.01-.576-.01-.2 0-.526.075-.801.374-.275.3-1.05 1.024-1.05 2.5 0 1.472 1.075 2.894 1.225 3.094.15.2 2.11 3.224 5.116 4.525.715.31 1.273.495 1.71.635.717.227 1.37.195 1.885.118.574-.085 1.771-.724 2.022-1.424.25-.699.25-1.298.175-1.423-.075-.125-.275-.199-.575-.349z"/>
    </svg>
  `;
  document.body.appendChild(waBtn);
}

// Newsletter Email Submit Logic
function initNewsletterForm() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const submitBtn = form.querySelector('button');
      if (!emailInput || !submitBtn) return;

      const originalText = submitBtn.innerText;
      submitBtn.disabled = true;
      submitBtn.innerText = 'Subscribing...';

      setTimeout(() => {
        submitBtn.className = 'py-3 px-6 bg-green-600 text-white font-bold rounded-r-lg uppercase text-sm transition duration-300';
        submitBtn.innerText = 'Subscribed!';
        emailInput.value = '';
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.className = 'py-3 px-6 bg-red-600 hover:bg-red-700 text-white font-bold rounded-r-lg uppercase text-sm transition duration-300';
          submitBtn.innerText = originalText;
        }, 3000);
      }, 1200);
    });
  });
}

// Contact Form Handler
function initContactForm() {
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (!form || !formStatus) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.disabled = true;
    btn.innerText = 'Sending Message...';

    setTimeout(() => {
      formStatus.classList.remove('hidden', 'text-red-500');
      formStatus.classList.add('text-green-500');
      formStatus.innerText = 'Thank you! Your message has been sent successfully. We will get back to you shortly.';
      
      btn.innerText = 'Sent!';
      form.reset();

      setTimeout(() => {
        btn.disabled = false;
        btn.innerText = originalText;
        formStatus.classList.add('hidden');
      }, 5000);
    }, 1500);
  });
}
