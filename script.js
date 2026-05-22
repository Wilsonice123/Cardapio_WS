// SCRIPT.JS - Interatividade do Site (refatorado)

document.addEventListener('DOMContentLoaded', () => {
    // Elementos do menu
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle do menu móvel (acessível)
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isActive));
            // atualizar label simples
            menuToggle.setAttribute('aria-label', isActive ? 'Fechar menu' : 'Abrir menu');
        });

        // Fechar menu ao clicar fora (opcional)
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target) && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            }
        });
    }

    // Fechar menu ao clicar num link (útil em mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Lazy load simples para imagens que usam data-src
    const lazyImages = document.querySelectorAll('img[data-src]');
    if ('IntersectionObserver' in window && lazyImages.length) {
        const imgObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    obs.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => imgObserver.observe(img));
    }

});

// SCROLL SUAVE E NAVEGAÇÃO ATIVA
window.addEventListener('scroll', function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 200)) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });

    // Efeito parallax leve no hero
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPosition = `center ${pageYOffset * 0.3}px`;
    }
});

// FORMULÁRIO DE CONTATO (validação simples e segura)
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = (document.getElementById('name') || {}).value || '';
        const message = (document.getElementById('message') || {}).value || '';

        if (!name.trim() || !message.trim()) {
            alert('Por favor, preencha o nome e a mensagem.');
            return;
        }

        alert('Obrigado pela sua mensagem! Entraremos em contato em breve.');
        this.reset();
    });
});

// EFEITOS DE HOVER NOS CARDS (apenas se existirem)
const menuItems = document.querySelectorAll('.menu-item');
const highlightCards = document.querySelectorAll('.highlight-card');
if (menuItems.length || highlightCards.length) {
    [...menuItems, ...highlightCards].forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
}

// BOTÃO SCROLL TO TOP
(function () {
    const btn = document.createElement('button');
    btn.className = 'scroll-to-top';
    btn.textContent = '↑';
    btn.style.cssText = `position: fixed; bottom: 20px; right: 20px; background-color: var(--secondary-color); color: white; border: none; border-radius:50%; width:48px; height:48px; font-size:22px; cursor:pointer; display:none; z-index:999;`;
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
        if (pageYOffset > 300) btn.style.display = 'block'; else btn.style.display = 'none';
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ANIMAÇÕES E ESTILOS DINÂMICOS (pequeno helper)
const style = document.createElement('style');
style.innerHTML = `
@keyframes slideIn { from { transform: translateX(20px); opacity:0 } to { transform: translateX(0); opacity:1 } }
.scroll-to-top:hover{ transform: scale(1.05) }
.nav-link.active{ color: var(--secondary-color); border-bottom-color: var(--secondary-color) }
`;
document.head.appendChild(style);

console.log('script.js refatorado e carregado');