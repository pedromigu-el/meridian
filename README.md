<div align="center">

# MERIDIAN

### *Everything you need. One place.*

Plataforma digital multifuncional que reúne ferramentas cotidianas, central nutricional, calculadoras, conversores e recursos técnicos em um único ambiente — com foco em praticidade, acessibilidade e funcionamento offline.

<br>

<a href="https://pedromigu-el.github.io/meridian/">
  <img src="https://img.shields.io/badge/Acessar_o_MERIDIAN-F5CB45?style=for-the-badge&logoColor=15191F" alt="Acessar o MERIDIAN" height="42">
</a>

**[Acessar o MERIDIAN](https://pedromigu-el.github.io/meridian/)**

</div>

---

## ✨ Principais Funcionalidades

| Módulo | Recursos disponíveis |
| :--- | :--- |
| 🍎 **MERIDIAN Food** | Central nutricional offline com **120 alimentos** (**52 frutas** + **68 alimentos essenciais** em **17 categorias**, incluindo cortes detalhados de carnes bovinas, suínas, frango e peixes). Consulta por **100 g**, por **porção comum** ou quantidade personalizada, comparador de alimentos, montagem de refeições com exportação CSV/JSON, favoritos, histórico e fontes declaradas (**TACO 4ª ed.**, **TBCA/USP** e **USDA**). |
| 🛍️ **Ferramentas Cotidianas** | **Calculadora de Descontos e Ofertas** (descontos, aumentos, descontos sucessivos e melhor custo-benefício por unidade/100 g), **Conversor Culinário** (densidade real por ingrediente, temperatura de forno °C/°F/K e ajuste proporcional de receitas), **Calculadora de Viagens** (combustível, pedágios, custo/passageiro e comparação de cenários), **Datas e Idade Completa** (idade exata, dias úteis, bissextos) e **Roleta & Sorteador Personalizável** (CSPRNG, cores, estilos, som, números e formação de equipes). |
| 🌍 **MERIDIAN World** | Relógio mundial (base IANA), conversor de fusos horários com detecção de mudança de dia, conversor 12h ↔ 24h e mapa vetorial interativo offline (177 países, 62 aeroportos e terminador solar). |
| 🎨 **MERIDIAN Colors** | Biblioteca com 590 cores (500 principais em OKLCH + 90 tons pastel), análise de contraste WCAG, gerador de gradientes CSS, harmonias de cores e extrator de cores de imagens via Canvas. |
| 🔐 **MERIDIAN Security** | Gerador de senhas criptograficamente seguras (1 a 120 caracteres via Web Crypto API), gerador de frases-senha e analisador local de força (sem salvar senhas no navegador). |
| ⚡ **Engenharia Elétrica e Eletrônica** | Lei de Ohm, potência ativa/aparente/reativa, consumo e custo de energia, queda de tensão, dimensionamento preliminar de condutores (ABNT NBR 5410), motores (CV/HP/kW, RPM e escorregamento), associação de resistores/capacitores, divisor de tensão e tabelas técnicas. |
| 🔬 **Ciência e Matemática** | Calculadora científica (DEG/RAD, logaritmos, fatorial, notação científica), conversor de bases numéricas (`BigInt`), geometria 2D/3D, código de cores de resistores (4/5/6 faixas), ondas, pressão e energia. |
| 💻 **Ferramentas Digitais** | Gerador de QR Code offline (texto, URLs e Wi-Fi com download PNG), formatador e validador de JSON e comparador de textos linha a linha (Diff). |
| ⏱️ **Produtividade, Imagem e Texto** | Cronômetro, temporizador, contagens regressivas, redimensionamento/conversão/compressão local de imagens via Canvas, formatador de texto, calculadoras gerais e conversores de unidades. |

---

## ⚙️ Características Técnicas

- **Interface responsiva:** adaptada para computador, tablet e celular, com suporte a tema escuro e tema claro.
- **Bilíngue (`PT-BR` / `EN-US`):** alternância imediata de idioma com formatação regional via `Intl`.
- **Arquitetura web nativa:** construída em HTML5 semântico, CSS3 modular (Design Tokens) e JavaScript ES6+ com carregamento sob demanda (*lazy loading*).
- **Funcionamento offline:** cálculos, conversores, biblioteca de cores, base nutricional (MERIDIAN Food), mapa vetorial, roleta e processamento de imagens rodam localmente no navegador.
- **Armazenamento local:** favoritos, histórico, roletas e refeições salvas ficam no `localStorage`, com exportação/importação JSON e CSV.
- **Sem dependências externas obrigatórias:** não exige backend, cadastro ou APIs pagas para o funcionamento principal.

---

## 🧩 Tecnologias e Estrutura

- **Frontend:** HTML5, CSS3 (variáveis e módulos), JavaScript ES6+ (ES Modules nativos), SVG inline, HTML5 Canvas API e Web Crypto API.
- **Testes:** Suíte automatizada em Node.js (`tests/run-tests.mjs` — **37 testes aprovados**).
- **Publicação:** GitHub Pages via GitHub Actions.

```text
meridian/
├── index.html          # Entrada principal da aplicação (SPA)
├── css/                # Tokens visuais, base, componentes e estilos de módulos
├── js/
│   ├── app.js          # Roteamento hash-based e carregamento dinâmico
│   ├── core/           # Registro de ferramentas, i18n, storage, ícones e utilitários
│   ├── data/           # Bases técnicas locais (alimentos, cores, fusos, aeroportos, mapa GeoJSON, tabelas)
│   ├── i18n/           # Dicionários PT-BR e EN-US
│   └── modules/        # Módulos funcionais (lógica de cálculo e interface)
└── tests/              # Testes automatizados (37 verificações)
```

---

## 📦 Repositório

- **GitHub:** https://github.com/pedromigu-el/meridian
- **Versão pública (GitHub Pages):** https://pedromigu-el.github.io/meridian/
