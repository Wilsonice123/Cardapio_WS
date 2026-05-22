/* ============================================
   EXEMPLOS AVANÇADOS - PRÓXIMAS FUNCIONALIDADES
   ============================================ */

// Este arquivo contém exemplos de código para 
// implementar funcionalidades avançadas futuramente

// ============================================
// 1. SISTEMA DE FILTRO DE CARDÁPIO
// ============================================

/*
<html>
<body>
    <div class="filter-buttons">
        <button class="filter-btn active" data-filter="all">Todos</button>
        <button class="filter-btn" data-filter="vegetariano">Vegetariano</button>
        <button class="filter-btn" data-filter="sem-gluten">Sem Glúten</button>
        <button class="filter-btn" data-filter="picante">Picante</button>
    </div>
    
    <div class="menu-items">
        <article class="menu-item" data-category="vegetariano">
            <!-- conteúdo -->
        </article>
    </div>
</body>
</html>

JavaScript:
*/

function setupMenuFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove active de todos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona active ao clicado
            this.classList.add('active');
            
            // Filtra os itens
            menuItems.forEach(item => {
                if (filter === 'all') {
                    item.style.display = 'block';
                } else {
                    const category = item.getAttribute('data-category');
                    item.style.display = category === filter ? 'block' : 'none';
                }
            });
        });
    });
}

// ============================================
// 2. CARRINHO DE COMPRAS / PEDIDOS
// ============================================

/*
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
    }

    addItem(product) {
        this.items.push(product);
        this.saveCart();
        this.updateCartCount();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = this.items.length;
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + item.price, 0);
    }

    clear() {
        this.items = [];
        this.saveCart();
        this.updateCartCount();
    }
}

const cart = new ShoppingCart();
*/

// ============================================
// 3. SISTEMA DE RESERVA DE MESAS
// ============================================

/*
const HORARIOS_DISPONIVEIS = {
    'segunda': [],
    'terca': ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'],
    'quarta': ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'],
    'quinta': ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'],
    'sexta': ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
    'sabado': ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'],
    'domingo': ['12:00', '12:30', '13:00', '13:30', '14:00', '19:00', '19:30', '20:00', '20:30', '21:00']
};

class ReservationSystem {
    constructor() {
        this.reservations = [];
    }

    isAvailable(data, hora, pessoas) {
        // Verificar disponibilidade no banco de dados
        return true;
    }

    makeReservation(nome, email, telefone, data, hora, pessoas) {
        const reservation = {
            id: Date.now(),
            nome,
            email,
            telefone,
            data,
            hora,
            pessoas,
            status: 'confirmada',
            dataCriacao: new Date()
        };

        this.reservations.push(reservation);
        this.sendConfirmationEmail(reservation);
        return reservation;
    }

    sendConfirmationEmail(reservation) {
        // Implementar envio de email (usar backend/API)
        console.log('Email de confirmação enviado para:', reservation.email);
    }

    cancelReservation(reservationId) {
        this.reservations = this.reservations.filter(r => r.id !== reservationId);
    }
}

const reservations = new ReservationSystem();
*/

// ============================================
// 4. SISTEMA DE AVALIAÇÕES E COMENTÁRIOS
// ============================================

/*
class ReviewSystem {
    constructor() {
        this.reviews = JSON.parse(localStorage.getItem('reviews')) || [];
    }

    addReview(dishId, rating, comment, author) {
        const review = {
            id: Date.now(),
            dishId,
            rating, // 1-5
            comment,
            author,
            date: new Date(),
            verified: false // marcado manualmente como verificado
        };

        this.reviews.push(review);
        this.saveReviews();
        return review;
    }

    getDishReviews(dishId) {
        return this.reviews.filter(r => r.dishId === dishId);
    }

    getAverageRating(dishId) {
        const dishReviews = this.getDishReviews(dishId);
        if (dishReviews.length === 0) return 0;
        
        const sum = dishReviews.reduce((total, r) => total + r.rating, 0);
        return (sum / dishReviews.length).toFixed(1);
    }

    saveReviews() {
        localStorage.setItem('reviews', JSON.stringify(this.reviews));
    }

    displayStars(rating) {
        return '⭐'.repeat(Math.floor(rating)) + 
               '⭐'.repeat(Math.ceil((rating % 1) * 2)) / 2;
    }
}

const reviews = new ReviewSystem();
*/

