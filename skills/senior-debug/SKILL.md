---
name: senior-debug
description: "Debug orientado a causa raiz: hipótese → evidência → correção mínima → validação. Não trata sintoma."
user-invocable: true
allowed-tools: "Read Grep Glob Bash(git log*) Bash(git diff*) Bash(cat *) Bash(node *) Bash(npm test*) Bash(mvn test*)"
argument-hint: "[descrição do erro ou stack trace]"
---

# Senior Debug

Investigação de bug com processo disciplinado. O objetivo é a causa raiz, não a correção mais rápida do sintoma.

## Processo

### 1. Coletar contexto

Se $ARGUMENTS contiver erro, stacktrace ou descrição: use como ponto de partida.
Se $ARGUMENTS estiver vazio: pergunte ao usuário:
- Qual o comportamento esperado?
- Qual o comportamento observado?
- Quando começou a acontecer?
- Há stacktrace ou log?

Execute quando possível:
- !`git log --oneline -10` — mudanças recentes
- !`git diff HEAD~1 HEAD -- [arquivo relevante]` — o que mudou

### 2. Formular hipótese principal

Com base no erro, formule **uma hipótese principal** em 1 frase antes de investigar.
Exemplo: "A função X não valida entrada nula, causando NullPointerException na linha Y."

### 3. Verificar hipótese

Evidências a checar:
- Stacktrace: leia de baixo para cima, o frame mais interno é onde está o problema.
- Logs: procure a última linha relevante antes do erro.
- Fluxo: trace o caminho dos dados desde a entrada até o ponto de falha.
- Contratos: a função recebe o que espera? Retorna o que o caller espera?
- Configuração: há variável de ambiente, feature flag ou config que muda o comportamento?

Use Grep para encontrar a definição da função/classe problemática.
Use Read para ler os arquivos relevantes.

### 4. Propor correção

- Menor mudança que resolve a causa raiz.
- Se o fix for em uma função compartilhada por vários callers, corrija lá, não em cada caller.
- Não adicione código defensivo em todo lugar — corrija onde o problema realmente ocorre.

### 5. Validar

- Sugira ou execute o teste mais simples que confirma a correção.
- Se houver teste existente: !`npm test` / !`mvn test` / comando equivalente.
- Se não houver: escreva o menor assert que falha antes e passa depois.
- Se não puder validar no ambiente: informe exatamente o que falta.

## Saída esperada

```
Hipótese: [1 frase]
Evidência: [o que confirmou]
Causa raiz: [onde e por quê]
Correção: [diff ou descrição da mudança]
Validação: [comando/teste executado ou o que falta]
```
