# 🚀 Guia de Início Rápido - Restaurante NH

## ⚡ 5 Passos para Começar

### 1️⃣ Visualize o Site (1 minuto)

```bash
# Abra o arquivo no navegador
# Windows: clique duas vezes em index.html
# Mac/Linux: abra com seu navegador preferido
```

✅ O site já funciona completamente! Não precisa de servidor para testar inicialmente.

### 2️⃣ Atualize as Informações (5 minutos)

Abra `index.html` e procure por:

```html
<!-- Seu número de WhatsApp -->
<a href="https://wa.me/5511999999999?text=...">

<!-- Seu telefone -->
(11) 99999-9999

<!-- Seu email -->
contato@restaurantenh.com

<!-- Seu endereço -->
Avenida Paulista, 1500 - Bela Vista, São Paulo
```

**Substitua por suas informações reais.**

### 3️⃣ Adicione as Imagens (10 minutos)

```bash
# 1. Crie a pasta img
mkdir img

# 2. Coloque as 14 imagens necessárias
#    (veja IMAGENS.md para lista completa)

# 3. Estrutura final:
restaurante NH/
├── img/
│   ├── prato-destaque-1.jpg
│   ├── prato-destaque-2.jpg
│   └── ... (mais 12 imagens)
├── index.html
├── styles.css
└── script.js
```

Veja **IMAGENS.md** para detalhes.

### 4️⃣ Teste a Responsividade (2 minutos)

No navegador:
- Abra Developer Tools: `F12` ou `Ctrl+Shift+I`
- Clique em "Toggle device toolbar" (ícone de celular)
- Teste em diferentes resoluções
- ✅ Deve funcionar perfeitamente em mobile!

### 5️⃣ Hospitalize o Site (30 minutos)

Escolha uma opção:

#### **Opção A: GitHub Pages (Grátis e Fácil)** ⭐

```bash
# 1. Crie uma conta em https://github.com

# 2. Crie um repositório chamado:
seu-usuario.github.io

# 3. Faça upload dos arquivos

# 4. Acesse: https://seu-usuario.github.io
```

#### **Opção B: Netlify (Grátis e Poderoso)**

```bash
# 1. Acesse https://netlify.com

# 2. Faça login com GitHub

# 3. Conecte seu repositório

# 4. Deploy automático a cada push!
```

#### **Opção C: Servidor Web Tradicional**

```bash
# Após hospedar em servidor, coloque em:
/public_html/index.html
/public_html/styles.css
/public_html/script.js
/public_html/img/
```

---

## 📋 Checklist de Implementação

### Antes de Apresentar em Feira

- [ ] **Informações Atualizadas**
  - [ ] Telefone/WhatsApp correto
  - [ ] Email funcional
  - [ ] Endereço atualizado
  - [ ] Horários corretos

- [ ] **Imagens Adicionadas**
  - [ ] 14 imagens no formato JPG/PNG
  - [ ] Otimizadas para web (< 200KB cada)
  - [ ] Nomes correspondentes ao HTML
  - [ ] Proporções corretas

- [ ] **Funcionalidades Testadas**
  - [ ] Navegação menu (clique em cada link)
  - [ ] Links WhatsApp (testam abrindo)
  - [ ] Formulário de contato (tente enviar)
  - [ ] Responsividade em mobile
  - [ ] Scroll suave funciona

- [ ] **Design Verificado**
  - [ ] Cores harmoniosas
  - [ ] Fonte legível em todos os tamanhos
  - [ ] Spacing/espaçamento consistente
  - [ ] Sem erros visuais ou de layout

---

## 🎓 Para Apresentar em Feira Tecnológica

### Roteiro de Demonstração (3 minutos)

1. **Abra em Desktop** (15 seg)
   - "Vejam o design elegante e moderno..."

2. **Mostre o Mobile** (30 seg)
   - Redimensione a janela
   - "Totalmente responsivo, funciona em qualquer dispositivo..."

3. **Destaque o Cardápio** (30 seg)
   - Scroll para seção de cardápio
   - "Cardápio digital organizado, com imagens e preços..."

4. **Demonstre o WhatsApp** (15 seg)
   - Clique em um botão "Pedir via WhatsApp"
   - "Integração com WhatsApp para pedidos..."

5. **Mostre o Formulário** (15 seg)
   - Scroll para contato
   - "Formulário funcional para mensagens..."

6. **Fale sobre o Código** (30 seg)
   - "HTML semântico e limpo"
   - "CSS moderno com variáveis e responsividade"
   - "JavaScript puro, sem dependências"

### Pontos Fortes a Destacar

✅ **HTML Semântico**
```html
<header>, <nav>, <main>, <section>, <article>, <footer>
```

✅ **Design Responsivo**
- Mobile first approach
- Media queries (768px, 480px)
- Flexbox e CSS Grid

