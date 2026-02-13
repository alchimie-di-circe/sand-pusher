import { RegistryEntry } from '../types.js';

export interface CliAgentEntry extends RegistryEntry {
  installCommands: {
    linux: string[];
    macos: string[];
  };
}

export const CLI_AGENTS: CliAgentEntry[] = [
  {
    id: 'claude',
    displayName: 'Claude CLI',
    requiredEnv: ['ANTHROPIC_API_KEY'],
    apiDocsUrl: 'https://docs.anthropic.com/en/docs/claude-code/overview',
    defaultKnowledgeMode: 'skill',
    installCommands: {
      linux: ['curl -s https://anthropic.com/claude-cli/install.sh | sh'],
      macos: ['curl -s https://anthropic.com/claude-cli/install.sh | sh'],
    },
  },
  {
    id: 'openai',
    displayName: 'OpenAI CLI',
    requiredEnv: ['OPENAI_API_KEY'],
    apiDocsUrl: 'https://platform.openai.com/docs/assistants/overview',
    defaultKnowledgeMode: 'skill',
    installCommands: {
      linux: ['pip install openai'],
      macos: ['pip install openai'],
    },
  },
  {
    id: 'github-copilot',
    displayName: 'GitHub Copilot CLI',
    requiredEnv: ['GITHUB_TOKEN'],
    apiDocsUrl: 'https://docs.github.com/en/copilot',
    defaultKnowledgeMode: 'skill',
    installCommands: {
      linux: ['npm install -g @githubnext/github-copilot-cli'],
      macos: ['npm install -g @githubnext/github-copilot-cli'],
    },
  },
  {
    id: 'aider',
    displayName: 'Aider',
    requiredEnv: ['OPENAI_API_KEY', 'ANTHROPIC_API_KEY'],
    apiDocsUrl: 'https://aider.chat/',
    defaultKnowledgeMode: 'skill',
    installCommands: {
      linux: ['pip install aider-chat'],
      macos: ['pip install aider-chat'],
    },
  },
  {
    id: 'cursor',
    displayName: 'Cursor CLI',
    requiredEnv: [],
    apiDocsUrl: 'https://cursor.sh/',
    defaultKnowledgeMode: 'skill',
    installCommands: {
      linux: ['curl -fsSL https://cursor.sh/install.sh | sh'],
      macos: ['curl -fsSL https://cursor.sh/install.sh | sh'],
    },
  },
  {
    id: 'devin',
    displayName: 'Devin',
    requiredEnv: ['DEVIN_API_KEY'],
    apiDocsUrl: 'https://devin.ai/',
    defaultKnowledgeMode: 'skill',
    installCommands: {
      linux: ['npm install -g devin-cli'],
      macos: ['npm install -g devin-cli'],
    },
  },
];

export function getCliAgentById(id: string): CliAgentEntry | undefined {
  return CLI_AGENTS.find(a => a.id === id);
}

export function getAllCliAgentIds(): string[] {
  return CLI_AGENTS.map(a => a.id);
}
