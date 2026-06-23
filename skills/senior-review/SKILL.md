---
name: senior-review
description: "Revisão de código sênior: lista problemas por severidade (bugs, segurança, regressão, performance, testes). Sem elogio genérico."
user-invocable: true
allowed-tools: "Read Grep Glob Bash(git diff*) Bash(git log*) Bash(git status*)"
argument-hint: "[arquivo ou trecho específico]"
---

# Senior Review

Revisão de código com postura sênior. O objetivo é encontrar problemas reais, não validar o que está bom.

## Processo

1. Obtenha o contexto:
   - Se $ARGUMENTS indicar um arquivo: leia-o com Read.
   - Se $ARGUMENTS estiver vazio: execute !`git diff HEAD` e !`git diff --cached`.
   - Se não houver diff, peça ao usuário o arquivo ou trecho.

2. Analise com foco em:
   - **Bugs**: lógica incorreta, condições de borda ignoradas, retornos inesperados.
   - **Segurança**: injeção (SQL, XSS, command), exposição de dados sensíveis, autenticação/autorização fraca.
   - **Regressão**: quebra de contratos existentes, mudança de comportamento público.
   - **Performance**: loops O(n²) sem necessidade, queries N+1, bloqueio desnecessário.
   - **Testes**: ausência de teste para lógica não trivial, mock que esconde comportamento real.
   - **Manutenção**: código impossível de entender sem comentário, acoplamento oculto.

3. Liste achados por severidade:

```
CRÍTICO  — pode causar perda de dados, falha de segurança ou crash em produção
ALTO     — bug confirmado ou risco real, mas não imediatamente destrutivo
MÉDIO    — problema de design ou comportamento incorreto em edge case
BAIXO    — manutenção, legibilidade, convenção
INFO     — observação sem ação imediata necessária
```

4. Formato de cada achado:
```
[SEVERIDADE] arquivo.ext:linha — descrição do problema
             Sugestão: como corrigir em 1-2 linhas
```

5. Ao final, resumo em 2-3 linhas: quantos achados por categoria, estado geral, se é safe para merge.

## Regras

- Cite arquivo e linha sempre que possível.
- Não elogie o que está correto — apenas liste problemas.
- Se não houver problemas relevantes, diga: "Nenhum achado relevante. Safe para merge."
- Não sugira refatorações cosméticas a menos que escondam bug.
- Se encontrar algo que não consegue avaliar sem contexto adicional, diga o que falta.
