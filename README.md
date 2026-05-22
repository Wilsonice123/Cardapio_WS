# 🍽️ Website Restaurante NH - Documentação Completa

## Visão Geral

Website profissional e moderno para o Restaurante NH, com cardápio digital elegante e responsivo, desenvolvido com HTML semântico, CSS elegante e JavaScript interativo. Totalmente pronto para impressionar em feiras tecnológicas e apresentações profissionais.

## 📁 Estrutura do Projeto

```
restaurante NH/
│
├── index.html          # Estrutura principal do website
├── styles.css          # Estilos e design responsivo
├── script.js           # Interatividade e funcionalidades
├── README.md           # Este arquivo
│
└── img/                # Pasta para imagens (criar)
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

## ✨ Características Principais

### 1. **Design Profissional e Elegante**
- Paleta de cores sofisticada: preto, dourado e tons naturais
- Tipografia limpa e moderna (Segoe UI)
- Espaçamento e proporções bem pensadas
- Sombras sutis para profundidade

### 2. **Responsividade Total**
- Funciona perfeitamente em desktop, tablet e mobile
- Media queries para breakpoints em 768px e 480px
- Navegação adaptável para dispositivos pequenos
- Imagens fluidas e escaláveis

### 3. **Navegação Intuitiva**
- Menu sticky (fixo no topo)
- Scroll suave automático
- Navegação ativa (highlight da seção atual)
- Links internos bem organizados

### 4. **Seções Principais**

#### 🏠 Página Inicial (Hero)
- Banner atrativo com imagem de fundo
- Slogan inspirador
- CTA (Call To Action) para explorar cardápio

#### 🌟 Destaques da Casa
- Três pratos principais em destaque
- Cards com efeito hover
- Imagem, descrição e preço

#### 📋 Cardápio Digital
- Dividido em 3 categorias:
  - **Entradas** (3 itens)
  - **Pratos Principais** (4 itens)
  - **Bebidas** (3 itens)
- Cada item contém:
  - Imagem do prato
  - Nome elegante
  - Descrição detalhada
  - Preço
  - Botão de pedido via WhatsApp

#### 📖 Sobre-nós
- História breve do restaurante
- Filosofia da casa
- Imagem do espaço
- Layout com texto e imagem lado a lado

#### 📞 Contato
- Informações completas: telefone, email, horário
- Links para redes sociais (Instagram, Facebook, WhatsApp)
- Formulário de contato funcional
- Validação de campos

#### 📍 Localização
- Mapa do Google integrado
- Endereço completo
- Informações de acesso e estacionamento
- Layout responsivo

#### 🔗 Footer
- Links de navegação rápida
- Informações de contato
- Copyright e créditos

## 🛠️ Configuração Inicial

### 1. **Criar pasta de imagens**
```bash
# Criar pasta para imagens
mkdir img
```

### 2. **Adicionar imagens**
- Coloque as imagens dos pratos em `img/`
- Use nomes descritivos conforme referenciado no HTML
- Recomendado: mínimo 300x200px, formato JPG ou PNG

### 3. **Atualizar informações de contato**
No arquivo `index.html`, procure e atualize:
- Telefone: `(11) 99999-9999`
- Email: `contato@restaurantenh.com`
- Endereço: `Avenida Paulista, 1500`
- Links do WhatsApp (URL com seu número)

### 4. **Personalizar cores**
No arquivo `styles.css`, edite as variáveis CSS:
```css
:root {
    --primary-color: #1a1a1a;      /* Preto principal */
    --secondary-color: #d4a574;    /* Dourado */
    --accent-color: #8b6f47;       /* Dourado escuro */
    --light-bg: #f9f7f4;           /* Fundo claro */
}
```

## 🎨 Paleta de Cores

| Cor | Código | Uso |
|-----|--------|-----|
| Preto Principal | `#1a1a1a` | Header, backgrounds |
| Dourado | `#d4a574` | Destaque, buttons |
| Dourado Escuro | `#8b6f47` | Hovers |
| Fundo Claro | `#f9f7f4` | Backgrounds suaves |
| Branco | `#ffffff` | Fundos limpos |
| Texto Escuro | `#333333` | Textos principais |
| Texto Claro | `#666666` | Textos secundários |

## 📱 Breakpoints Responsivos

```css
Desktop:     > 1200px
Tablet:      768px - 1199px
Mobile:      480px - 767px
Pequeno:     < 480px
```

## 🔧 Funcionalidades JavaScript

### 1. **Navegação Ativa**
```javascript
// Identifica seção atual e destaca no menu
```

### 2. **Scroll Suave**
```javascript
// Scroll automático ao clicar em links
```

