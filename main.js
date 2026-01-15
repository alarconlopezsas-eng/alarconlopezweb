// ===================================
// Alarcón López S.A.S. - Main JavaScript
// ===================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todos los componentes
    initNavbar();
    initScrollEffects();
    initServiceModals();
    initContactForm();
    initSmoothScroll();
    initAnimations();
});

// ===================================
// Navbar y Menú de Navegación
// ===================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Cambiar estilo del navbar al hacer scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Toggle del menú móvil
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animar el botón hamburguesa
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
    }

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navbar.contains(event.target);
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });

    // Resaltar enlace activo según la sección visible
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// ===================================
// Efectos de Scroll
// ===================================
function initScrollEffects() {
    // Botón Scroll to Top
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Animación de elementos al hacer scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animar contadores si existen
                if (entry.target.classList.contains('counter')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observar elementos que deben animarse
    const animatedElements = document.querySelectorAll(
        '.service-card, .value-card, .methodology-step, .package-card, .phase-card, .family-service-item'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===================================
// Modales de Servicios
// ===================================
function initServiceModals() {
    const modal = document.getElementById('serviceModal');
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeServiceModal();
        }
    });

    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            closeServiceModal();
        }
    });
}

// Abrir modal de servicio
function openServiceModal(serviceType) {
    const modal = document.getElementById('serviceModal');
    const modalContent = document.getElementById('modalContent');
    
    let content = '';
    
    switch(serviceType) {
        case 'consultoria':
            content = `
                <div class="modal-service-content">
                    <div class="modal-service-icon">
                        <i class="fas fa-gavel"></i>
                    </div>
                    <h2>Consultoría Jurídica General</h2>
                    <p class="modal-lead">Orientación clara y soluciones prácticas mediante un análisis jurídico integral.</p>
                    
                    <div class="modal-section">
                        <h3>¿Qué incluye?</h3>
                        <ul class="modal-list">
                            <li><i class="fas fa-check-circle"></i> <strong>Consulta jurídica estructurada de 45 minutos</strong></li>
                            <li><i class="fas fa-check-circle"></i> Estudio detallado del caso</li>
                            <li><i class="fas fa-check-circle"></i> Identificación de riesgos y alternativas jurídicas</li>
                            <li><i class="fas fa-check-circle"></i> Recomendaciones prácticas y estratégicas</li>
                            <li><i class="fas fa-check-circle"></i> Orientación normativa para toma de decisiones informadas</li>
                        </ul>
                    </div>
                    
                    <div class="modal-cta">
                        <p>¿Necesita orientación jurídica profesional?</p>
                        <a href="#contacto" class="btn btn-primary" onclick="closeServiceModal()">Solicitar Consulta</a>
                    </div>
                </div>
            `;
            break;
            
        case 'comercial':
            content = `
                <div class="modal-service-content">
                    <div class="modal-service-icon">
                        <i class="fas fa-briefcase"></i>
                    </div>
                    <h2>Derecho Comercial y Contractual</h2>
                    <p class="modal-lead">Soporte legal completo para emprendedores y empresas en todas sus operaciones.</p>
                    
                    <div class="modal-section">
                        <h3>Nuestros Servicios</h3>
                        <ul class="modal-list">
                            <li><i class="fas fa-file-contract"></i> <strong>Elaboración de contratos</strong> - Redacción técnica y personalizada</li>
                            <li><i class="fas fa-search"></i> <strong>Revisión y ajuste contractual</strong> - Identificación de riesgos legales</li>
                            <li><i class="fas fa-boxes"></i> <strong>Paquetes contractuales</strong> - Planes de ahorro para múltiples contratos</li>
                            <li><i class="fas fa-building"></i> <strong>Asesoría mensual corporativa</strong> - Acompañamiento jurídico preventivo</li>
                            <li><i class="fas fa-hand-holding-usd"></i> <strong>Renegociación de deudas</strong> - Estrategias para proteger su patrimonio</li>
                        </ul>
                    </div>
                    
                    <div class="modal-section">
                        <h3>Tipos de Contratos</h3>
                        <div class="modal-contract-types">
                            <span class="modal-tag">Prestación de servicios</span>
                            <span class="modal-tag">Compraventa</span>
                            <span class="modal-tag">Confidencialidad (NDA)</span>
                            <span class="modal-tag">Arrendamiento</span>
                            <span class="modal-tag">Mandato</span>
                            <span class="modal-tag">Suministro</span>
                            <span class="modal-tag">Acuerdos entre socios</span>
                            <span class="modal-tag">Licenciamiento</span>
                        </div>
                    </div>
                    
                    <div class="modal-cta">
                        <p>¿Necesita protección jurídica para su negocio?</p>
                        <a href="#contacto" class="btn btn-primary" onclick="closeServiceModal()">Solicitar Asesoría</a>
                    </div>
                </div>
            `;
            break;
            
        case 'familia':
            content = `
                <div class="modal-service-content">
                    <div class="modal-service-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <h2>Derecho de Familia</h2>
                    <p class="modal-lead">Acompañamiento sensible y profesional en asuntos familiares.</p>
                    
                    <div class="modal-section">
                        <h3>Servicios Especializados</h3>
                        <ul class="modal-list">
                            <li><i class="fas fa-comments"></i> <strong>Consulta jurídica especializada</strong> - Orientación en separación, cuota alimentaria, custodia y más</li>
                            <li><i class="fas fa-file-contract"></i> <strong>Acuerdos familiares</strong> - Elaboración técnica de acuerdos de alimentos, custodia y régimen de visitas</li>
                            <li><i class="fas fa-handshake"></i> <strong>Preparación para conciliación</strong> - Estrategia de negociación y redacción de propuestas sólidas</li>
                            <li><i class="fas fa-balance-scale"></i> <strong>Liquidación de sociedad conyugal</strong> - Acompañamiento completo en el proceso</li>
                        </ul>
                    </div>
                    
                    <div class="modal-highlight">
                        <i class="fas fa-heart"></i>
                        <p>Priorizamos el bienestar y la seguridad jurídica de todas las partes involucradas, con un enfoque sensible y profesional.</p>
                    </div>
                    
                    <div class="modal-cta">
                        <p>¿Necesita orientación en asuntos familiares?</p>
                        <a href="#contacto" class="btn btn-primary" onclick="closeServiceModal()">Solicitar Acompañamiento</a>
                    </div>
                </div>
            `;
            break;
    }
    
    modalContent.innerHTML = content;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Cerrar modal de servicio
function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===================================
// Formulario de Contacto
// ===================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Obtener datos del formulario
            const formData = {
                nombre: document.getElementById('nombre').value,
                email: document.getElementById('email').value,
                telefono: document.getElementById('telefono').value,
                servicio: document.getElementById('servicio').value,
                mensaje: document.getElementById('mensaje').value
            };
            
            // Validar datos
            if (validateForm(formData)) {
                // Aquí se enviaría el formulario a un servidor
                // Por ahora, mostrar mensaje de éxito
                showFormMessage('success', '¡Gracias por su consulta! Nos pondremos en contacto con usted pronto.');
                contactForm.reset();
            }
        });
    }
}

