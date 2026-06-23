# Modo Mega Brain

Plugin para Claude Code CLI que faz o Claude operar como engenheiro sênior pragmático: lê antes de alterar, evita overengineering, prioriza segurança, testes e decisões técnicas explícitas.

---

## O que é

O Modo Mega Brain não é um modelo diferente nem uma persona decorativa. É um conjunto de instruções e modos de operação que mudam como o Claude aborda cada tarefa:

- **Lê o contexto antes de propor** — não altera código que não entende.
- **Prefere apagar a adicionar** — complexidade tem custo real.
- **Nomeia trade-offs e escolhe** — não fica em cima do muro.
- **Trata segurança e testes como obrigatórios** — não como extras.
- **Explica decisões técnicas de forma curta** — sem floreio.

Inspirado na abordagem do [Ponytail](https://github.com/DietrichGebert/ponytail), mas com foco em qualidade técnica em vez de minimalismo de código.

---

## Estrutura do plugin

```
modo-mega-brain/
  .claude-plugin/
    plugin.json              — manifesto do plugin
  commands/
    megabrain.md             — command principal com todos os sub-comandos
  skills/
    megabrain/SKILL.md       — skill core com princípios permanentes
    senior-review/SKILL.md   — revisão por severidade
    senior-debug/SKILL.md    — debug por causa raiz
    senior-architecture/SKILL.md — arquitetura com opções e recomendação
  hooks/
    hooks.json               — SessionStart para injetar modo ativo
  scripts/
    megabrain-activate.js    — lê config e injeta instruções na sessão
  bin/
    install-megabrain-alias  — instala /megabrain standalone em ~/.claude/commands/
  README.md
  LICENSE
```

---

## Instalação

### Opção 1 — Desenvolvimento local (sem instalar)

```bash
claude --plugin-dir ./modo-mega-brain
```

Funciona enquanto a sessão durar. Use para testar antes de instalar.

### Opção 2 — Instalação global via marketplace local

Se você tiver um marketplace configurado:

```bash
/plugin marketplace add leonardomatheus/modo-mega-brain
/plugin install modo-mega-brain@leonardomatheus
```

### Opção 3 — Copiar para plugin directory global

Copie a pasta `modo-mega-brain/` para o diretório de plugins do Claude Code (geralmente `~/.claude/plugins/`) e reinicie a sessão.

---

## Como usar

### Namespace completo (sempre disponível após instalação)

```
/modo-mega-brain:megabrain             — status atual
/modo-mega-brain:megabrain on          — ativa o modo sênior
/modo-mega-brain:megabrain off         — desativa
/modo-mega-brain:megabrain review      — revisão do diff atual
/modo-mega-brain:megabrain debug       — investigação de causa raiz
/modo-mega-brain:megabrain architect   — design com trade-offs
/modo-mega-brain:megabrain explain     — explicação técnica do contexto
/modo-mega-brain:megabrain help        — ajuda completa
```

Skills individuais:

```
/modo-mega-brain:senior-review         — revisão standalone
/modo-mega-brain:senior-debug          — debug standalone
/modo-mega-brain:senior-architecture   — arquitetura standalone
```

### Alias `/megabrain` (instalação extra)

Plugins instalados via marketplace usam namespace obrigatório.
Para usar `/megabrain` sem prefixo, instale o alias:

```bash
node bin/install-megabrain-alias
```

Isso cria `~/.claude/commands/megabrain.md` — um command standalone que o Claude Code carrega sem namespace. Depois use normalmente:

```
/megabrain
/megabrain on
/megabrain review
/megabrain debug
/megabrain architect
/megabrain explain
/megabrain off
/megabrain help
```

**O arquivo de backup** do anterior (se existir) fica em `~/.claude/commands/megabrain.md.bak`.

Para desinstalar o alias:

```bash
rm ~/.claude/commands/megabrain.md
```

---

## Estado persistente

O plugin salva o estado ativo/inativo em:

```
~/.config/modo-mega-brain/config.json
```

Exemplo de conteúdo:

```json
{"active": true, "mode": "on"}
```

O hook de `SessionStart` lê esse arquivo e, se o modo estiver ativo, injeta as instruções automaticamente em cada nova sessão — sem precisar rodar `/megabrain on` toda vez.

---

## Modos em detalhe

### `on` — Modo sênior ativo

Ativa o comportamento descrito abaixo em todas as interações da sessão.

### `review` — Revisão por severidade

Revisa o diff atual (`git diff HEAD`) ou arquivo indicado.
Lista achados por: CRÍTICO > ALTO > MÉDIO > BAIXO > INFO.
Foco em bugs, segurança, regressões, performance e ausência de testes.
Sem elogio genérico.

### `debug` — Causa raiz

Processo: coletar contexto → hipótese → evidência → correção mínima → validação.
Não trata sintoma. Corrige onde o problema ocorre, não em cada caller.

### `architect` — Design com trade-offs

Máximo 3 opções. Cada uma com prós, contras e complexidade.
Termina com uma recomendação e justificativa direta.
Plano incremental com critérios de sucesso por etapa.

### `explain` — Explicação técnica

Para dev pleno/sênior. O que o código faz, por que foi feito assim,
riscos não óbvios e o que melhoraria se houvesse tempo.

---

## Segurança e hooks

O hook `SessionStart` executa `scripts/megabrain-activate.js` via Node.js.
O script:
- Lê apenas `~/.config/modo-mega-brain/config.json`.
- Não executa nenhum comando externo.
- Falha silenciosamente se Node.js não estiver disponível (exit 0).
- Não modifica nenhum arquivo do projeto.

Para revisar o que o hook faz antes de confiar:

```bash
cat scripts/megabrain-activate.js
cat hooks/hooks.json
```

Para desabilitar o hook sem desinstalar o plugin, remova ou renomeie `hooks/hooks.json`.

---

## Publicar no marketplace

1. Crie `.claude-plugin/marketplace.json`:

```json
{
  "name": "modo-mega-brain",
  "displayName": "Modo Mega Brain",
  "description": "Engenheiro sênior pragmático para Claude Code",
  "repository": "https://github.com/leonardomatheus/modo-mega-brain",
  "tags": ["senior-engineer", "code-review", "debugging", "architecture"]
}
```

2. Suba o repositório no GitHub.

3. Para instalar a partir do marketplace:

```bash
/plugin marketplace add leonardomatheus/modo-mega-brain
/plugin install modo-mega-brain@leonardomatheus
```

---

## Compatibilidade

- Claude Code CLI versão que suporta `.claude-plugin/plugin.json`
- Node.js >= 18 (apenas para o hook de ativação automática)
- Sem dependências externas — apenas stdlib do Node.js

O plugin funciona sem Node.js: os commands e skills são Markdown puro.
Apenas o hook de ativação automática requer Node.js. Se não estiver disponível, ative manualmente com `/megabrain on` a cada sessão.

---

## Licença

MIT © Leonardo Matheus

Estrutura e conceito de plugin inspirados no [Ponytail](https://github.com/DietrichGebert/ponytail) de Dietrich Gebert (MIT).