### 3. **Validação de Formulário**
```javascript
// Valida email, telefone e campos obrigatórios
```

### 4. **Botão Scroll To Top**
```javascript
// Botão flutuante para voltar ao topo
// Aparece após scroll de 300px
```

### 5. **Efeitos Hover Dinâmicos**
```javascript
// Animações nos cards e botões
```

### 6. **WhatsApp Integration**
```javascript
// Links para pedido direto via WhatsApp
// Formato: https://wa.me/[NUMERO]?text=[MENSAGEM]
```

## 📝 Como Editar Conteúdo

### Editar um item do cardápio:
```html
<article class="menu-item">
    <div class="item-image">
        <img src="img/entrada-1.jpg" alt="Nome do Prato">
    </div>
    <div class="item-content">
        <h4 class="item-name">Nome do Prato</h4>
        <p class="item-description">Descrição do prato...</p>
        <div class="item-footer">
            <span class="item-price">R$ XX,XX</span>
            <a href="https://wa.me/..." class="btn-order" target="_blank">
                Pedir via WhatsApp
            </a>
        </div>
    </div>
</article>
```

### Editar informações de contato:
1. Abra `index.html`
2. Procure a seção `id="contato"`
3. Atualize: telefone, email, horário, redes sociais

### Editar endereço/localização:
1. Abra a seção `id="localizacao"`
2. Atualize o endereço
3. Se quiser mapa customizado, edite o iframe do Google Maps

## 🚀 Próximas Melhorias Recomendadas

### Fase 2 - Funcionalidades Avançadas
- [ ] Backend com sistema de pedidos
- [ ] Galeria de fotos com lightbox
- [ ] Animações mais complexas (AOS library)
- [ ] Reservas de mesas
- [ ] Sistema de avaliações/comentários

### Fase 3 - SEO e Marketing
- [ ] Otimização para mecanismos de busca (SEO)
- [ ] Schema.org para restaurantes
- [ ] Google Analytics
- [ ] Open Graph para redes sociais
- [ ] Blog com receitas/dicas

### Fase 4 - Integrações
- [ ] Integração com plataformas de delivery
- [ ] Sistema de pagamento online
- [ ] Agendamento automático
- [ ] Push notifications
- [ ] App mobile

## 🎯 Dicas para Feira Tecnológica

### Apresentação
1. **Comece pelo mobile** - mostre responsividade
2. **Demonstre o WhatsApp** - clique em um botão de pedido
3. **Faça scroll suave** - mostre a navegação
4. **Preencha o formulário** - valide os campos
5. **Mostre o código HTML** - demonstre semanticidade

### Pontos Fortes a Destacar
✅ **HTML Semântico** - estrutura profissional
✅ **Design Responsivo** - funciona em todos os dispositivos
✅ **CSS Moderno** - variáveis, grid, flexbox
✅ **JavaScript Funcional** - sem dependências externas
✅ **UX/UI Elegante** - pronto para produção
✅ **Acessibilidade** - alt text, ARIA labels

## 📊 Checklist de Implementação

- [x] Estrutura HTML semântica e limpa
- [x] CSS profissional com design responsivo
- [x] JavaScript com funcionalidades úteis
- [x] Todas as seções solicitadas incluídas
- [x] Cardápio com categorias completas
- [x] Botões de WhatsApp integrados
- [x] Formulário de contato
- [x] Mapa de localização
- [x] Navegação com scroll suave
- [x] Design elegante e moderno
- [ ] Imagens de alta qualidade (adicionar)
- [ ] Hospedagem em servidor
- [ ] Domínio próprio
- [ ] SSL (HTTPS)

## 🔐 Segurança

### Recomendações:
1. **Validar formulários** no backend também
2. **Usar HTTPS** em produção
3. **Proteger números de telefone** se necessário
4. **Sanitizar inputs** antes de processar
5. **Implementar CAPTCHA** no formulário

## 📞 Suporte

### Para modificar:
1. **Cores** - editar variáveis em `styles.css`
2. **Conteúdo** - editar tags HTML em `index.html`
3. **Animações** - modificar keyframes em `styles.css`
4. **Funcionalidades** - adicionar código em `script.js`

### Para adicionar:
1. **Novas seções** - copiar estrutura existente
2. **Novos itens** - duplicar `menu-item` e ajustar
3. **Novos estilos** - adicionar classes em `styles.css`
4. **Nova interatividade** - adicionar funções em `script.js`

## 📄 Licença

Website desenvolvido para o Restaurante NH. Todos os direitos reservados.

---

**Desenvolvido com elegância e tecnologia para impressionar!** ✨

Data: 9 de maio de 2026
Versão: 1.0.0