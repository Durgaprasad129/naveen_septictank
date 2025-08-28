
// WhatsApp helper & small UX niceties
const WA_NUMBER = '917842424293';
function waMessage(text='Hi, I would like to book a septic tank cleaning.'){
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url,'_blank');
}

// New Mobile Navigation System
function toggleMobileNav() {
  const hamburger = document.querySelector('.hamburger-menu');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const menu = document.querySelector('.mobile-nav-menu');
  const body = document.body;
  
  if (hamburger && overlay && menu) {
    const isActive = hamburger.classList.contains('active');
    
    if (isActive) {
      // Close menu
      hamburger.classList.remove('active');
      overlay.classList.remove('active');
      menu.classList.remove('active');
      body.style.overflow = '';
    } else {
      // Open menu
      hamburger.classList.add('active');
      overlay.classList.add('active');
      menu.classList.add('active');
      body.style.overflow = 'hidden';
    }
  }
}

// Initialize mobile navigation
function initMobileNav() {
  // Create mobile navigation elements if they don't exist
  let overlay = document.querySelector('.mobile-nav-overlay');
  let menu = document.querySelector('.mobile-nav-menu');
  
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'mobile-nav-overlay';
    document.body.appendChild(overlay);
  }
  
  if (!menu) {
    menu = document.createElement('div');
    menu.className = 'mobile-nav-menu';
    
    // Get navigation links from existing nav
    const navLinks = document.querySelector('.navlinks');
    if (navLinks) {
      const links = navLinks.querySelectorAll('a');
      links.forEach(link => {
        const navItem = document.createElement('div');
        navItem.className = 'nav-item';
        
        // Check if it's a CTA button
        if (link.classList.contains('btn-cta')) {
          navItem.classList.add('cta');
        }
        
        const newLink = link.cloneNode(true);
        newLink.className = ''; // Remove existing classes
        navItem.appendChild(newLink);
        menu.appendChild(navItem);
      });
    }
    
    document.body.appendChild(menu);
  }
  
  // Add event listeners
  const hamburger = document.querySelector('.hamburger-menu');
  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileNav);
  }
  
  // Close menu when clicking overlay
  overlay.addEventListener('click', toggleMobileNav);
  
  // Close menu when clicking nav links
  menu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      toggleMobileNav();
    }
  });
  
  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('active')) {
      toggleMobileNav();
    }
  });
  
  // Close menu on window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && menu.classList.contains('active')) {
      toggleMobileNav();
    }
  });
}

// Touch interactions will be redesigned

// Smooth scroll enhancement for mobile
function initSmoothScroll() {
  // Enhanced smooth scrolling for anchor links
  document.addEventListener('click', (e) => {
    const target = e.target.closest('a[href^="#"]');
    if (target) {
      e.preventDefault();
      const targetId = target.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
}

// Mobile-specific performance optimizations
function initMobileOptimizations() {
  // Lazy load images on mobile for better performance
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    });
    
    // Observe images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  // Add touch feedback for buttons
  document.addEventListener('touchstart', (e) => {
    const button = e.target.closest('.btn, button, .service-card');
    if (button) {
      button.style.transform = 'scale(0.98)';
      button.style.transition = 'transform 0.1s ease';
    }
  }, { passive: true });
  
  document.addEventListener('touchend', (e) => {
    const button = e.target.closest('.btn, button, .service-card');
    if (button) {
      setTimeout(() => {
        button.style.transform = '';
      }, 100);
    }
  }, { passive: true });
}

// Mobile viewport height fix for iOS
function initViewportFix() {
  // Fix for iOS viewport height issues
  const setVH = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  };
  
  setVH();
  window.addEventListener('resize', setVH);
  window.addEventListener('orientationchange', () => {
    setTimeout(setVH, 100);
  });
}

// Initialize all functionality
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.querySelector('.year');
  if (yearEl) { 
    yearEl.textContent = new Date().getFullYear(); 
  }
  
  // Initialize mobile navigation
  initMobileNav();
  
  // Initialize remaining features
  initSmoothScroll();
  initMobileOptimizations();
  initViewportFix();
  
  // Add mobile class to body for CSS targeting
  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    document.body.classList.add('mobile-device');
  }
});
