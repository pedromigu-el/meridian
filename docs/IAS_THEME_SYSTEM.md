# MERIDIAN — IAS Theme System & Global Visual Audit

## 1. Visão Geral
O sistema visual do MERIDIAN segue o padrão **IAS (Human Premium Design Standard)** com uma arquitetura centralizada de tokens em `css/tokens.css` e metadados oficiais em `js/core/themes.js`.

- **10 temas oficiais × 2 variantes (Dark e Light) = 20 variantes completas**
- **100% offline-first**, troca instantânea sem reload e sem chamadas de rede
- **Prevenção de FOUC (Flash of Unstyled Content):** script síncrono no `<head>` de `index.html` aplica `data-theme`, `data-appearance` e `color-scheme` antes da primeira pintura
- **Persistência:** chave `meridian_v1_state` no `localStorage` (campo `theme`, ex.: `solar-dark`, `nebula-light`), com fallback automático para `solar-dark` quando o valor salvo for inválido ou corrompido (e migração automática de legados `dark` → `solar-dark` e `light` → `solar-light`)

## 2. Localização do Seletor de Temas e Separação de Dados
O seletor de temas foi posicionado na **barra superior**, imediatamente à direita do seletor de idioma:

```text
[Idioma com bandeira] [Tema visual] [Favoritos] [Alternar Escuro/Claro]
```

- **Acessibilidade:** `aria-haspopup="true"`, `aria-expanded`, `aria-controls`, `role="listbox"`, `role="option"`, `aria-selected`, `aria-pressed`, navegação por teclado (`ArrowDown`, `ArrowUp`, `Home`, `End`, `Escape`, `Enter`/`Space`) e labels traduzidos nos 3 idiomas.
- **Dados e Backup (`#settings-modal`):** contém exclusivamente preferências de dados, histórico global, exportação JSON, importação JSON e limpeza de histórico — sem escolha de temas.

## 3. Os 10 Temas Oficiais (20 Variantes)

| ID | PT-BR | EN-US | ES-ES | Dark (BG / Surface / Accent) | Light (BG / Surface / Accent) |
|---|---|---|---|---|---|
| `solar` | Solar | Solar | Solar | `#15191F` / `#1E242D` / `#F5CB45` | `#FAF7EF` / `#FFFFFF` / `#8F6800` |
| `nebula` | Nebulosa | Nebula | Nebulosa | `#151224` / `#211C36` / `#B49BFF` | `#F7F4FC` / `#FFFFFF` / `#623CEA` |
| `aurora` | Aurora | Aurora | Aurora | `#0E1F1E` / `#172E2C` / `#5EEAD4` | `#F1FAF7` / `#FFFFFF` / `#0D7466` |
| `ocean` | Oceano | Ocean | Océano | `#0E1B2B` / `#16283E` / `#4CC3FA` | `#F1F7FC` / `#FFFFFF` / `#0369A1` |
| `volcano` | Vulcão | Volcano | Volcán | `#1F1412` / `#2F1E1B` / `#FF7D59` | `#FCF5F2` / `#FFFFFF` / `#B83918` |
| `forest` | Floresta | Forest | Bosque | `#121E17` / `#1C2D23` / `#8CC470` | `#F3F9F2` / `#FFFFFF` / `#2D6A2E` |
| `eclipse` | Eclipse | Eclipse | Eclipse | `#101217` / `#1B1E26` / `#DFB35B` | `#F5F6F8` / `#FFFFFF` / `#7D5A0D` |
| `coral` | Coral | Coral | Coral | `#21151B` / `#312029` / `#FF8095` | `#FCF3F6` / `#FFFFFF` / `#BA2547` |
| `frost` | Geada | Frost | Escarcha | `#13202A` / `#1E303E` / `#9DDDFC` | `#F2F8FC` / `#FFFFFF` / `#0D6B99` |
| `desert` | Deserto | Desert | Desierto | `#211A14` / `#31271F` / `#E0B277` | `#FAF6F0` / `#FFFFFF` / `#8A5616` |

