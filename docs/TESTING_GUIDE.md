# MERIDIAN — Guia de Testes e QA (`docs/TESTING_GUIDE.md`)

## 1. Comando Principal (Suíte Automatizada Node.js)
```powershell
node tests/run-tests.mjs
```
- Zero dependências externas (`node:assert/strict`).
- Valida: cálculos elétricos/NBR 5410/motores, parser científico, Geometria 2D/3D, World (177 países + 62 aeroportos), Colors (590 HEX + 8/32/23 paletas determinísticas), Security CSPRNG (0–100), Diff Studio (Myers/LCS, XSS, 500 linhas), Food, Everyday, Mobility, PDF 1.4, paridade 3 idiomas (`pt-BR`/`en-US`/`es-ES`), zero `eval()`/`Function()`, 64 rotas únicas, 14 Skills válidas e integridade dos documentos/AGENTS.md locais.

## 2. Protocolo de QA Visual e Responsivo
- Servir localmente: `python -m http.server 8765 --directory d:\Projetos\Meridian`.
- Verificar Desktop (`1440×900`, `1280×800`), Tablet (`768×1024`) e Mobile (`390×844`, `360×800`), em Light Mode e Dark Mode, com 0 erros de console e 0 overflow horizontal.
- **Regra de Honestidade:** Testes Node.js e HTTP 200 nunca substituem captura visual real; se o navegador remoto não estiver disponível, declarar explicitamente.
