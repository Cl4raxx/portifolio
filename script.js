/**
 * Portfólio Profissional - JavaScript
 * Funcionalidades: Dark Mode, Filtro de Projetos, Animações, Formulário, etc.
 */

// ===== CONFIGURAÇÃO INICIAL =====
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar todas as funcionalidades
  initTheme();
  initMobileMenu();
  initScrollEffects();
  initAnimations();
  initSkillTabs();
  initProjectFilters();
  initContactForm();
  initModal();
  initBackToTop();
  initToast();
  initCounters();
});

// ===== DARK/LIGHT MODE =====
const initTheme = () => {
  const toggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const iconMoon = toggle.querySelector('[data-icon="moon"]');
  const iconSun = toggle.querySelector('[data-icon="sun"]');
  
  // Verificar preferência salva ou do sistema
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    html.setAttribute('data-theme', 'dark');
  }
  
  // Toggle click
  toggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Feedback visual
    showToast(`Modo ${newTheme === 'dark' ? 'escuro' : 'claro'} ativado`, 'success');
  });
  
  // Atualizar ícone ao mudar preferência do sistema
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
};

// ===== MENU MOBILE =====
const initMobileMenu = () => {
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  
  toggle.addEventListener('click', () => {
    const isActive = toggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isActive);
  });
  
  // Fechar menu ao clicar em link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
  
  // Fechar ao clicar fora
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar') && navLinks.classList.contains('active')) {
      toggle.classList.remove('active');
      navLinks.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
};

// ===== EFEITOS DE SCROLL =====
const initScrollEffects = () => {
  const progressBar = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  
  // Barra de progresso
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (scrollTop / scrollHeight) * 100;
    
    progressBar.style.width = `${scrolled}%`;
    
    // Back to top visibility
    if (scrollTop > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  
  // Back to top click
  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  
  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
};

// ===== ANIMAÇÕES AO SCROLL =====
const initAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observar elementos com data-animate
  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });
  
  // Animar barras de habilidade quando visíveis
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.level-bar').forEach(bar => {
          const level = bar.style.getPropertyValue('--level');
          bar.style.width = level;
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  document.querySelectorAll('.skills-grid').forEach(grid => {
    skillObserver.observe(grid);
  });
};

// ===== CONTADORES ANIMADOS =====
const initCounters = () => {
  const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const update = () => {
      start += increment;
      if (start < target) {
        element.textContent = Math.floor(start);
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    };
    update();
  };
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-count]').forEach(el => {
          const target = parseInt(el.dataset.count);
          animateCounter(el, target);
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  counterObserver.observe(document.querySelector('.about-stats'));
};

// ===== TABS DE HABILIDADES =====
const initSkillTabs = () => {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      
      // Atualizar botões
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      
      // Atualizar painéis
      tabPanels.forEach(panel => {
        panel.hidden = true;
        panel.classList.remove('active');
      });
      const activePanel = document.getElementById(tabId);
      activePanel.hidden = false;
      activePanel.classList.add('active');
    });
  });
};

// ===== FILTRO DE PROJETOS =====
const initProjectFilters = () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const emptyState = document.getElementById('projectsEmpty');
  const clearBtn = document.getElementById('clearFilter');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      
      // Atualizar botões
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filtrar projetos
      let visibleCount = 0;
      
      projectCards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('filtered');
          card.classList.add('show');
          visibleCount++;
        } else {
          card.classList.add('filtered');
          card.classList.remove('show');
        }
      });
      
      // Mostrar estado vazio se necessário
      if (visibleCount === 0) {
        emptyState.hidden = false;
      } else {
        emptyState.hidden = true;
      }
    });
  });
  
  // Limpar filtros
  clearBtn?.addEventListener('click', () => {
    filterBtns[0].click();
  });
};