// ============================================
// 5. INTEGRAÇÃO COM GOOGLE MAPS
// ============================================

/*
<div id="map" style="height: 450px;"></div>

<script>
function initMap() {
    const restaurante = {
        lat: -23.5567890,
        lng: -46.6234567
    };

    const map = new google.maps.Map(
        document.getElementById('map'),
        {
            zoom: 15,
            center: restaurante,
            style: [
                {
                    featureType: 'all',
                    elementType: 'labels.text.fill',
                    stylers: [{color: '#d4a574'}]
                }
            ]
        }
    );

    const marker = new google.maps.Marker({
        position: restaurante,
        map: map,
        title: 'Restaurante NH'
    });

    const infoWindow = new google.maps.InfoWindow({
        content: `
            <div>
                <h3>Restaurante NH</h3>
                <p>Avenida Paulista, 1500</p>
                <p>São Paulo - SP</p>
            </div>
        `
    });

    marker.addListener('click', () => {
        infoWindow.open(map, marker);
    });
}

// Carregar Google Maps
// window.addEventListener('load', initMap);
</script>

<!-- Script da API Google (adicionar em index.html) -->
<!-- 
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
-->
*/

// ============================================
// 6. SISTEMA DE NOTIFICAÇÕES COM EMAIL
// ============================================

/*
Exemplo de backend (Node.js/Express + Nodemailer):

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'seu-email@gmail.com',
        pass: 'sua-senha-app'
    }
});

async function enviarEmailReservacao(email, nome, data, hora) {
    const mailOptions = {
        from: 'seu-email@gmail.com',
        to: email,
        subject: 'Confirmação de Reserva - Restaurante NH',
        html: `
            <h1>Reserva Confirmada!</h1>
            <p>Olá ${nome},</p>
            <p>Sua reserva foi confirmada para:</p>
            <p><strong>Data:</strong> ${data}</p>
            <p><strong>Hora:</strong> ${hora}</p>
            <p>Esperamos você!</p>
            <p>Restaurante NH</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email enviado com sucesso');
    } catch (error) {
        console.error('Erro ao enviar email:', error);
    }
}
*/

// ============================================
// 7. SISTEMA DE ANÁLISE (GOOGLE ANALYTICS)
// ============================================

/*
<!-- Adicionar ao <head> do index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-XXXXXXXXXX');
</script>

JavaScript para rastrear eventos:
*/

function trackEvent(category, action, label) {
    gtag('event', action, {
        'event_category': category,
        'event_label': label
    });
}

// Exemplo de uso:
/*
document.querySelectorAll('.btn-order').forEach(btn => {
    btn.addEventListener('click', function() {
        const dishName = this.closest('.menu-item')
            .querySelector('.item-name').textContent;
        trackEvent('Pedido', 'WhatsApp', dishName);
    });
});
*/

// ============================================
// 8. MODO ESCURO
// ============================================

/*
function toggleDarkMode() {
    const html = document.documentElement;
    const isDarkMode = html.getAttribute('data-theme') === 'dark';

    if (isDarkMode) {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

// CSS para modo escuro (adicionar ao styles.css)
/*
:root[data-theme="dark"] {
    --primary-color: #ffffff;
    --text-dark: #f4f4f4;
    --light-bg: #1a1a1a;
    --border-color: #333333;
}
*/

// Carregar preferência salva
/*
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const html = document.documentElement;
    
    if (savedTheme === 'dark') {
        html.setAttribute('data-theme', 'dark');
    }
}

initTheme();
*/

// ============================================
// 9. BUSCA AVANÇADA NO CARDÁPIO
// ============================================

