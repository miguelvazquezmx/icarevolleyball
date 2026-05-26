document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ANIMACIÓN DE ENTRADA (Hero Section)
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if(heroContent) heroContent.classList.add('visible');
    }, 150);

    // 2. NAVEGACIÓN DE CRISTAL (Cambia al hacer scroll)
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. SCROLL SUAVE PARA TODOS LOS ENLACES (Magia de navegación)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 4. ANIMACIONES AL HACER SCROLL (El fantasma tecnológico)
    const observerOptions = {
        threshold: 0.1, // Dispara la animación cuando el 10% del elemento es visible
        rootMargin: "0px 0px -50px 0px"
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                sectionObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar todas las secciones contenedoras
    const animatedSections = document.querySelectorAll('.animate-on-scroll');
    animatedSections.forEach(sec => sectionObserver.observe(sec));

    // Observador para elementos internos con efecto de "cascada" (tarjetas)
    const cardElements = document.querySelectorAll('.clean-card, .coach-card, .program-row');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cardElements.forEach((el, index) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        // Delay escalonado basado en su posición
        el.style.transition = `all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) ${index * 0.15}s`;
        cardObserver.observe(el);
    });

    // 5. CEREBRO DE LOS ACORDEONES (Sección FAQ)
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answerDiv = item.querySelector('.faq-answer');
        
        questionBtn.addEventListener('click', () => {
            // Cerramos todos los demás acordeones para mantener limpieza visual (Estilo Apple)
            faqItems.forEach(otherItem => {
                if(otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Abrimos o cerramos el elemento al que le dimos clic
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                // El scrollHeight calcula la altura exacta del texto interno, permitiendo animar 'height' de forma fluida
                answerDiv.style.maxHeight = answerDiv.scrollHeight + "px";
            } else {
                answerDiv.style.maxHeight = null;
            }
        });
    });

    // 6. FORMULARIO A WHATSAPP
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const parentName = document.getElementById('form-parent-name').value.trim();
            const athleteName = document.getElementById('form-athlete-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            // Construir el mensaje formateado para WhatsApp
            let waText = `¡Hola Coach Alejandra! 🏐\n\n`;
            waText += `Soy *${parentName}*, tutor/padre de familia de *${athleteName}*. Nos gustaría recibir más información para iniciar el proceso.\n\n`;
            waText += `*Datos de Contacto:*\n`;
            if (phone) waText += `📞 Teléfono: ${phone}\n`;
            if (email) waText += `✉️ Correo: ${email}\n`;
            waText += `\n*Experiencia del atleta:*\n${message}`;
            
            // Codificar el texto para URL
            const encodedText = encodeURIComponent(waText);
            
            // Número oficial de WhatsApp
            const waNumber = "529841201030";
            const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;
            
            // Abrir WhatsApp en una nueva pestaña
            window.open(waUrl, '_blank');
        });
    }

});