// ===== FORMULÁRIO DE CONTATO =====
const initContactForm = () => {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const charCount = document.getElementById('charCount');
  const messageField = document.getElementById('message');
  
  // Contador de caracteres
  if (messageField && charCount) {
    messageField.addEventListener('input', () => {
      const count = messageField.value.length;
      charCount.textContent = count;
      
      if (count > 450) {
        charCount.style.color = '#f59e0b';
      } else if (count > 480) {
        charCount.style.color = '#ef4444';
      } else {
        charCount.style.color = '';
      }
    });
  }
  
  // Validação em tempo real
  const validateField = (field, errorId) => {
    const errorEl = document.getElementById(errorId);
    const value = field.value.trim();
    
    if (field.required && !value) {
      field.classList.add('error');
      if (errorEl) errorEl.textContent = 'Este campo é obrigatório';
      return false;
    }
    
    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      field.classList.add('error');
      if (errorEl) errorEl.textContent = 'Digite um email válido';
      return false;
    }
    
    if (field.minLength && value.length < field.minLength) {
      field.classList.add('error');
      if (errorEl) errorEl.textContent = `Mínimo de ${field.minLength} caracteres`;
      return false;
    }
    
    field.classList.remove('error');
    if (errorEl) errorEl.textContent = '';
    return true;
  };
  
  // Validar ao perder foco
  ['name', 'email', 'message'].forEach(id => {
    const field = document.getElementById(id);
    field?.addEventListener('blur', () => validateField(field, `${id}Error`));
    field?.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        validateField(field, `${id}Error`);
      }
    });
  });
  
  // Submit do formulário
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validar todos os campos
    const fields = [
      { el: document.getElementById('name'), error: 'nameError' },
      { el: document.getElementById('email'), error: 'emailError' },
      { el: document.getElementById('message'), error: 'messageError' }
    ];
    
    const isValid = fields.every(f => validateField(f.el, f.error));
    
    if (!isValid) {
      showToast('Por favor, corrija os erros no formulário', 'error');
      return;
    }
    
    // Verificar honeypot (anti-spam)
    if (form.querySelector('[name="website"]').value) {
      return; // Spam detectado, silenciosamente ignorar
    }
    
    // Estado de loading
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
      // Simular envio (substituir por API real)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Sucesso
      showToast('✅ Mensagem enviada com sucesso! Entrarei em contato em breve.', 'success');
      form.reset();
      
      // Reset contador de caracteres
      if (charCount) charCount.textContent = '0';
      
    } catch (error) {
      showToast('❌ Ocorreu um erro ao enviar. Tente novamente.', 'error');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });
};

// ===== MODAL DE PROJETOS =====
const initModal = () => {
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBody = document.getElementById('modalBody');
  
  // Dados dos projetos para o modal
  const projectData = {
    project1: {
      title: 'Plataforma de E-learning',
      image: '🎓',
      description: 'Aplicação completa para cursos online desenvolvida com React e TypeScript.',
      features: [
        '📹 Streaming de vídeo com controle de progresso',
        '📝 Quizzes interativos com feedback imediato',
        '📊 Dashboard analítico para instrutores',
        '🔐 Autenticação segura com JWT',
        '📱 Design responsivo para todos os dispositivos'
      ],
      tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.io'],
      links: {
        demo: '#',
        code: '#'
      }
    },
    // Adicionar mais projetos conforme necessário
  };
  
  // Abrir modal
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.dataset.modal;
      const data = projectData[projectId];
      
      if (data) {
        modalBody.innerHTML = `
          <div class="modal-header">
            <h3 id="modalTitle">${data.title}</h3>
          </div>
          <div class="modal-body">
            <div class="project-preview">${data.image}</div>
            <p>${data.description}</p>
            <h4>Funcionalidades:</h4>
            <ul>
              ${data.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <h4>Tecnologias:</h4>
            <div class="project-tech">
              ${data.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            <div class="modal-actions">
              ${data.links.demo ? `<a href="${data.links.demo}" class="btn btn-primary" target="_blank">
                <i class="fas fa-external-link-alt"></i> Ver Demo
              </a>` : ''}
              ${data.links.code ? `<a href="${data.links.code}" class="btn btn-outline" target="_blank">
                <i class="fab fa-github"></i> Ver Código
              </a>` : ''}
            </div>
          </div>
        `;
      }
      
      modal.showModal();
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Fechar modal
  const closeModal = () => {
    modal.close();
    document.body.style.overflow = '';
  };
  
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  
  // Fechar com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.open) {
      closeModal();
    }
  });
};

// ===== BOTÃO VOLTAR AO TOPO =====
const initBackToTop = () => {
  const btn = document.getElementById('backToTop');
  
  btn?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

// ===== SISTEMA DE TOAST NOTIFICATIONS =====
const toastQueue = [];
let toastTimeout = null;

const showToast = (message, type = 'success', duration = 3000) => {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const icons = {
    success: 'fas fa-check-circle',
    error: 'fas fa-exclamation-circle',
    warning: 'fas fa-exclamation-triangle',
    info: 'fas fa-info-circle'
  };
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="${icons[type] || icons.info}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Remover após animação
  setTimeout(() => {
    toast.remove();
  }, duration + 300);
};

// ===== UTILITÁRIOS =====
// Debounce para performance em scroll/resize
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Detectar se elemento está no viewport
const isInViewport = (element) => {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.bottom >= 0
  );
};

// ===== PERFORMANCE: Lazy Loading para Imagens =====
// (Implementar quando adicionar imagens reais)
const initLazyLoad = () => {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
      imageObserver.observe(img);
    });
  }
};

// ===== ANALYTICS (Opcional) =====
// Adicionar Google Analytics ou outro serviço aqui
const trackPageView = () => {
  // if (typeof gtag !== 'undefined') {
  //   gtag('event', 'page_view', {
  //     page_title: document.title,
  //     page_location: window.location.href
  //   });
  // }
};

// ===== EXPORTS PARA DEBUG/EXTENSÕES =====
if (window.location.hostname === 'localhost') {
  window.Portfolio = {
    showToast,
    debounce,
    isInViewport
  };
}