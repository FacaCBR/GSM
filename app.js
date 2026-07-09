
document.addEventListener('DOMContentLoaded', () => {

    lucide.createIcons();

    const preloader = document.getElementById('preloader');
    const appContent = document.getElementById('app-content');
    const progressBar = document.getElementById('preloader-progress-bar');
    const preloaderTitle = document.getElementById('preloader-title');
    const preloaderSubtitle = document.getElementById('preloader-subtitle');
    const preloaderLogo = document.getElementById('preloader-logo-wrapper');


    const hasVisited = sessionStorage.getItem('gsm_preloader_played');

    if (hasVisited) {
        preloader.classList.add('hidden');
        appContent.classList.remove('opacity-0', 'scale-[0.98]');
        initCoreVisuals();
    } else {
        runCinematicPreloader();
    }

    function runCinematicPreloader() {

        setTimeout(() => {
            preloaderLogo.style.transform = 'scale(1.1) rotate(5deg)';
            preloaderLogo.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
        }, 300);


        const steps = ['G', 'GS', 'GSM'];
        let stepIdx = 0;

        const typewriterInterval = setInterval(() => {
            if (stepIdx < steps.length) {
                preloaderTitle.textContent = steps[stepIdx];
                stepIdx++;
            } else {
                clearInterval(typewriterInterval);
                preloaderSubtitle.classList.remove('opacity-0');
            }
        }, 400);


        let progress = 0;
        const progressInterval = setInterval(() => {
            if (progress < 100) {
                progress += 2;
                progressBar.style.width = `${progress}%`;
            } else {
                clearInterval(progressInterval);

                setTimeout(() => {
                    preloader.classList.add('opacity-0');
                    setTimeout(() => {
                        preloader.classList.add('hidden');
                        appContent.classList.remove('opacity-0', 'scale-[0.98]');
                        sessionStorage.setItem('gsm_preloader_played', 'true');
                        initCoreVisuals();
                    }, 1000);
                }, 400);
            }
        }, 40);
    }

    function initCoreVisuals() {
        setupInteractiveCanvasParticles();
        setupCustomCursor();
        setupScrollHeader();
        setupScrollReveal();
        setupShineCards();
        setupStatisticsCounter();
        setupAccordionLogic();
        setupMobileMenu();
        setupContactSubmit();
        setupWhatsAppFloatingEffects();
    }


    function setupInteractiveCanvasParticles() {
        const canvas = document.getElementById('particles-canvas');
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 120 };

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.size = Math.random() * 2 + 1;
            }

            draw() {
                ctx.fillStyle = 'rgba(61, 220, 132, 0.4)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;


                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;


                if (mouse.x != null && mouse.y != null) {
                    let dx = this.x - mouse.x;
                    let dy = this.y - mouse.y;
                    let distance = Math.hypot(dx, dy);
                    if (distance < mouse.radius) {
                        let force = (mouse.radius - distance) / mouse.radius;
                        let angle = Math.atan2(dy, dx);
                        this.x += Math.cos(angle) * force * 2;
                        this.y += Math.sin(angle) * force * 2;
                    }
                }
            }
        }


        const particleCount = window.innerWidth < 768 ? 25 : 75;
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            drawConnections();
            requestAnimationFrame(animate);
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                    if (dist < 120) {
                        ctx.strokeStyle = `rgba(61, 220, 132, ${0.15 - (dist / 120) * 0.15})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }
        animate();
    }


    function setupCustomCursor() {
        const cursorDot = document.getElementById('custom-cursor-dot');
        const cursorRing = document.getElementById('custom-cursor-ring');
        
        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        });


        function updateRing() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(updateRing);
        }
        updateRing();


        document.querySelectorAll('.hover-target, a, button, select, input, textarea').forEach(elem => {
            elem.addEventListener('mouseenter', () => {
                cursorRing.style.width = '48px';
                cursorRing.style.height = '48px';
                cursorRing.style.borderColor = '#3DDC84';
                cursorRing.style.backgroundColor = 'rgba(61, 220, 132, 0.1)';
                cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(0)`;
            });
            elem.addEventListener('mouseleave', () => {
                cursorRing.style.width = '32px';
                cursorRing.style.height = '32px';
                cursorRing.style.borderColor = 'rgba(61, 220, 132, 0.5)';
                cursorRing.style.backgroundColor = 'transparent';
                cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1)`;
            });
        });
    }


    function setupScrollHeader() {
        const header = document.getElementById('main-nav');
        const scrollTopBtn = document.getElementById('scroll-top-btn');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('glassmorphism');
                header.classList.remove('border-transparent');
                header.classList.add('border-white/5');
            } else {
                header.classList.remove('glassmorphism');
                header.classList.add('border-transparent');
                header.classList.remove('border-white/5');
            }

            if (window.scrollY > 400) {
                scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
            } else {
                scrollTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    function setupScrollReveal() {
        const revealElements = document.querySelectorAll('.scroll-reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(elem => observer.observe(elem));
    }


    function setupShineCards() {
        const cards = document.querySelectorAll('.shine-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }


    function setupStatisticsCounter() {
        const counters = document.querySelectorAll('.stat-counter');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const targetVal = parseInt(counter.getAttribute('data-target'));
                    let currentVal = 0;
                    const steps = 40;
                    const increment = targetVal / steps;
                    
                    const updateCounter = setInterval(() => {
                        currentVal += increment;
                        if (currentVal >= targetVal) {
                            counter.textContent = `${targetVal}+`;
                            clearInterval(updateCounter);
                        } else {
                            counter.textContent = `${Math.floor(currentVal)}+`;
                        }
                    }, 25);
                }
            });
        }, { threshold: 0.8 });

        counters.forEach(cnt => observer.observe(cnt));
    }


    function setupAccordionLogic() {
        const triggers = document.querySelectorAll('.accordion-trigger');
        triggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const item = trigger.parentElement;
                const content = item.querySelector('.accordion-content');
                const icon = trigger.querySelector('[data-lucide]');


                document.querySelectorAll('.accordion-item').forEach(it => {
                    if (it !== item) {
                        it.querySelector('.accordion-content').style.maxHeight = null;
                        const otherIcon = it.querySelector('[data-lucide]');
                        if (otherIcon) {
                            otherIcon.style.transform = 'rotate(0deg)';
                        }
                    }
                });

                if (content.style.maxHeight) {
                    content.style.maxHeight = null;
                    icon.style.transform = 'rotate(0deg)';
                } else {
                    content.style.maxHeight = `${content.scrollHeight}px`;
                    icon.style.transform = 'rotate(45deg)';
                }
            });
        });
    }


    function setupMobileMenu() {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const links = document.querySelectorAll('.mobile-nav-link');

        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        links.forEach(l => {
            l.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }


    function setupContactSubmit() {
        const contactForm = document.getElementById('gsm-contact-form');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const phone = document.getElementById('form-phone').value;
            const message = document.getElementById('form-message').value;

            const structuredMessage = `Hola Grupo GSM, quisiera realizar una consulta sobre sus productos o servicios.%0A%0A*Detalles de mi Consulta:*%0A- *Nombre:* ${name}%0A- *Email:* ${email}%0A- *Teléfono:* ${phone}%0A- *Mensaje:* ${message}`;
            const targetUrl = `https://wa.me/5493764151214?text=${structuredMessage}`;
            window.open(targetUrl, '_blank');
        });
    }


    function setupWhatsAppFloatingEffects() {
        const fab = document.getElementById('whatsapp-fab');
        const tooltip = document.getElementById('whatsapp-tooltip');

        fab.addEventListener('mouseenter', () => {
            tooltip.classList.remove('opacity-0', 'translate-x-4', 'pointer-events-none');
        });

        fab.addEventListener('mouseleave', () => {
            tooltip.classList.add('opacity-0', 'translate-x-4', 'pointer-events-none');
        });
    }
});
