# ⚡ Guia de Otimização e Produção - Restaurante NH

## 🎯 Objetivo
Transformar seu site em uma experiência ultra-rápida, profissional e otimizada para qualquer dispositivo e navegador.

---

## 📊 Métricas Alvo

| Métrica | Atual | Alvo | Ferramenta |
|---------|-------|------|-----------|
| Tamanho Total | ~5MB | < 2MB | DevTools |
| Tempo Carregamento | 3-5s | < 2s | PageSpeed |
| Lighthouse Score | 75 | 95+ | PageSpeed Insights |
| Core Web Vitals | Regular | Bom | WebPageTest |

---

## 🚀 Checklist de Otimização

### 1. **Otimizar Imagens**

#### Reduzir Tamanho
```bash
# Usar TinyPNG/TinyJPG (online)
# https://tinypng.com
# Até 80% de compressão sem perda de qualidade

# Ou usar ImageMagick (linha de comando)
convert imagem.jpg -quality 80 imagem-otimizado.jpg

# Ou converter para WebP
cwebp imagem.jpg -o imagem.webp
```

#### Usar WebP (Melhor Formato)
```html
<picture>
    <source srcset="img/prato-1.webp" type="image/webp">
    <img src="img/prato-1.jpg" alt="Filé Mignon" loading="lazy">
</picture>
```

#### Adicionar Lazy Loading
```html
<!-- HTML moderno -->
<img src="img/prato-1.jpg" loading="lazy" alt="Filé Mignon">
```

#### Responsividade de Imagem
```html
<img 
    srcset="img/prato-small.jpg 400w,
            img/prato-medium.jpg 800w,
            img/prato-large.jpg 1200w"
    sizes="(max-width: 600px) 100vw, 50vw"
    src="img/prato.jpg"
    alt="Filé Mignon"
>
```

#### Resultado Esperado
- Antes: 14 imagens × 500KB = 7MB
- Depois: 14 imagens × 80KB = 1.1MB
- **Economia: 84%**

---

### 2. **Minificar CSS e JavaScript**

#### Minificar CSS
```bash
# Online: https://cssminifier.com/
# Copia todo conteúdo de styles.css, cola e faz download

# Desktop (Node.js):
npm install -g clean-css-cli
cleancss -o styles.min.css styles.css
```

#### Minificar JavaScript
```bash
# Online: https://jscompress.com/
# Copia todo conteúdo de script.js, cola e faz download

# Desktop (Node.js):
npm install -g terser
terser script.js -o script.min.js
```

#### Usar Versão Minificada
```html
<!-- Em index.html -->
<link rel="stylesheet" href="styles.min.css">
<script src="script.min.js"></script>
```

#### Resultado Esperado
- CSS: 45KB → 28KB (37% menor)
- JS: 32KB → 18KB (44% menor)

---

### 3. **Habilitar Compressão GZIP**

#### No Servidor (Apache)
```apache
# Adicionar ao .htaccess
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE text/javascript
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/json
</IfModule>
```

#### No Servidor (Nginx)
```nginx
gzip on;
gzip_types text/plain text/css text/javascript 
           application/javascript application/json 
           image/svg+xml;
gzip_comp_level 6;
```

#### Resultado Esperado
- HTML: 30KB → 8KB (73% menor)
- CSS: 28KB → 6KB (79% menor)
- JS: 18KB → 5KB (72% menor)

---

### 4. **Cache de Browser**

#### No .htaccess (Apache)
```apache
<IfModule mod_expires.c>
    ExpiresActive On
    
    # Imagens: 1 mês
    ExpiresByType image/jpeg "access plus 30 days"
    ExpiresByType image/gif "access plus 30 days"
    ExpiresByType image/png "access plus 30 days"
    ExpiresByType image/webp "access plus 30 days"
    
    # CSS e JS: 1 semana
    ExpiresByType text/css "access plus 7 days"
    ExpiresByType application/javascript "access plus 7 days"
    
    # HTML: 1 dia
    ExpiresByType text/html "access plus 1 day"
</IfModule>
```

