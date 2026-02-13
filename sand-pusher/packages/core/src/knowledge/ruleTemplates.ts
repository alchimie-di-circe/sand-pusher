import { KnowledgeMode, McpServerId } from '../types.js';
import { getMcpServerById } from '../registry/mcpServers.js';

/**
 * Generate RULE content for a service
 */
export function generateRuleTemplate(
  serviceId: McpServerId,
  envVar: string,
  knowledgeMode: KnowledgeMode
): string {
  const server = getMcpServerById(serviceId);
  const displayName = server?.displayName || serviceId;

  return `# RULE: ${displayName} Configuration

## Purpose
This rule defines how to use ${displayName} in the development environment.

## Environment Variables
- \`${envVar}\`: API key for ${displayName}
${server?.apiDocsUrl ? `- API Docs: ${server.apiDocsUrl}` : ''}

## Usage Guidelines
1. Ensure \`${envVar}\` is set in your environment
2. Initialize the ${displayName} client with appropriate configuration
3. Follow rate limiting and best practices from the official documentation

## Best Practices
- Never commit API keys to version control
- Use environment variables or secrets management
- Implement proper error handling for API calls
- Handle rate limits gracefully

## Configuration Example
\`\`\`json
{
  "${serviceId}": {
    "api_key": "\\${${envVar}}",
    "options": {}
  }
}
\`\`\`
`;
}

/**
 * Generate SKILL content for a service
 */
export function generateSkillTemplate(
  serviceId: McpServerId,
  envVar: string,
  knowledgeMode: KnowledgeMode
): string {
  const server = getMcpServerById(serviceId);
  const displayName = server?.displayName || serviceId;

  return `# SKILL: ${displayName}

## Overview
This skill provides the knowledge and context needed to effectively use ${displayName} in AI-assisted development.

## Prerequisites
- ${envVar} environment variable must be set
${server?.apiDocsUrl ? `- Reference: ${server.apiDocsUrl}` : ''}

## Key Capabilities
${getCapabilitiesForService(serviceId)}

## Common Use Cases
${getUseCasesForService(serviceId)}

## Implementation Patterns
${getImplementationPatterns(serviceId)}

## Error Handling
${getErrorHandling(serviceId)}

## Additional Resources
${server?.apiDocsUrl || '- No additional documentation available'}
`;
}

function getCapabilitiesForService(serviceId: string): string {
  const capabilities: Record<string, string> = {
    exa: '- Semantic search across web and documents\n- Content extraction and summarization\n- Natural language queries',
    openai: '- LLM inference (GPT models)\n- Text generation and completion\n- Embeddings\n- Image generation (DALL-E)',
    anthropic: '- LLM inference (Claude models)\n- Text generation with long context\n- Vision capabilities',
    github: '- Repository management\n- Issue and PR operations\n- Code search\n- Actions workflow management',
    filesystem: '- File read/write operations\n- Directory traversal\n- File metadata operations',
    postgres: '- SQL query execution\n- Schema management\n- Transaction support\n- Connection pooling',
    'brave-search': '- Web search\n- News search\n- Image search',
    slack: '- Send messages\n- Channel management\n- User interactions',
    notion: '- Page CRUD operations\n- Database queries\n- Block operations',
    puppeteer: '- Browser automation\n- Web scraping\n- Screenshot capture\n- PDF generation',
  };
  return capabilities[serviceId] || '- Service-specific capabilities';
}

function getUseCasesForService(serviceId: string): string {
  const useCases: Record<string, string> = {
    exa: '1. Research and information retrieval\n2. Content summarization\n3. Finding relevant documentation',
    openai: '1. Text generation and completion\n2. Code assistance\n3. Question answering',
    anthropic: '1. Complex reasoning tasks\n2. Long-form content generation\n3. Coding assistance with large context',
    github: '1. Automated code review\n2. Issue triage and management\n3. Repository automation',
    filesystem: '1. Project file operations\n2. Configuration management\n3. Log analysis',
    postgres: '1. Data persistence\n2. Complex queries\n3. Real-time data processing',
  };
  return useCases[serviceId] || '1. Service-specific use case 1\n2. Service-specific use case 2';
}

function getImplementationPatterns(serviceId: string): string {
  const patterns: Record<string, string> = {
    openai: '```python\nfrom openai import OpenAI\n\nclient = OpenAI(api_key=os.environ["OPENAI_API_KEY"])\nresponse = client.chat.completions.create(\n    model="gpt-4",\n    messages=[{"role": "user", "content": "Hello"}]\n)\n```',
    anthropic: '```python\nimport anthropic\n\nclient = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])\nmessage = client.messages.create(\n    model="claude-3-opus-20240229",\n    max_tokens=1024,\n    messages=[{"role": "user", "content": "Hello"}]\n)\n```',
    exa: '```python\nfrom exa_py import Exa\n\nexa = Exa(api_key=os.environ["EXA_API_KEY"])\nresults = exa.search("artificial intelligence", num_results=10)\n```',
  };
  return patterns[serviceId] || '```\n# Implementation pattern depends on specific use case\n```';
}

function getErrorHandling(serviceId: string): string {
  const handling: Record<string, string> = {
    openai: '- Handle rate limit errors (429) with exponential backoff\n- Handle authentication errors (401)\n- Handle invalid request errors (400)',
    anthropic: '- Handle rate limit errors with retry logic\n- Handle context window exceeded errors\n- Handle model availability errors',
    github: '- Handle rate limit errors\n- Handle authentication errors\n- Handle not found errors (404)',
  };
  return handling[serviceId] || '- Handle service-specific errors appropriately\n- Implement retry logic for transient failures\n- Log errors for debugging';
}

/**
 * Determine knowledge mode based on service and user preference
 */
export function determineKnowledgeMode(
  serviceId: string,
  userPreference: KnowledgeMode,
  defaultMode: 'skill' | 'rule'
): 'skill' | 'rule' {
  if (userPreference === 'auto') {
    return defaultMode;
  }
  return userPreference;
}
