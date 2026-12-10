---
name: security-privacy
description: Engenharia de segurança e privacidade local do MERIDIAN: CSPRNG com crypto.getRandomValues() sem viés, pontuação 0-100 determinística, zero persistência de senhas, proteção XSS e proibição absoluta de eval()/Function().
---

# Skill 09 — SECURITY & PRIVACY ENGINEERING

## 1. Regras Inegociáveis de Segurança
1. **Proibição Absoluta:** Nunca usar `eval()`, `new Function()`, `setTimeout(string)` ou `innerHTML` com dados não escapados.
2. **Prevenção de XSS:** Todo texto de usuário, nome de arquivo ou conteúdo importado (ex.: Diff Studio, JSON, texto) deve passar por `escapeHtml()` antes de renderização HTML ou exportação `.html`. Arquivos importados são lidos estritamente como texto plano (`FileReader.readAsText`), jamais executados.
3. **Aleatoriedade Criptográfica:** Toda geração de senhas, frases-senha e sorteios (`Security`, `Text`, `Everyday Roulette`) deve usar `crypto.getRandomValues()` com rejeição de viés de módulo — nunca `Math.random()`.
4. **Privacidade Absoluta de Senhas:** Senhas geradas ou analisadas **jamais** são salvas em `localStorage`, histórico global (`storage.addHistory`), logs ou enviadas a rede.

## 2. Analisador de Força (0–100) e Perfis Universais
- Pontuação determinística `0–100` baseada em comprimento, diversidade, entropia e penalidades por sequências/repetições/padrões comuns.
- Perfil padrão **Compatibilidade Universal** prioriza ASCII imprimível comum em Android, iOS, Windows, macOS e Linux, declarando explicitamente que a análise é local e estimativa.