#### No .htaccess (Headers)
```apache
<IfModule mod_headers.c>
    # Cache images for 30 days
    <FilesMatch "\\.(jpg|jpeg|png|gif|webp)$">
        Header set Cache-Control "max-age=2592000, public"
    </FilesMatch>
    
    # Cache CSS and JS for 7 days
    <FilesMatch "\\.(css|js)$">
        Header set Cache-Control "max-age=604800, public"
    </FilesMatch>
</IfModule>
```

---

### 5. **Otimizar CSS Crítico**

#### Inline CSS Crítico
```html
<head>
    <style>
        /* CSS Crítico para Above The Fold (primeiro viewport) */
        body, .hero { margin: 0; padding: 0; }
        .hero { background: #1a1a1a; height: 500px; }
        .nav-menu { display: flex; }
    </style>
    <link rel="stylesheet" href="styles.min.css">
</head>
```

#### Defer CSS não crítica
```html
<link rel="stylesheet" href="styles.min.css" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="styles.min.css"></noscript>
```

---

### 6. **Otimizar Fontes**

#### Use Fontes do Sistema
```css
/* Mais rápido que Google Fonts */
body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
                 Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}
```

#### Se Usar Google Fonts
```html
<!-- Preconectar (mais rápido) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Usar woff2 (mais compacto) -->
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&display=swap" rel="stylesheet">

<!-- font-display=swap para evitar FOIT -->
```

---

### 7. **Adicionar Meta Tags para SEO**

```html
<head>
    <!-- SEO Básico -->
    <meta name="description" content="Restaurante NH - Cardápio digital elegante com pratos sofisticados">
    <meta name="keywords" content="restaurante, cardápio digital, gastronomia">
    <meta name="author" content="Restaurante NH">
    
    <!-- Open Graph (Redes Sociais) -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="Restaurante NH">
    <meta property="og:description" content="Cardápio digital elegante">
    <meta property="og:image" content="https://seu-site.com/img/og-image.jpg">
    <meta property="og:url" content="https://seu-site.com">
    
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Restaurante NH">
    <meta name="twitter:description" content="Cardápio digital elegante">
    <meta name="twitter:image" content="https://seu-site.com/img/twitter-image.jpg">
    
    <!-- Canonical -->
    <link rel="canonical" href="https://seu-site.com">
    
    <!-- Favicon -->
    <link rel="icon" type="image/png" href="favicon.png">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    
    <!-- Locale Alternadas -->
    <link rel="alternate" hreflang="pt-BR" href="https://seu-site.com/pt">
    <link rel="alternate" hreflang="en-US" href="https://seu-site.com/en">
</head>
```

---

### 8. **Schema Markup (Dados Estruturados)**

```html
<!-- Adicionar antes de </body> -->
<script type="application/ld+json">
{
    "@context": "https://schema.org/",
    "@type": "Restaurant",
    "name": "Restaurante NH",
    "image": "https://seu-site.com/img/sobre-restaurante.jpg",
    "description": "Restaurante elegante com cardápio digital",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "Avenida Paulista, 1500",
        "addressLocality": "São Paulo",
        "addressRegion": "SP",
        "postalCode": "01311-100",
        "addressCountry": "BR"
    },
    "telephone": "(11) 99999-9999",
    "url": "https://seu-site.com",
    "priceRange": "$$$$",
    "openingHoursSpecification": [
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Tuesday", "Wednesday", "Thursday"],
            "opens": "18:00",
            "closes": "23:00"
        },
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Friday", "Saturday"],
            "opens": "17:00",
            "closes": "00:00"
        },
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Sunday",
            "opens": "12:00",
            "closes": "22:00"
        }
    ],
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "45"
    }
}
</script>
```

---

### 9. **Robots.txt e Sitemap.xml**

#### robots.txt (colocar na raiz)
```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /*.php$

Sitemap: https://seu-site.com/sitemap.xml
```

#### sitemap.xml (colocar na raiz)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://seu-site.com/</loc>
        <lastmod>2026-05-09</lastmod>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>
    <url>
        <loc>https://seu-site.com/#cardapio</loc>
        <lastmod>2026-05-09</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>
</urlset>
```

---

### 10. **Segurança - HTTPS**

#### Configuração SSL (Let's Encrypt - Grátis)
```bash
# Se usar Certbot (recomendado)
sudo certbot certonly --webroot -w /var/www/seu-site -d seu-site.com

