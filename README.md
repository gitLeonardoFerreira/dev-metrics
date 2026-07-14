# DevMetrics Dashboard

Dashboard interativo de métricas de desenvolvimento com visualizações gráficas, tema escuro/claro e dados simulados.

![DevMetrics Preview](https://via.placeholder.com/1200x630/6366f1/ffffff?text=DevMetrics+Dashboard)

## 🚀 [Demo ao Vivo](https://SEU_USUARIO.github.io/SEU_REPOSITORIO/)

---

## 📋 Sobre o Projeto

O **DevMetrics Dashboard** é uma aplicação front-end que simula um painel de monitoramento de aplicações, exibindo métricas como uptime, latência, taxa de erros e deploys.

O projeto foi desenvolvido com **HTML, CSS e JavaScript puros**, sem frameworks ou bundlers, demonstrando boas práticas de:

- Manipulação de dados estruturados (simulando consumo de API)
- Criação de componentes interativos com JavaScript vanilla
- Layout responsivo com CSS Grid e Flexbox
- Persistência de preferências com LocalStorage
- Visualização de dados com Chart.js

---

## ✨ Funcionalidades

- **Métricas em tempo real**: Cards com animações de contadores e indicadores de tendência
- **Gráficos interativos**: Linha temporal de performance e distribuição de erros (Chart.js)
- **Filtros por período**: Alternância entre 7, 30 e 90 dias com atualização dinâmica
- **Dark/Light Mode**: Alternância de tema com persistência no LocalStorage
- **Modal de detalhes**: Informações expandidas com mini-gráfico sparkline ao clicar nas métricas
- **Toast notifications**: Feedback visual ao interagir com filtros e ações
- **Layout responsivo**: Interface adaptável para desktop, tablet e mobile
- **Acessibilidade**: Navegação por teclado, foco visível e HTML semântico

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|------------|-----|
| **HTML5** | Estrutura semântica (header, main, section, article, footer) |
| **CSS3** | Variáveis CSS, Grid, Flexbox, animações, responsividade |
| **JavaScript** | Manipulação DOM, dados mockados, event listeners, LocalStorage |
| **Chart.js** | Gráficos interativos via CDN |
| **Font Awesome** | Ícones via CDN |
| **Google Fonts** | Tipografia Inter |

---

## 📁 Estrutura do Projeto

```
projetoFront/
├── index.html      # Estrutura HTML semântica
├── style.css       # Estilização com variáveis CSS e responsividade
├── script.js       # Lógica de dados, DOM e interatividade
├── README.md       # Documentação do projeto
└── .gitignore      # Ignorar arquivos desnecessários
```

---

## 🚀 Como Executar

### Opção 1: Abrir diretamente
Basta abrir o arquivo `index.html` em qualquer navegador moderno.

### Opção 2: Servidor local (recomendado)
```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (npx)
npx serve

# Com PHP
php -S localhost:8000
```

Acesse: `http://localhost:8000`

---

## 📊 Estrutura dos Dados

Os dados são mockados em JavaScript, simulando a estrutura de uma resposta de API real:

```javascript
{
  metrics: {
    '7': {
      uptime: { value: 99.9, trend: '+0.2%', positive: true, history: [...] },
      latency: { value: 142, trend: '-8ms', positive: true, history: [...] },
      // ...
    }
  },
  performance: { ... },
  errors: { ... },
  activities: [ ... ]
}
```

Essa estrutura facilita a futura integração com uma API REST real, bastando substituir o objeto `mockData` por chamadas `fetch()`.

---

## 🎨 Personalização

### Cores
Edite as variáveis CSS em `style.css`:

```css
:root {
  --color-primary: #6366f1;    /* Cor principal */
  --color-success: #10b981;    /* Verde (positivo) */
  --color-danger: #ef4444;     /* Vermelho (negativo) */
  --color-warning: #f59e0b;    /* Amarelo (atenção) */
}
```

### Dados
Modifique o objeto `mockData` em `script.js` para alterar valores, tendências e histórico.

---

## 📱 Responsividade

| Breakpoint | Layout |
|------------|--------|
| Mobile (< 768px) | Sidebar oculta, cards em coluna única |
| Tablet (≥ 768px) | Sidebar visível, cards em grid 2x2 |
| Desktop (≥ 1024px) | Sidebar fixa, cards em grid 4 colunas |

---

## ♿ Acessibilidade

- **HTML semântico**: Uso de `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **ARIA labels**: Atributos `aria-label` em botões e navegação
- **Navegação por teclado**: Cards clicáveis com Enter/Space, modal fecha com Escape
- **Foco visível**: Outline customizado com `:focus-visible`
- **Contraste**: Cores testadas para legibilidade em ambos os temas

---

## 🚀 Deploy no GitHub Pages

1. Crie um repositório no GitHub
2. Faça push dos arquivos:
```bash
git init
git add .
git commit -m "feat: implement DevMetrics Dashboard"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

3. No GitHub, vá em **Settings → Pages**
4. Selecione a branch **main** e pasta **/ (root)**
5. Clique em **Save**
6. Seu site estará disponível em: `https://SEU_USUARIO.github.io/SEU_REPOSITORIO/`

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

**Seu Nome**  
Estudante de Engenharia de Software | Foco em Back-end (Python)

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SEU_USUARIO)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/SEU_PERFIL)

---

## 🎯 Próximos Passos

- [ ] Integração com API real (ex: GitHub API, AWS CloudWatch)
- [ ] Adicionar mais tipos de gráficos (barras, área)
- [ ] Sistema de alertas com thresholds configuráveis
- [ ] Exportação de relatórios em PDF
- [ ] Testes automatizados com Jest

---

**Desenvolvido com dedicação para demonstrar habilidades de integração front-end/back-end.**