// Validar formulario
function validateForm(data) {
    if (!data.nombre.trim()) {
        showFormMessage('error', 'Por favor, ingrese su nombre completo.');
        return false;
    }
    
    if (!validateEmail(data.email)) {
        showFormMessage('error', 'Por favor, ingrese un correo electrónico válido.');
        return false;
    }
    
    if (!data.telefono.trim()) {
        showFormMessage('error', 'Por favor, ingrese su número de teléfono.');
        return false;
    }
    
    if (!data.servicio) {
        showFormMessage('error', 'Por favor, seleccione un servicio.');
        return false;
    }
    
    if (!data.mensaje.trim()) {
        showFormMessage('error', 'Por favor, cuéntenos sobre su caso.');
        return false;
    }
    
    return true;
}

// Validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Mostrar mensaje del formulario
function showFormMessage(type, message) {
    // Eliminar mensaje anterior si existe
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Crear nuevo mensaje
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Estilos del mensaje
    messageDiv.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 15px;
        margin-top: 15px;
        border-radius: 4px;
        font-weight: 500;
        background-color: ${type === 'success' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)'};
        color: ${type === 'success' ? '#4CAF50' : '#F44336'};
        border: 2px solid ${type === 'success' ? '#4CAF50' : '#F44336'};
        animation: slideInDown 0.3s ease;
    `;
    
    // Insertar mensaje
    const contactForm = document.getElementById('contactForm');
    contactForm.appendChild(messageDiv);
    
    // Eliminar mensaje después de 5 segundos
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// ===================================
// Smooth Scroll
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Ignorar enlaces que no son anclas de navegación
            if (href === '#' || href.length <= 1) return;
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// Animaciones
// ===================================
function initAnimations() {
    // Agregar clase visible a elementos cuando entran en viewport
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===================================
// Animación de contador (si se necesita en el futuro)
// ===================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 segundos
    const increment = target / (duration / 16); // 60 FPS
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// ===================================
// Utilidades
// ===================================

// Detectar dispositivo móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Debounce function para optimizar eventos de scroll/resize
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimizar scroll con debounce
window.addEventListener('scroll', debounce(function() {
    // Acciones adicionales de scroll si es necesario
}, 100));

// Optimizar resize con debounce
window.addEventListener('resize', debounce(function() {
    // Acciones adicionales de resize si es necesario
}, 250));

// ===================================
// Hacer funciones globales para onclick en HTML
// ===================================
window.openServiceModal = openServiceModal;
window.closeServiceModal = closeServiceModal;