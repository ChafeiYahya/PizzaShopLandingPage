// Custom JavaScript for Pizza Parlor

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /**
   * Header scroll class
   */
  const header = document.querySelector('.navbar');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on page load
  }

  /**
   * Animation on scroll
   */
  AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true,
    mirror: false
  });

  /**
   * Porfolio isotope and filter
   */
  let menuContainer = document.querySelector('.menu-container');
  if (menuContainer) {
    let menuIsotope = new Isotope(menuContainer, {
      itemSelector: '.menu-item',
      layoutMode: 'fitRows'
    });

    let menuFilters = document.querySelectorAll('#menu-flters li');

    menuFilters.forEach(function(el) {
      el.addEventListener('click', function() {
        menuFilters.forEach(function(li) {
          li.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        menuIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        menuIsotope.on('arrangeComplete', function() {
          AOS.refresh();
        });
      });
    });
  }

  /**
   * Testimonials slider
   */
  new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Parallax hover effect
   */
  document.querySelectorAll('.parallax-hover').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width * 10;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height * 10;
      el.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });

  /**
   * Delicious section scroll-controlled animation
   */
  const deliciousSection = document.querySelector('#delicious');
  const deliciousAnimation = document.querySelector('.delicious-animation-container');

  if (deliciousSection && deliciousAnimation) {
    const handleDeliciousScroll = () => {
      const sectionTop = deliciousSection.offsetTop;
      const sectionHeight = deliciousSection.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrollY = window.scrollY;

      // Calculate when section center reaches screen center
      const sectionCenter = sectionTop + (sectionHeight / 2);

      // Animation starts when section starts entering viewport from bottom
      const animationStart = sectionTop - windowHeight;
      // Animation completes when section center reaches screen center
      const animationEnd = sectionCenter - (windowHeight / 2);

      // Calculate scroll progress
      let scrollProgress = 0;

      if (scrollY >= animationStart && scrollY <= animationEnd) {
        // Animation is in progress
        const totalScrollDistance = animationEnd - animationStart;
        const currentScrollDistance = scrollY - animationStart;
        scrollProgress = Math.min(Math.max(currentScrollDistance / totalScrollDistance, 0), 1);
      } else if (scrollY > animationEnd) {
        // Animation is complete - section is at center or past it
        scrollProgress = 1;
      }

      // Apply transform and opacity based on scroll progress
      const translateX = -100 + (scrollProgress * 100); // From -100% to 0%
      const opacity = scrollProgress;

      deliciousAnimation.style.transform = `translateX(${translateX}%)`;
      deliciousAnimation.style.opacity = opacity;
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleDeliciousScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll);

    // Initialize on page load
    handleDeliciousScroll();
  }

  /**
   * Instagram Feed Functionality
   */
  const instagramPosts = document.querySelectorAll('.instagram-post');

  // Add click functionality to Instagram posts
  instagramPosts.forEach((post) => {
    post.addEventListener('click', function() {
      // Simulate opening Instagram post (you can replace with actual Instagram URLs)
      const instagramUrl = 'https://instagram.com/laboiteitalienne';
      window.open(instagramUrl, '_blank', 'noopener,noreferrer');
    });

    // Add hover effect with slight delay for each post
    post.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
    });

    post.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  /**
   * Instagram Feed Animation
   */
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const instagramObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe Instagram posts for scroll animations
  instagramPosts.forEach((post) => {
    post.style.opacity = '0';
    post.style.transform = 'translateY(30px)';
    post.style.transition = 'all 0.6s ease';
    instagramObserver.observe(post);
  });

  /**
   * Instagram Stats Animation
   */
  function animateInstagramStats() {
    const stats = document.querySelectorAll('.instagram-stats span');
    stats.forEach((stat) => {
      const heartIcon = stat.querySelector('.fa-heart');
      const commentIcon = stat.querySelector('.fa-comment');

      if (heartIcon) {
        stat.addEventListener('mouseenter', () => {
          heartIcon.style.color = '#ff3040';
          heartIcon.style.transform = 'scale(1.2)';
        });

        stat.addEventListener('mouseleave', () => {
          heartIcon.style.color = 'white';
          heartIcon.style.transform = 'scale(1)';
        });
      }

      if (commentIcon) {
        stat.addEventListener('mouseenter', () => {
          commentIcon.style.transform = 'scale(1.1)';
        });

        stat.addEventListener('mouseleave', () => {
          commentIcon.style.transform = 'scale(1)';
        });
      }
    });
  }

  // Initialize Instagram stats animation
  animateInstagramStats();

  /**
   * Load More Instagram Posts (Simulation)
   */
  const loadMoreBtn = document.querySelector('.btn-instagram');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
      // Add loading state
      const originalText = this.innerHTML;
      this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Chargement...';
      this.style.pointerEvents = 'none';

      // Simulate loading delay
      setTimeout(() => {
        this.innerHTML = originalText;
        this.style.pointerEvents = 'auto';

        // Add a subtle success animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
          this.style.transform = 'scale(1)';
        }, 150);
      }, 1000);
    });
  }

});