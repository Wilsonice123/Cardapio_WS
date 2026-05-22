# 📸 Guia de Imagens e Otimizações - Restaurante NH

## Pasta de Imagens

Crie uma pasta chamada `img` no mesmo diretório do `index.html`:

```
restaurante NH/
├── index.html
├── styles.css
├── script.js
├── README.md
└── img/  ← CRIAR ESTA PASTA
```

## 🖼️ Imagens Necessárias

### Destaques da Casa (3 imagens)
```
img/prato-destaque-1.jpg    → Filé Mignon Premium (300x200px mínimo)
img/prato-destaque-2.jpg    → Salmão Grelhado (300x200px mínimo)
img/prato-destaque-3.jpg    → Risoto de Frutos do Mar (300x200px mínimo)
```

### Entradas (3 imagens)
```
img/entrada-1.jpg           → Salada Caesar Premium (300x200px mínimo)
img/entrada-2.jpg           → Bruschetta Italiana (300x200px mínimo)
img/entrada-3.jpg           → Camarão ao Alho (300x200px mínimo)
```

### Pratos Principais (4 imagens)
```
img/prato-1.jpg             → Filé Mignon ao Molho (300x200px mínimo)
img/prato-2.jpg             → Salmão Grelhado com Legumes (300x200px mínimo)
img/prato-3.jpg             → Risoto de Frutos do Mar (300x200px mínimo)
img/prato-4.jpg             → Costela Premium (300x200px mínimo)
```

### Bebidas (3 imagens)
```
img/bebida-1.jpg            → Vinho Tinto Premium (300x200px mínimo)
img/bebida-2.jpg            → Suco Natural Fresco (300x200px mínimo)
img/bebida-3.jpg            → Água com Gás (300x200px mínimo)
```

### Geral (1 imagem)
```
img/sobre-restaurante.jpg    → Interior/fachada do restaurante (600x400px mínimo)
```

## 📐 Dimensões Recomendadas

| Seção | Dimensão | Proporção | Formato |
|-------|----------|-----------|---------|
| Menu Items | 300 x 200px | 3:2 | JPG/WebP |
| Highlights | 350 x 200px | 16:9 | JPG/WebP |
| Sobre | 600 x 400px | 3:2 | JPG/WebP |
| Hero (Background) | 1920 x 500px | 16:5 | JPG/WebP |

## 🎨 Recomendações de Estilo Fotográfico

### Para Pratos:
- ✅ Fotografia profissional com boa iluminação
- ✅ Composição clara e apetitosa
- ✅ Fundo neutro ou desfocado
- ✅ Ângulo ligeiramente de cima (45°)
- ✅ Detalhes bem visíveis

### Para Ambiente:
- ✅ Ambiente acolhedor e elegante
- ✅ Mesas bem apresentadas
- ✅ Iluminação ambiente agradável
- ✅ Espaço limpo e organizado

### Para Bebidas:
- ✅ Copos/garrafas bem apresentados
- ✅ Cores vibrantes e atrativas
- ✅ Gelo e condensação visíveis (para bebidas frias)
- ✅ Fundo complementar

## 🚀 Otimizações de Imagem

### 1. Usar WebP (Melhor Compressão)
```html
<picture>
    <source srcset="img/prato-1.webp" type="image/webp">
    <img src="img/prato-1.jpg" alt="Filé Mignon">
</picture>
```

### 2. Tamanhos Responsivos
```html
<img 
    srcset="img/prato-1-small.jpg 400w, 
            img/prato-1-medium.jpg 800w, 
            img/prato-1-large.jpg 1200w"
    sizes="(max-width: 400px) 100vw, 50vw"
    src="img/prato-1.jpg" 
    alt="Filé Mignon"
>
```

### 3. Lazy Loading
```html
<img src="img/prato-1.jpg" loading="lazy" alt="Filé Mignon">
```

## 🔧 Ferramentas para Otimizar Imagens

### Online:
- **TinyPNG/TinyJPG** → https://tinypng.com (ótima compressão)
- **ImageOptim** → https://imageoptim.com (Windows/Mac)
- **Squoosh** → https://squoosh.app (Google)
- **CloudConvert** → https://cloudconvert.com (conversão WebP)

### Desktop:
- **ImageMagick** (linha de comando)
- **GIMP** (editor full-featured)
- **XnConvert** (batch processing)

## 📝 Checklist de Imagens

- [ ] Pasta `img/` criada
- [ ] 3 imagens de destaques da casa
- [ ] 3 imagens de entradas
- [ ] 4 imagens de pratos principais
- [ ] 3 imagens de bebidas
- [ ] 1 imagem do restaurante (seção sobre)
- [ ] Todas as imagens otimizadas (< 200KB cada)
- [ ] Imagens em formato JPG ou WebP
- [ ] Proporções corretas mantidas
- [ ] Alt text descritivo em todas as imagens

## 🎯 Exemplo de Estrutura Final

```
restaurante NH/
│
├── index.html
├── styles.css
├── script.js
├── README.md
├── IMAGENS.md (este arquivo)
│
└── img/
    ├── prato-destaque-1.jpg
    ├── prato-destaque-2.jpg
    ├── prato-destaque-3.jpg
    ├── entrada-1.jpg
    ├── entrada-2.jpg
    ├── entrada-3.jpg
    ├── prato-1.jpg
    ├── prato-2.jpg
    ├── prato-3.jpg
    ├── prato-4.jpg
    ├── bebida-1.jpg
    ├── bebida-2.jpg
    ├── bebida-3.jpg
    └── sobre-restaurante.jpg
```

## 💡 Dicas Profissionais

1. **Use imagens de alta qualidade** - Imagens pixeladas prejudicam a credibilidade
2. **Mantenha consistência visual** - Mesmo estilo, iluminação, composição
3. **Otimize para web** - Imagens muito pesadas atrasam o carregamento
4. **Use alt text descritivo** - Importante para SEO e acessibilidade
5. **Considere contratar fotógrafo** - Profissionalismo impressiona em feiras

## 🌐 Hospedagem de Imagens

Se quiser servir imagens de CDN:

```html
<!-- Exemplo com Cloudinary -->
<img 
    src="https://res.cloudinary.com/seu-cloud/image/upload/c_scale,w_300/prato-1.jpg"
    alt="Filé Mignon"
>
```

## 📊 Performance

### Métricas esperadas:
- Tamanho total de imagens: < 2MB
- Tempo de carregamento completo: < 3 segundos
- Lighthouse Score: > 90

### Teste com:
- Google PageSpeed Insights: https://pagespeed.web.dev
- GTmetrix: https://gtmetrix.com
- WebPageTest: https://webpagetest.org

---

**Lembre-se:** Boas imagens são essenciais para um website profissional! 📸✨