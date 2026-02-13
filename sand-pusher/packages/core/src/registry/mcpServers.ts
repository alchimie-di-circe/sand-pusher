import { RegistryEntry } from '../types.js';

export const MCP_SERVERS: RegistryEntry[] = [
  {
    id: 'exa',
    displayName: 'Exa Search',
    requiredEnv: ['EXA_API_KEY'],
    apiDocsUrl: 'https://exa.ai/docs',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'openai',
    displayName: 'OpenAI',
    requiredEnv: ['OPENAI_API_KEY'],
    apiDocsUrl: 'https://platform.openai.com/docs',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'anthropic',
    displayName: 'Anthropic (Claude)',
    requiredEnv: ['ANTHROPIC_API_KEY'],
    apiDocsUrl: 'https://docs.anthropic.com',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'github',
    displayName: 'GitHub',
    requiredEnv: ['GITHUB_TOKEN'],
    apiDocsUrl: 'https://docs.github.com/en/rest',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'filesystem',
    displayName: 'Filesystem',
    requiredEnv: [],
    apiDocsUrl: 'https://modelcontextprotocol.io/docs',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'postgres',
    displayName: 'PostgreSQL',
    requiredEnv: ['DATABASE_URL'],
    apiDocsUrl: 'https://www.postgresql.org/docs/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'brave-search',
    displayName: 'Brave Search',
    requiredEnv: ['BRAVE_API_KEY'],
    apiDocsUrl: 'https://brave.com/search/api/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'slack',
    displayName: 'Slack',
    requiredEnv: ['SLACK_BOT_TOKEN', 'SLACK_TEAM_ID'],
    apiDocsUrl: 'https://api.slack.com/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'notion',
    displayName: 'Notion',
    requiredEnv: ['NOTION_API_KEY'],
    apiDocsUrl: 'https://developers.notion.com/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'puppeteer',
    displayName: 'Puppeteer',
    requiredEnv: [],
    apiDocsUrl: 'https://pptr.dev/',
    defaultKnowledgeMode: 'rule',
  },
];

export function getMcpServerById(id: string): RegistryEntry | undefined {
  return MCP_SERVERS.find(s => s.id === id);
}

export function getAllMcpServerIds(): string[] {
  return MCP_SERVERS.map(s => s.id);
}
