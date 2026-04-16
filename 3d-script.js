// Create Floating Particles
function createParticles() {
  const particleContainer = document.querySelector('.particle-container');
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDuration = (10 + Math.random() * 20) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    particleContainer.appendChild(particle);
  }
}

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = navMenu.querySelectorAll('a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-container')) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  }
});

// Smooth scroll for navigation links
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

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
  });
}

// Scroll animations with Intersection Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe cards and items
document.querySelectorAll('.feature-card, .gallery-item, .stat-box, .info-box').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(50px)';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  observer.observe(el);
});

// Mouse tracking for 3D effect
document.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.feature-card');
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    const angleX = (e.clientY - cardCenterY) * 0.1;
    const angleY = (cardCenterX - e.clientX) * 0.1;

    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
  });
});

// Reset transform on mouse leave
document.addEventListener('mouseleave', () => {
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 100) {
    navbar.style.background = 'rgba(15, 15, 30, 0.99)';
    navbar.style.boxShadow = '0 5px 20px rgba(102, 126, 234, 0.3)';
  } else {
    navbar.style.background = 'rgba(15, 15, 30, 0.95)';
    navbar.style.boxShadow = 'none';
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Initialize particles on page load
window.addEventListener('load', createParticles);

// Add parallax effect to hero section
const hero = document.querySelector('.hero');
window.addEventListener('scroll', () => {
  const scrollPosition = window.pageYOffset;
  if (hero) {
    hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
  }
});

// Typing animation for title
const title = document.querySelector('.title');
if (title) {
  const text = title.textContent;
  title.textContent = '';
  let index = 0;

  function typeText() {
    if (index < text.length) {
      title.textContent += text.charAt(index);
      index++;
      setTimeout(typeText, 100);
    }
  }

  window.addEventListener('load', () => {
    setTimeout(typeText, 500);
  });
}

// Add smooth hover effect to buttons
const buttons = document.querySelectorAll('.submit-btn');
buttons.forEach(btn => {
  btn.addEventListener('mouseover', function() {
    this.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.6)';
  });
  btn.addEventListener('mouseout', function() {
    this.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.5)';
  });
});

// Add scroll spy for navigation
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const scrollPosition = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      const navLinks = document.querySelectorAll('.nav-menu a');
      navLinks.forEach(link => {
        link.style.color = '#fff';
      });
      const activeLink = document.querySelector(`.nav-menu a[href="#${section.id}"]`);
      if (activeLink) {
        activeLink.style.color = 'var(--primary)';
      }
    }
  });
});

console.log('3D Website Loaded Successfully! 🎉');