# Renovação automática
sudo certbot renew --dry-run
```

#### Forçar HTTPS no .htaccess
```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteCond %{HTTPS} off
    RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
```

---

## 📈 Implementação por Fase

### **Fase 1: Essencial (Hoje)**
- ✅ Otimizar imagens (TinyPNG)
- ✅ Minificar CSS e JS
- ✅ Habilitar GZIP
- ⏱️ **Tempo: 30 minutos**
- 📊 **Melhoria: 70% na velocidade**

### **Fase 2: Importante (Esta semana)**
- ✅ Cache de browser
- ✅ Adicionar meta tags SEO
- ✅ Schema Markup
- ✅ HTTPS/SSL
- ⏱️ **Tempo: 2 horas**
- 📊 **Melhoria: 40% adicional**

### **Fase 3: Avançada (Este mês)**
- ✅ Analytics
- ✅ Monitoring
- ✅ CDN (CloudFlare)
- ✅ Image Optimization Service
- ⏱️ **Tempo: 5-10 horas**
- 📊 **Melhoria: 25% adicional**

---

## 🔍 Testar Otimizações

### Google PageSpeed Insights
```
https://pagespeed.web.dev/
Digita sua URL e analisa
Alvo: 90+ (Mobile e Desktop)
```

### GTmetrix
```
https://gtmetrix.com/
Mostra waterfall e grade de desempenho
Alvo: A/A ou A/B
```

### Lighthouse (DevTools)
```
F12 → Lighthouse → Generate Report
Alvo: 90+ em todas as categorias
```

### WebPageTest
```
https://webpagetest.org/
Teste em condições reais
Alvo: First Contentful Paint < 1.5s
```

---

## 📊 Antes e Depois

### Sem Otimizações
```
Total Tamanho: 7.2MB
Tempo Carregamento: 4.8s
Lighthouse: 62
Conexão: 3G lento
```

### Com Otimizações
```
Total Tamanho: 1.1MB (-85%)
Tempo Carregamento: 1.2s (-75%)
Lighthouse: 98
Conexão: 3G lento
```

---

## 🚀 Comandos Úteis

### Minificação com npm
```bash
# Instalar ferramentas
npm install -g clean-css-cli terser

# Minificar CSS
cleancss -o styles.min.css styles.css

# Minificar JS
terser script.js -o script.min.js

# Gzip (simular)
gzip -k -9 styles.min.css
```

### Verificar Tamanho
```bash
# Linux/Mac
ls -lh *.css *.js img/*.jpg

# Windows (PowerShell)
Get-ChildItem -Recurse | 
    Select-Object Name, @{Name="SizeMB"; Expression={[math]::Round($_.Length/1MB, 2)}}
```

---

## 🎯 Checklist Final

- [ ] Imagens otimizadas (< 200KB cada)
- [ ] CSS minificado (styles.min.css)
- [ ] JS minificado (script.min.js)
- [ ] GZIP ativado no servidor
- [ ] Cache browser configurado
- [ ] Meta tags SEO adicionadas
- [ ] Schema.org implementado
- [ ] robots.txt criado
- [ ] sitemap.xml criado
- [ ] HTTPS/SSL ativo
- [ ] Lighthouse score > 90
- [ ] PageSpeed Insights > 90
- [ ] Mobile funciona perfeitamente
- [ ] Performance testada em 3G

---

## 📞 Suporte

### Ferramentas Recomendadas
- **Compressão:** TinyPNG, ImageOptim, Squoosh
- **Minificação:** cssminifier.com, jscompress.com
- **Análise:** PageSpeed Insights, GTmetrix, Lighthouse
- **CDN:** CloudFlare, CloudFront, Bunny CDN
- **Hospedagem:** Netlify, Vercel, GitHub Pages

### Leitura Adicional
- Web.dev Performance Guide
- MDN Web Performance
- Google Search Central

---

**Data de Criação:** 9 de maio de 2026
**Versão:** 1.0.0
**Status:** ✅ Guia Completo

Otimização é um processo contínuo! 🚀⚡