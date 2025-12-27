    
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    hamburger.addEventListener("click", () => {
        // Toggle mobile menu
        navLinks.classList.toggle("active");
    });
 
 
 /* Select all slides */
    const slides = document.querySelectorAll('.slide');
    let currentIndex = 0;

    /* Function to change slide */
    function showNextSlide() {
        // Remove active class from current slide
        slides[currentIndex].classList.remove('active');

        // Move to next slide
        currentIndex = (currentIndex + 1) % slides.length;

        // Add active class to new slide
        slides[currentIndex].classList.add('active');
    }

    /* Change slide every 6 seconds */
    setInterval(showNextSlide, 6000);


  // Select the custom cursor element
  const cursor = document.querySelector('.gold-cursor');

  // Track mouse movement
  document.addEventListener('mousemove', (e) => {
    cursor.style.top = e.clientY + 'px';
    cursor.style.left = e.clientX + 'px';
  });

  // Add glow expansion on click
  document.addEventListener('mousedown', () => {
    cursor.style.transform += ' scale(1.6)';
  });

  document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  });



  // Select all elements that should animate on scroll
  const revealElements = document.querySelectorAll('.reveal');

  // Function to check visibility
  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach((el) => {
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 120; // distance from bottom before revealing

      if (elementTop < windowHeight - revealPoint) {
        el.classList.add('active');
      }
    });
  }

  // Run on scroll
  window.addEventListener('scroll', revealOnScroll);

  // Run on page load
  revealOnScroll();


