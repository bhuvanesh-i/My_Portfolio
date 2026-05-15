// ── Header scroll shrink ──
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// ── Hamburger / Mobile menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.add('open');
});
mobileClose.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
});
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ── Reveal on scroll ──
const reveals = document.querySelectorAll('section, .project-card, .skill-group, .tl-card, .stat-card, .detail-card');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

reveals.forEach(el => {
  el.classList.add('reveal');
  revealObs.observe(el);
});

// ── Skill bar animation on scroll ──
const skillFills = document.querySelectorAll('.skill-fill');
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const targetWidth = el.style.width;
      el.style.width = '0';
      requestAnimationFrame(() => {
        setTimeout(() => { el.style.width = targetWidth; }, 100);
      });
      skillObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
skillFills.forEach(el => {
  const w = el.style.width;
  el.style.width = '0';
  skillObs.observe(el);
});

// ── Contact form ──
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = 'Message Sent ✓';
      formStatus.textContent = 'Thank you! I will get back to you within 24 hours.';
      contactForm.reset();
      setTimeout(() => {
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
        formStatus.textContent = '';
      }, 4000);
    }, 1500);
  });
}

// ── Typed Role Animation ──
const typedRole = document.getElementById('typedRole');
if (typedRole) {
  const roles = [
    'Software Engineer',
    'Programmer',
    'Full Stack Developer',
    'Mobile App Developer',
    'Problem Solver'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeRole() {
    const current = roles[roleIndex];

    if (!isDeleting) {
      // Typing forward
      typedRole.textContent = current.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === current.length) {
        // Finished typing — pause before deleting
        isDeleting = true;
        setTimeout(typeRole, 2000);
        return;
      }
      setTimeout(typeRole, 90);
    } else {
      // Deleting
      typedRole.textContent = current.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        // Finished deleting — move to next word
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, 400);
        return;
      }
      setTimeout(typeRole, 45);
    }
  }

  // Start after a short delay
  setTimeout(typeRole, 800);
}
