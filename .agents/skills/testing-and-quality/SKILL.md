---
name: testing-and-quality
description: Procedimentos de testes unitários matemáticos, validação de entradas, testes de UI/responsividade e verificação em navegador para o MERIDIAN.
---

# MERIDIAN Testing and Quality Skill

## 1. Camadas de Teste
1. **Testes Unitários Matemáticos, Técnicos e de Segurança (`tests/run-tests.mjs`):**
   - Executados via `node tests/run-tests.mjs` sem dependências externas (usando `node:assert/strict`).
   - Cobrem todos os módulos (Electrical, Science, World + Natural Earth + 62 Aeroportos, Colors 590 HEX + OKLCH + A–Z, Security CSPRNG, Digital Tools, General, Converters, Text, Productivity, Image), auditoria de paridade i18n (`PT-BR ↔ EN-US`) e auditoria estática de segurança (zero `eval`/`Function` em `js/`).
2. **Testes de Execução em Navegador Real:**
   - Servir a pasta raiz localmente (`python -m http.server 8765`).
   - Verificar: 0 erros de console, 0 falhas de rede, lazy loading, alternância PT-BR/EN-US, tema claro/escuro, persistência após reload e responsividade Desktop (`1280×800`) e Mobile (`390×844`).

## 2. Regra de Honestidade
- Nunca reportar um teste como executado se ele não foi rodado de fato.
- Registrar claramente quaisquer limitações encontradas.
