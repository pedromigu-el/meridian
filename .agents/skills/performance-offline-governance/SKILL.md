---
name: performance-offline-governance
description: Diretrizes de performance offline-first (R$ 0,00), lazy loading, compatibilidade GitHub Pages, governança documental (docs/QUALITY_AUDIT.md, docs/VISUAL_AUDIT.md, docs/SKILLS_ARCHITECTURE.md) e processo de publicação.
---

# Skill 12 & 13 — PERFORMANCE, OFFLINE-FIRST & PROJECT GOVERNANCE

## 1. Performance e Offline-First (Custo R$ 0,00)
- Zero APIs pagas, zero backend obrigatório, zero CDNs obrigatórias.
- Lazy loading obrigatório de módulos em `js/app.js` via `loadModule(key, importer)` com proteção `routeToken` contra race conditions e limpeza de timers (`activeCleanup`) ao sair de `world` e `productivity`.
- Limites de segurança para performance: Diff Studio limita arquivos a `2 MB` com feedback claro e corta prefixo/sufixo comum antes do Myers Diff.

## 2. Governança, Git e Publicação (GitHub Pages)
- **Repositório:** `pedromigu-el/meridian` | **Branch:** `main` | **URL:** `https://pedromigu-el.github.io/meridian/`.
- No Windows local, usar `git -c safe.directory=D:/Projetos/Meridian ...`.
- **Fluxo obrigatório antes de declarar concluído:**
  1. Rodar `node tests/run-tests.mjs` (100% PASS).
  2. Atualizar matrizes em `docs/QUALITY_AUDIT.md` / `docs/VISUAL_AUDIT.md` quando houver novas rotas ou mudanças visuais.
  3. Commit descritivo + `git push origin main`.
  4. Consultar GitHub Actions API e confirmar `status: completed` e `conclusion: success`.
  5. Verificar `HTTP 200` dos arquivos públicos em `https://pedromigu-el.github.io/meridian/`.