## 4. Arquitetura de Tokens Centralizados (`css/tokens.css`)
Todas as 20 variantes definem ou herdam de forma consistente:
- **Superfícies:** `--bg-primary`, `--bg-surface`, `--bg-surface-elevated`, `--bg-input`, `--bg-code`
- **Tipografia:** `--text-primary`, `--text-secondary`, `--text-muted`
- **Bordas:** `--border`, `--border-subtle`, `--border-strong`
- **Acentos:** `--accent`, `--accent-hover`, `--accent-soft`, `--accent-deep`, `--accent-track`, `--accent-ink`, `--accent-muted`, `--accent-border`
- **Semânticos:** `--success`, `--success-bg`, `--warning`, `--warning-bg`, `--danger`, `--danger-bg`, `--info`, `--info-bg`
- **Foco & Seleção:** `--focus-ring`, `--focus-ring-offset`, `--selection-bg`, `--selection-text`
- **Gráficos, Tabelas, Navegação, Estados, Modais e Formulários:** `--chart-1..4`, `--chart-grid`, `--chart-axis`, `--chart-label`, `--table-*`, `--nav-*`, `--hover-bg`, `--active-bg`, `--disabled-*`, `--modal-*`, `--input-*`

## 5. Auditoria de Contraste WCAG 2.2 (160/160 PASS)
Cada uma das 20 variantes foi validada matematicamente para 8 pares críticos (`text/bg`, `text/surface`, `secondary/bg`, `secondary/surface`, `muted/surface`, `accent/bg`, `accent/surface`, `ink/accent`), totalizando **160 verificações** com critério mínimo **≥ 4.5:1 (WCAG 2.2 AA texto normal)**:

- **Resultado:** **160/160 PASS (0 falhas)**.
- **Ajustes deliberados nas variantes Light:** acentos claros de Dark Mode (como `#F5CB45`, `#5EEAD4`, `#9DDDFC`, `#B49BFF`) foram substituídos por tons escurecidos deliberados (`#8F6800`, `#0D7466`, `#0D6B99`, `#623CEA`, etc.) com `--accent-ink: #FFFFFF`, garantindo contraste ≥ 4.5:1 tanto para texto sobre fundo claro quanto para texto branco sobre botões primários.
- **Brand Mark SVG:** o `M` da marca em `index.html` passou a usar `fill="var(--accent-ink)"` em vez de `#15191F` fixo, preservando legibilidade em Dark e Light.

## 6. Paridade Trilíngue (PT-BR, EN-US, ES-ES)
- Todos os 10 nomes de temas, 10 descrições, rótulos de modo (`Escuro`/`Claro`, `Dark`/`Light`, `Oscuro`/`Claro`) e labels/aria-labels do seletor de tema (`app.themePickerTitle`, `app.themePickerSubtitle`, `app.themePickerAria`, `app.themeListAria`) possuem paridade 100% nos 3 idiomas.

## 7. Resultados dos Testes e Limitações Conhecidas
- **Auditoria WCAG 2.2 (20 variantes):** 160/160 PASS
- **Validação de temas, fallback, ordem da topbar e separação do modal:** PASS
- **Checagem de sintaxe JS (`node --check`):** PASS
- **Suíte `node tests/run-tests.mjs`:** 56/57 PASS.
- **Limitação / arquivo ausente no repositório local original:** `docs/IAS/IAS_PHILOSOPHY.md` estava marcado como deletado no working tree e com objeto git ausente localmente (`error: unable to read sha1 file of docs/IAS/IAS_PHILOSOPHY.md (58e823e693e593489823cca36868d6312d93881e)`), fazendo o teste `Megaoperação IAS` falhar nesse assert específico. Não foi recriado artificialmente fora do escopo.
