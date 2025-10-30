// Quiz functionality
document.addEventListener('DOMContentLoaded', function() {
    const quizForm = document.getElementById('quizForm');
    const quizResult = document.getElementById('quizResult');
    const recommendationsDiv = document.getElementById('recommendations');

    // Service recommendations database
    const services = {
        limpezaPele: {
            name: 'Limpeza de Pele',
            description: 'Perfeita para remover impurezas e manter sua pele saudável e radiante.',
            icon: 'fas fa-spa'
        },
        hidratacao: {
            name: 'Hidratação Facial',
            description: 'Tratamento intensivo que proporciona nutrição profunda e pele macia.',
            icon: 'fas fa-hand-sparkles'
        },
        peeling: {
            name: 'Peeling',
            description: 'Renovação celular para combater manchas e sinais de envelhecimento.',
            icon: 'fas fa-star'
        },
        drenagem: {
            name: 'Drenagem Linfática',
            description: 'Reduz inchaços e elimina toxinas, promovendo bem-estar geral.',
            icon: 'fas fa-leaf'
        },
        massagem: {
            name: 'Massagem Modeladora',
            description: 'Ideal para redução de medidas e melhora do contorno corporal.',
            icon: 'fas fa-heartbeat'
        },
        depilacao: {
            name: 'Depilação',
            description: 'Remoção de pelos com técnicas suaves para pele lisa e macia.',
            icon: 'fas fa-cut'
        },
        sobrancelhas: {
            name: 'Design de Sobrancelhas',
            description: 'Realce o olhar com sobrancelhas perfeitamente desenhadas.',
            icon: 'fas fa-gem'
        },
        antiidade: {
            name: 'Tratamento Antiidade',
            description: 'Tecnologia avançada para combater os sinais do tempo e rejuvenescer.',
            icon: 'fas fa-moon'
        }
    };

    // Recommendation logic
    function getRecommendations(formData) {
        const recommendations = [];
        const concern = formData.get('concern');
        const skinType = formData.get('skinType');
        const goal = formData.get('goal');
        const frequency = formData.get('frequency');

        // Logic based on main concern
        if (concern === 'facial') {
            if (goal === 'rejuvenescimento') {
                recommendations.push(services.antiidade);
                recommendations.push(services.peeling);
            } else if (goal === 'hidratacao') {
                recommendations.push(services.hidratacao);
                if (skinType === 'seca') {
                    recommendations.push(services.limpezaPele);
                }
            } else if (goal === 'limpeza') {
                recommendations.push(services.limpezaPele);
                if (skinType === 'oleosa') {
                    recommendations.push(services.peeling);
                }
            }
        } else if (concern === 'corporal') {
            if (goal === 'reducao') {
                recommendations.push(services.massagem);
                recommendations.push(services.drenagem);
            } else if (goal === 'relaxamento') {
                recommendations.push(services.drenagem);
            }
        } else if (concern === 'depilacao') {
            recommendations.push(services.depilacao);
        } else if (concern === 'sobrancelhas') {
            recommendations.push(services.sobrancelhas);
        }

        // Additional recommendations based on skin type
        if (skinType === 'seca' && !recommendations.includes(services.hidratacao)) {
            if (concern === 'facial') {
                recommendations.push(services.hidratacao);
            }
        }

        // Add general care recommendation if frequency is low
        if (frequency === 'raro' || frequency === 'mensal') {
            if (!recommendations.includes(services.limpezaPele) && concern === 'facial') {
                recommendations.push(services.limpezaPele);
            }
        }

        // Ensure at least 2 recommendations
        if (recommendations.length === 1) {
            if (concern === 'facial' && !recommendations.includes(services.hidratacao)) {
                recommendations.push(services.hidratacao);
            } else if (concern === 'corporal' && !recommendations.includes(services.drenagem)) {
                recommendations.push(services.drenagem);
            }
        }

        // Default recommendations if none were added
        if (recommendations.length === 0) {
            recommendations.push(services.limpezaPele);
            recommendations.push(services.hidratacao);
        }

        return recommendations;
    }

    // Form submission handler
    quizForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(quizForm);
        const recommendations = getRecommendations(formData);
        
        // Display recommendations
        recommendationsDiv.innerHTML = '';
        recommendations.forEach(service => {
            const serviceCard = document.createElement('div');
            serviceCard.className = 'recommendation-item';
            serviceCard.innerHTML = `
                <h4><i class="${service.icon}"></i> ${service.name}</h4>
                <p>${service.description}</p>
            `;
            recommendationsDiv.appendChild(serviceCard);
        });
        
        // Show result section
        quizResult.style.display = 'block';
        
        // Smooth scroll to results
        quizResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Smooth scrolling for navigation links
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

    // Mobile menu toggle (if needed in future)
    const createMobileMenu = () => {
        const nav = document.querySelector('nav');
        const navUl = nav.querySelector('ul');
        
        // Only create mobile menu on small screens
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.menu-toggle')) {
                const menuToggle = document.createElement('button');
                menuToggle.className = 'menu-toggle';
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                menuToggle.setAttribute('aria-label', 'Toggle menu');
                
                nav.insertBefore(menuToggle, navUl);
                
                menuToggle.addEventListener('click', () => {
                    navUl.classList.toggle('active');
                    const icon = menuToggle.querySelector('i');
                    icon.classList.toggle('fa-bars');
                    icon.classList.toggle('fa-times');
                });
            }
        }
    };

    // Initialize mobile menu
    createMobileMenu();
    
    // Reinitialize on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            createMobileMenu();
        }, 250);
    });

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Gallery hover effect enhancement
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.querySelector('img').style.transform = 'scale(1.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.querySelector('img').style.transform = 'scale(1)';
        });
    });

    // Service cards hover effect
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add active state to navigation based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Console welcome message
console.log('%c🌸 Atitude Estética 🌸', 'font-size: 20px; color: #d4a574; font-weight: bold;');
console.log('%cBem-vindo ao nosso site!', 'font-size: 14px; color: #8b6f47;');
