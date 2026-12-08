---
name: meridian-ui-design
description: Diretrizes de identidade visual, design system, paleta de cores, tipografia, componentes e responsividade do MERIDIAN. Use ao criar ou editar CSS, layouts, ícones SVG e componentes de interface.
---

# MERIDIAN UI Design Skill

## 1. Conceito Visual
- **Estilo:** SaaS industrial-tecnológico, minimalista, preciso e confiável.
- **Referência estética:** Instrumentação técnica moderna (osciloscópios digitais, CAD profissional, dashboards de engenharia de alto contraste).
- **Evitar:** Aparência acadêmica, gradientes genéricos neon, excesso de sombras difusas ou templates genéricos.

## 2. Design Tokens (CSS Variables)
### Modo Escuro (Padrão)
- `--bg-primary: #15191F` (Grafite principal)
- `--bg-surface: #222933` (Painéis e cartões)
- `--bg-surface-elevated: #2A323F` (Hover, dropdowns, inputs focados)
- `--bg-input: #1A2028`
- `--border-subtle: #313B49`
- `--border-strong: #435063`
- `--accent: #F5CB45` (Amarelo de destaque MERIDIAN)
- `--accent-hover: #FFD659`
- `--accent-muted: rgba(245, 203, 69, 0.14)`
- `--text-primary: #F4F5F7`
- `--text-secondary: #A0A7B2`
- `--text-muted: #76808F`
- `--success: #34D399`
- `--warning: #F59E0B`
- `--danger: #F87171`
- `--info: #60A5FA`

### Modo Claro (Opcional — `[data-theme="light"]`)
- `--bg-primary: #F4F5F7`
- `--bg-surface: #FFFFFF`
- `--bg-surface-elevated: #EDF0F4`
- `--bg-input: #F8F9FB`
- `--border-subtle: #DCE1E8`
- `--border-strong: #BFC7D4`
- `--accent: #D4A315` (Contraste AA sobre fundo claro)
- `--accent-hover: #B88B0E`
- `--accent-muted: rgba(212, 163, 21, 0.14)`
- `--text-primary: #15191F`
- `--text-secondary: #4B5563`
- `--text-muted: #6B7280`

## 3. Tipografia
- **Interface:** Stack de sistema moderna (`'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif`) — 100% offline.
- **Números, Resultados e Fórmulas:** `'Cascadia Code', 'Consolas', 'SFMono-Regular', Menlo, Monaco, monospace` com `font-variant-numeric: tabular-nums`.

## 4. Layout e Responsividade
- **Desktop (`>= 1024px`):** Sidebar fixa de `260px`, cabeçalho fixo de `64px` com busca global e ações rápidas, área principal com max-width fluido e grid responsivo (`repeat(auto-fill, minmax(280px, 1fr))`).
- **Tablet / Mobile (`< 1024px`):** Sidebar recolhível em drawer lateral com backdrop, botão hambúrguer no cabeçalho, inputs com altura mínima de `44px` para toque.

## 5. Componentes Padronizados
- **Cartão de Ferramenta:** Borda sutil, ícone SVG vetorial, título, descrição curta, badge de categoria e botão de favorito (estrela).
- **Painel de Resultado:** Destaque com borda esquerda em `--accent`, valor principal em fonte monospace grande, unidade explícita, fórmula aplicada, explicação técnica e botão "Copiar".
- **Módulo Elétrica:** Badge identificador `ELECTRICAL` com faixa técnica amarela (`#F5CB45`) e sub-navegação por abas (Calculadoras, Tabelas, Dimensionamento, Motores, Eletrônica, Fórmulas).
