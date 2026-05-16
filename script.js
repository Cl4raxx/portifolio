// Menu Mobile Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  const icon = mobileToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

// Fechar menu ao clicar em um link (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileToggle.querySelector('i').classList.add('fa-bars');
    mobileToggle.querySelector('i').classList.remove('fa-times');
  });
});

// Animação de contagem de números
function animateCount(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  function update() {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start);
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }
  update();
}

// Ativar animações ao rolar a página
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animar contadores
      if (entry.target.id === 'about') {
        animateCount(document.getElementById('projectCount'), 25);
        animateCount(document.getElementById('experienceCount'), 3);
        animateCount(document.getElementById('clientCount'), 15);
      }
      
      // Animar barras de progresso
      document.querySelectorAll('.progress-bar').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
          bar.style.width = width;
        }, 200);
      });
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observar seções para animações
document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Formulário de contato
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Simular envio
  const btn = contactForm.querySelector('button');
  const originalText = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
  btn.disabled = true;
  
  setTimeout(() => {
    alert('✅ Mensagem enviada com sucesso! Entrarei em contato em breve.');
    contactForm.reset();
    btn.innerHTML = originalText;
    btn.disabled = false;
  }, 2000);
});

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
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

// Efeito de navbar ao rolar
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
  }
});

// Inicializar animações ao carregar
document.addEventListener('DOMContentLoaded', () => {
  // Animação inicial do hero
  document.querySelector('.hero').style.opacity = '0';
  document.querySelector('.hero').style.transform = 'translateY(20px)';
  
  setTimeout(() => {
    document.querySelector('.hero').style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    document.querySelector('.hero').style.opacity = '1';
    document.querySelector('.hero').style.transform = 'translateY(0)';
  }, 200);
});