✅ **JavaScript Puro**
- Sem frameworks/bibliotecas
- Validação de formulários
- Scroll suave
- Interatividade dinâmica

✅ **Acessibilidade**
- Alt text nas imagens
- Semântica HTML correta
- Cores com bom contraste

✅ **Performance**
- Carregamento rápido
- Imagens otimizadas
- CSS e JS minificado

---

## 🔧 Personalizações Fáceis

### Mudar cores

Edite `styles.css`, linha 9-16:

```css
:root {
    --primary-color: #1a1a1a;      /* Preto */
    --secondary-color: #d4a574;    /* Dourado */
    --accent-color: #8b6f47;       /* Dourado escuro */
    --light-bg: #f9f7f4;           /* Fundo claro */
}
```

Exemplo: Restaurante de comida mexicana
```css
--primary-color: #8B0000;          /* Vermelho escuro */
--secondary-color: #FFD700;        /* Ouro */
--accent-color: #CD853F;           /* Peru */
```

### Mudar fontes

Edite `styles.css`, linha 22:

```css
body {
    font-family: 'Georgia', serif;  /* Mais tradicional */
    /* ou */
    font-family: 'Trebuchet MS', sans-serif;  /* Mais moderno */
}
```

### Adicionar/Remover Seções

Copie e cole uma seção inteira:

```html
<!-- Copiar este bloco -->
<section id="nova-secao" class="nova-classe">
    <div class="container">
        <h2 class="section-title">Título</h2>
        <!-- Conteúdo -->
    </div>
</section>
```

Adicione ao menu:
```html
<li><a href="#nova-secao" class="nav-link">Nova Seção</a></li>
```

---

## 📊 Estrutura de Arquivos Final

```
restaurante NH/
│
├── 📄 index.html              (Estrutura HTML principal)
├── 🎨 styles.css              (Estilos e design)
├── ⚙️  script.js               (Interatividade)
├── 📄 README.md               (Documentação completa)
├── 📸 IMAGENS.md              (Guia de imagens)
├── 💻 exemplos-avancados.js   (Código para futura expansão)
├── 📝 QUICKSTART.md           (Este arquivo)
│
└── 📁 img/                    (Pasta de imagens)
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

---

## ❓ Perguntas Frequentes

### P: O site precisa de servidor?
**R:** Não para usar localmente. Para colocar online, sim. GitHub Pages ou Netlify são grátis.

### P: Como mudar o número do WhatsApp?
**R:** Procure por `wa.me/5511999999999` e substitua por seu número.

### P: As imagens podem ser em PNG?
**R:** Sim! JPG, PNG e WebP funcionam. Otimize com TinyPNG.com

### P: Como adicionar mais itens ao cardápio?
**R:** Copie um bloco `<article class="menu-item">` e adapte.

### P: Posso colocar vídeos?
**R:** Sim! Use `<video>` tag ou embed do YouTube.

### P: Como ativar o formulário?
**R:** Precisa de backend (Node.js, PHP, etc). Veja exemplos-avancados.js

### P: Funciona em iOS/Android?
**R:** Sim! É um site responsivo, funciona em qualquer navegador mobile.

---

## 🚀 Próximos Passos Recomendados

1. **Curto prazo** (Esta semana)
   - [ ] Adicionar imagens
   - [ ] Atualizar informações
   - [ ] Testar em mobile
   - [ ] Colocar online

2. **Médio prazo** (Este mês)
   - [ ] Registrar domínio próprio
   - [ ] Instalar SSL (HTTPS)
   - [ ] Otimizar SEO
   - [ ] Google Analytics

3. **Longo prazo** (Próximos meses)
   - [ ] Sistema de reservas
   - [ ] Integração com delivery
   - [ ] App mobile
   - [ ] Pagamento online

---

## 📞 Suporte e Ajuda

### Documentos Importantes
- **README.md** - Documentação técnica completa
- **IMAGENS.md** - Guia de imagens e otimização
- **exemplos-avancados.js** - Código para expansões futuras

### Verificar Erros
- Abra Developer Tools: `F12`
- Vá para aba "Console"
- Procure por mensagens vermelhas de erro

### Validar HTML
- https://validator.w3.org/

### Testar Performance
- https://pagespeed.web.dev/
- https://gtmetrix.com/

---

## 🎉 Pronto para Começar!

```
┌─────────────────────────────────────┐
│  1️⃣  Abra index.html no navegador   │
│  2️⃣  Atualize informações             │
│  3️⃣  Adicione imagens (img/)          │
│  4️⃣  Teste em mobile                  │
│  5️⃣  Coloque online (GitHub Pages)   │
│                                       │
│        Pronto para apresentar! 🎓    │
└─────────────────────────────────────┘
```

---

**Data de Criação:** 9 de maio de 2026
**Versão:** 1.0.0
**Status:** ✅ Pronto para Produção

Desenvolvido com elegância e tecnologia! ✨🍽️