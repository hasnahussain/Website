$(document).ready(function () {
  
  $('a[href^="#"]').on('click', function (e) {
    const href = $(this).attr('href');
    if (href === "#" || href === "") return;

    e.preventDefault();
    const target = $(href);
    if (target.length) {
      $('html, body').animate({ scrollTop: target.offset().top }, 600);
    }
  });

  
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $('nav').addClass('scrolled');
    } else {
      $('nav').removeClass('scrolled');
    }
  });

 
  const bg = new Image();
  bg.src = 'images/qincorebackground.jpg';
  $(bg).on('load', function () {
    $('.hero-content').addClass('animate');
  });


  $('#hamburger').click(function () {
    $(this).toggleClass('active');
    $('.nav-menu').toggleClass('active');
  });

 
  $('.nav-menu a').click(function () {
    $('#hamburger').removeClass('active');
    $('.nav-menu').removeClass('active');
  });

  
  function isInViewport(element) {
    const elementTop = $(element).offset().top;
    const elementBottom = elementTop + $(element).outerHeight();
    const viewportTop = $(window).scrollTop();
    const viewportBottom = viewportTop + $(window).height();

    return elementBottom > viewportTop && elementTop < viewportBottom;
  }

  function checkFadeInElements() {
    $('.fade-in').each(function () {
      if (isInViewport(this)) {
        $(this).addClass('visible');
      }
    });
  }

  
  checkFadeInElements();

 
  $(window).on('scroll resize', function () {
    checkFadeInElements();
  });

  const aboutCards = document.querySelectorAll('#about .section-card');
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  aboutCards.forEach(card => {
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    aboutObserver.observe(card);
  });

  
// service
  const servicesSection = document.querySelector('.services-section');
  const serviceCards = document.querySelectorAll('.services-section .service-card');
  const servicesTitle = document.querySelector('.services-section .section-title');
  

  class CardAnimationManager {
    constructor() {
      this.animatedCards = new Set();
      this.isAnimating = false;
      this.hasTriggered = false; 
    }
  
    async animateCard(card, delay = 0) {
      return new Promise((resolve) => {
        setTimeout(() => {
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
            card.classList.add('animated');
            this.animatedCards.add(card);
            resolve();
          });
        }, delay);
      });
    }
  
    async animateAllCards() {
      if (this.isAnimating || this.hasTriggered) return;
      this.isAnimating = true;
      this.hasTriggered = true;

    
      if (servicesTitle && !servicesTitle.classList.contains('title-animated')) {
        servicesTitle.style.opacity = '1';
        servicesTitle.style.transform = 'translateY(0)';
        servicesTitle.classList.add('title-animated');
        
       
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      const animationPromises = [];
      
      serviceCards.forEach((card, index) => {
       
        if (this.animatedCards.has(card)) return;

       
        const delay = index * 80;
        animationPromises.push(this.animateCard(card, delay));
      });

    
      await Promise.all(animationPromises);
      this.isAnimating = false;
    }

    resetCards() {
      serviceCards.forEach(card => {
        card.classList.remove('animated');
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.98)';
      });
      
      if (servicesTitle) {
        servicesTitle.style.opacity = '0';
        servicesTitle.style.transform = 'translateY(20px)';
        servicesTitle.classList.remove('title-animated');
      }
      
      this.animatedCards.clear();
      this.hasTriggered = false;
    }
  }
  
 
  const cardAnimationManager = new CardAnimationManager();
  

  const servicesObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
     
        cardAnimationManager.animateAllCards();
      }
    });
  }, { 
    threshold: [0.1, 0.3], 
    rootMargin: '0px 0px -20px 0px' 
  });
  
  
  function setupServicesAnimation() {
   
    if (servicesTitle) {
      servicesTitle.style.opacity = '0';
      servicesTitle.style.transform = 'translateY(20px)';
      servicesTitle.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    }

    
    serviceCards.forEach((card, index) => {
  
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px) scale(0.98)'; 
      
      
      card.style.transition = 'opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      card.style.willChange = 'opacity, transform';
      
      
      card.addEventListener('mouseenter', () => {
        if (cardAnimationManager.animatedCards.has(card)) {
          card.style.transform = 'translateY(-8px) scale(1.03)';
          card.style.transition = 'transform 0.2s ease';
        }
      });
      
      card.addEventListener('mouseleave', () => {
        if (cardAnimationManager.animatedCards.has(card)) {
          card.style.transform = 'translateY(0) scale(1)';
          card.style.transition = 'transform 0.3s ease';
        }
      });
    });
  }
  
 
  function initServicesAnimation() {
    console.log(`Found ${serviceCards.length} service cards`);
    
    setupServicesAnimation();
    
    if (servicesSection) {
      servicesObserver.observe(servicesSection);
      console.log('Services observer initialized');
    } else {
      console.error('Services section not found');
    }
  }

 
  initServicesAnimation();

 
  window.cardAnimationManager = cardAnimationManager;

  console.log("Enhanced QInCore site loaded with smooth services animation.");
});

  





