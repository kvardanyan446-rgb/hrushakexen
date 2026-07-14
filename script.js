// ==========================================================================
// La Maison Sucrée — Scripts
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });

    // Close menu when a link is clicked
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
      });
    });
  }

  // Highlight active nav link on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  const setActiveLink = () => {
    let currentId = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  // Sticky header shadow on scroll
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 20px rgba(42,24,16,0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // Add to cart buttons — simple feedback state
  document.querySelectorAll('.btn-cart').forEach(button => {
    button.addEventListener('click', () => {
      const original = button.innerHTML;
      button.innerHTML = 'Added ✓';
      button.style.opacity = '0.8';
      setTimeout(() => {
        button.innerHTML = original;
        button.style.opacity = '1';
      }, 1200);
    });
  });

  // Favourite (heart) toggle
  document.querySelectorAll('.product-fav').forEach(button => {
    button.addEventListener('click', () => {
      button.classList.toggle('active');
      const svg = button.querySelector('svg');
      if (button.classList.contains('active')) {
        svg.setAttribute('fill', '#c17a45');
        svg.setAttribute('stroke', '#c17a45');
      } else {
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
      }
    });
  });

  // Contact form submit (demo only — no backend)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const button = contactForm.querySelector('.btn-submit');
      const original = button.innerHTML;
      button.innerHTML = 'Message Sent ✓';
      contactForm.reset();
      setTimeout(() => {
        button.innerHTML = original;
      }, 2000);
    });
  }

  // Newsletter form submit (demo only — no backend)
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const button = newsletterForm.querySelector('button');
      const original = button.textContent;
      button.textContent = 'Joined ✓';
      newsletterForm.reset();
      setTimeout(() => {
        button.textContent = original;
      }, 2000);
    });
  }

});