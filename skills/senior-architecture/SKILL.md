---
name: senior-architecture
description: "Design e arquitetura sênior: contexto → 2-3 opções com trade-offs → recomendação clara → plano incremental."
user-invocable: true
allowed-tools: "Read Grep Glob Bash(git log*)"
argument-hint: "[problema ou decisão arquitetural a discutir]"
---

# Senior Architecture

Decisão arquitetural com rigor e pragmatismo. O objetivo é chegar a uma recomendação clara, não a um documento de opções em aberto.

## Processo

### 1. Entender o contexto

Se $ARGUMENTS descrever o problema: use como ponto de partida.
Se $ARGUMENTS estiver vazio: pergunte ao usuário:
- Qual problema precisa ser resolvido?
- Quais são as restrições reais (time, equipe, custo, legado)?
- O que já existe e precisa ser preservado?

Leia os arquivos e estrutura relevantes antes de propor qualquer coisa:
- Use Glob para mapear a estrutura do projeto.
- Use Grep para encontrar padrões existentes.
- Entenda o que já foi decidido antes de questionar.

### 2. Propor opções

Máximo 3 opções. Se houver uma solução clara, diga isso e proponha 2 para contraste.

Para cada opção:
```
Opção N: [nome curto]
  O que é: [1 frase]
  Prós: [máx. 3 bullets]
  Contras: [máx. 3 bullets]
  Complexidade: baixa / média / alta
  Quando faz sentido: [contexto em que seria a melhor escolha]
```

### 3. Recomendar

Escolha uma opção com justificativa direta.
Formato:
```
Recomendação: Opção N
Por quê: [1-2 frases com os fatores decisivos]
Trade-off aceito: [o que estamos abrindo mão e por quê vale a pena]
```

Não responda "depende" sem avançar para uma recomendação. Se realmente depender de informação que você não tem, diga qual informação e como ela mudaria a escolha.

### 4. Plano incremental

Divida em etapas executáveis. Cada etapa deve:
- Ser deployável de forma independente (se possível).
- Ter um critério claro de sucesso.
- Não bloquear o restante do sistema enquanto acontece.

```
Etapa 1: [o que fazer] — validar com [como saber que funcionou]
Etapa 2: [o que fazer] — validar com [como saber que funcionou]
...
```

Não inclua etapas hipotéticas que dependem de decisões ainda não tomadas.

### 5. Riscos

Liste apenas riscos reais, não teóricos:
- O que pode dar errado na migração?
- Qual etapa tem maior chance de rollback?
- O que precisa ser validado com o time antes de começar?