/*
class MenuSearch {
    constructor() {
        this.items = [];
        this.loadItems();
    }

    loadItems() {
        // Extrair itens do DOM
        document.querySelectorAll('.menu-item').forEach(el => {
            this.items.push({
                name: el.querySelector('.item-name').textContent,
                description: el.querySelector('.item-description').textContent,
                price: el.querySelector('.item-price').textContent,
                element: el
            });
        });
    }

    search(query) {
        const searchQuery = query.toLowerCase();
        
        return this.items.filter(item => 
            item.name.toLowerCase().includes(searchQuery) ||
            item.description.toLowerCase().includes(searchQuery)
        );
    }

    displayResults(results) {
        this.items.forEach(item => {
            item.element.style.display = 'none';
        });

        results.forEach(result => {
            result.element.style.display = 'block';
        });
    }
}

// Uso:
/*
const menuSearch = new MenuSearch();

document.getElementById('search-input').addEventListener('input', (e) => {
    const results = menuSearch.search(e.target.value);
    menuSearch.displayResults(results);
});
*/

// ============================================
// 10. INTEGRAÇÃO COM REDES SOCIAIS
// ============================================

/*
class SocialIntegration {
    static shareOnWhatsApp(dishName, price) {
        const text = `Olá! Gostaria de conhecer o ${dishName} (${price}) do Restaurante NH!`;
        const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(text)}`;
        window.open(whatsappUrl, '_blank');
    }

    static shareOnFacebook(url, quote) {
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${encodeURIComponent(quote)}`;
        window.open(facebookUrl, '_blank');
    }

    static shareOnInstagram(text) {
        const instagramUrl = `https://instagram.com`;
        window.open(instagramUrl, '_blank');
        alert('Copie o texto: ' + text);
    }

    static shareOnTwitter(text, url) {
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`;
        window.open(twitterUrl, '_blank');
    }
}

// Uso:
/*
SocialIntegration.shareOnWhatsApp('Filé Mignon', 'R$ 89,90');
*/

// ============================================
// 11. VALIDAÇÃO AVANÇADA DE FORMULÁRIO
// ============================================

/*
class FormValidator {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        this.errors = {};
        this.setupValidation();
    }

    setupValidation() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.validate();
        });
    }

    validate() {
        this.errors = {};

        // Validar cada campo
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            const value = input.value.trim();

            if (!value) {
                this.addError(input, 'Este campo é obrigatório');
                return;
            }

            if (input.type === 'email') {
                if (!this.isValidEmail(value)) {
                    this.addError(input, 'Email inválido');
                }
            }

            if (input.type === 'tel') {
                if (!this.isValidPhone(value)) {
                    this.addError(input, 'Telefone inválido');
                }
            }
        });

        if (Object.keys(this.errors).length === 0) {
            this.submitForm();
        }
    }

    isValidEmail(email) {
        return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
    }

    isValidPhone(phone) {
        return /^\\(\\d{2}\\) \\d{5}-\\d{4}$/.test(phone);
    }

    addError(input, message) {
        input.classList.add('error');
        const errorEl = document.createElement('span');
        errorEl.className = 'error-message';
        errorEl.textContent = message;
        input.parentNode.appendChild(errorEl);
    }

    submitForm() {
        alert('Formulário válido! Enviando...');
        // Enviar para backend
    }
}

const validator = new FormValidator('.contact-form');
*/

// ============================================
// 12. PWA (PROGRESSIVE WEB APP)
// ============================================

/*
Adicionar ao <head> do index.html:

<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#1a1a1a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="apple-touch-icon" href="img/logo-192.png">

Arquivo manifest.json:
{
  "name": "Restaurante NH",
  "short_name": "NH",
  "description": "Cardápio digital elegante",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#1a1a1a",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "img/logo-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "img/logo-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}

Service Worker (adicionar ao script.js):
*/

/*
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(registration => console.log('SW registrado'))
        .catch(error => console.log('Erro ao registrar SW:', error));
}
*/

console.log('Arquivo de exemplos avançados carregado!');
console.log('Descomente o código necessário e adapte conforme suas necessidades.');
