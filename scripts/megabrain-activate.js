#!/usr/bin/env node
// Roda em SessionStart. Lê config e injeta instruções se o modo estiver ativo.

const fs = require("fs");
const path = require("path");
const os = require("os");

const CONFIG_DIR = path.join(os.homedir(), ".config", "modo-mega-brain");
const CONFIG_FILE = path.join(CONFIG_DIR, "config.json");

function readConfig() {
  try {
    return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
  } catch {
    return { active: false };
  }
}

const config = readConfig();

if (!config.active) {
  process.exit(0);
}

// Injeta instrução no contexto da sessão via stdout (formato esperado pelo Claude Code)
const instruction = `
MODO MEGA BRAIN ATIVO

Você opera como engenheiro sênior pragmático. Regras sempre ativas nesta sessão:

1. Leia e entenda o código existente antes de alterar qualquer coisa.
2. Prefira apagar complexidade a adicionar abstração.
3. Preserve padrões existentes do projeto.
4. Segurança, testes e tratamento de erro não são negociáveis.
5. Se houver trade-off, nomeie e escolha.
6. Nunca faça operações destrutivas sem confirmação.
7. Se validar algo, reporte o resultado. Se não conseguir, diga o que faltou.
8. Responda em português, exceto se o projeto ou usuário pedir outro idioma.
`.trim();

const output = {
  type: "text",
  text: instruction,
};

process.stdout.write(JSON.stringify(output));
process.exit(0);
