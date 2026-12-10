# AGENTS.md — Governança Global Permanente do MERIDIAN (Camada 0)

## 1. Identidade e Invariantes Inegociáveis
- **Projeto:** MERIDIAN — *Everything you need. One place.* (`D:\Projetos\Meridian` | `pedromigu-el/meridian` | branch `main` | `https://pedromigu-el.github.io/meridian/`).
- **Stack:** HTML5, CSS3 modular e JavaScript ES6+ Vanilla (zero bundler, zero backend obrigatório, zero APIs pagas, **R$ 0,00**, **100% offline-first**).
- **Escopo real:** 3 níveis de navegação — Home (`#/home`), **14 módulos** (`#/<modulo>`) e **64 ferramentas individuais** (`#/<modulo>/<ferramenta>`), em **3 idiomas** (`pt-BR`, `en-US`, `es-ES`) e temas **Dark / Light**.
- **Proibições absolutas:** zero `eval()`, zero `Function()`, zero persistência de senhas em `localStorage`/histórico, zero dependências externas obrigatórias, zero declaração de testes/capturas não executados.

## 2. Arquitetura de Contexto em 4 Camadas e Hierarquia SSOT
Para economizar tokens sem perder profundidade, carregue contexto progressivamente:
- **Camada 0 (Global):** este `AGENTS.md`.
- **Camada 1 (Local por diretório):** `AGENTS.md` dentro de `css/`, `js/`, `js/core/`, `js/data/`, `js/i18n/`, `js/modules/`, `tests/`, `docs/`, `docs/IAS/`, `.agents/skills/`.
- **Camada 2 (Skills sob demanda):** `.agents/skills/<nome>/SKILL.md` — **sempre comece por `meridian-core`** para carregar seletivamente apenas as Skills pertinentes.
- **Camada 3 (Referência):** `docs/KNOWLEDGE_INDEX.md` (máximo 2 saltos até qualquer regra, arquivo ou módulo).

**Resolução de conflitos (SSOT):** (1) Código real + testes verificados → (2) `AGENTS.md` raiz → (3) `meridian-core/SKILL.md` → (4) Skill dona do domínio → (5) `AGENTS.md` local → (6) `docs/`.

## 3. Padrão Visual Obrigatório — IAS — Human Premium Design Standard
Para qualquer trabalho visual, UX, UI ou de ativos gráficos, o padrão **IAS** (`ias-human-premium-design`, `ias-ux-ui-experience`, `ias-visual-assets`, `meridian-ui-design`) é obrigatório: composição orientada ao conteúdo, contenção visual, tipografia tabular, zero templates genéricos ou preenchimento percentual fixo.

## 4. Regra Permanente de Entrega de Prompts
Sempre que precisar entregar prompts, instruções extensas ou documentos destinados a serem copiados e enviados a outra IA:
- **UM PROMPT = UMA ÚNICA CAIXA COPIÁVEL = CONTEÚDO 100% INTEGRAL.**
- Nunca dividir um prompt em várias caixas/partes, nunca usar reticências ou *"mantenha o restante"*, e nunca aninhar crases triplas dentro da caixa que quebrem o bloco copiável.

## 5. Validação e Sincronização Obrigatórias
- Antes de commit/push em `main`: rodar `node tests/run-tests.mjs` (100% PASS) e sincronizar `docs/` / `AGENTS.md` locais caso rotas, arquivos ou padrões tenham mudado.
- Consulte `docs/KNOWLEDGE_INDEX.md` para descoberta rápida em até 2 saltos.
