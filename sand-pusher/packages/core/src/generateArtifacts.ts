import type {
  SandPusherConfig,
  GeneratedArtifacts,
  GeneratedCommand,
  GeneratedFile,
  KnowledgeMode,
} from './types.js';

import {
  getMcpServerById,
  getCliAgentById,
  getAllRequiredEnv,
} from './registry/index.js';

import {
  generateDaytonaCreateCommand,
  generateGitHubCloneCommand,
  generateCliAgentsInstallCommands,
  generateBootstrapScript,
  generateLspCommands,
  generateEnvVars,
} from './daytona/daytonaTemplates.js';

import {
  generateRuleTemplate,
  generateSkillTemplate,
  determineKnowledgeMode,
} from './knowledge/ruleTemplates.js';

/**
 * Main function to generate all artifacts from a SandPusherConfig
 */
export function generateArtifacts(config: SandPusherConfig): GeneratedArtifacts {
  const commands: GeneratedCommand[] = [];
  const files: GeneratedFile[] = [];

  // =========================================================================
  // Step 1: Calculate required environment variables
  // =========================================================================
  const requiredEnv = getAllRequiredEnv(
    config.mcpServers,
    config.cliAgents.map(a => a.id),
    config.aiFrameworks,
    config.frontend,
    config.database,
    config.uiLibs
  );

  // Generate environment variable values based on secrets provider
  const envVars = generateEnvVars(config, requiredEnv);

  // =========================================================================
  // Step 2: Generate Daytona sandbox creation command
  // =========================================================================
  const daytonaCommand = generateDaytonaCreateCommand(config, envVars);
  commands.push(daytonaCommand);

  // =========================================================================
  // Step 3: Generate GitHub clone command (if repo specified)
  // =========================================================================
  const githubClone = generateGitHubCloneCommand(config);
  if (githubClone) {
    commands.push(githubClone);
  }

  // =========================================================================
  // Step 4: Generate CLI agents installation
  // =========================================================================
  const cliInstall = generateCliAgentsInstallCommands(config);
  commands.push(cliInstall);

  // =========================================================================
  // Step 5: Generate LSP installation
  // =========================================================================
  const lspCommand = generateLspCommands(config);
  commands.push(lspCommand);

  // =========================================================================
  // Generate files
  // =========================================================================

  // Bootstrap script
  const bootstrapFile = generateBootstrapScript(config);
  files.push(bootstrapFile);

  // Generate SKILL/RULE files for MCP servers
  for (const mcpId of config.mcpServers) {
    const server = getMcpServerById(mcpId);
    if (!server) continue;

    // Get the primary environment variable for this service
    const envVar = server.requiredEnv[0] || `${mcpId.toUpperCase()}_API_KEY`;
    
    // Determine knowledge mode
    const userMode = config.knowledgeModePerService[mcpId] || 'auto';
    const knowledgeMode = determineKnowledgeMode(
      mcpId,
      userMode,
      server.defaultKnowledgeMode
    );

    if (knowledgeMode === 'rule') {
      files.push({
        path: `.sandpush/rules/${mcpId}.md`,
        content: generateRuleTemplate(mcpId, envVar, knowledgeMode),
      });
    } else {
      files.push({
        path: `.sandpush/skills/${mcpId}/Skill.md`,
        content: generateSkillTemplate(mcpId, envVar, knowledgeMode),
      });
    }
  }

  // Generate MCP configuration files
  for (const mcpId of config.mcpServers) {
    const mcpConfig = generateMcpConfig(mcpId, config, envVars);
    if (mcpConfig) {
      files.push(mcpConfig);
    }
  }

  // Generate config.json with the full configuration
  files.push({
    path: '.sandpush/config.json',
    content: JSON.stringify(config, null, 2),
  });

  return { commands, files };
}

/**
 * Generate MCP server configuration file
 */
function generateMcpConfig(
  mcpId: string,
  config: SandPusherConfig,
  envVars: Map<string, string>
): GeneratedFile | null {
  const server = getMcpServerById(mcpId);
  if (!server) return null;

  // Determine config format based on server type
  const mcpConfig: Record<string, unknown> = {
    mcpServers: {
      [mcpId]: {
        command: getMcpCommand(mcpId),
        args: getMcpArgs(mcpId),
        env: getMcpEnvVars(mcpId, config, envVars),
      },
    },
  };

  return {
    path: `.sandpush/mcp/${mcpId}.json`,
    content: JSON.stringify(mcpConfig, null, 2),
  };
}

function getMcpCommand(mcpId: string): string {
  const commands: Record<string, string> = {
    exa: 'npx',
    openai: 'npx',
    anthropic: 'npx',
    github: 'npx',
    filesystem: 'npx',
    postgres: 'npx',
    'brave-search': 'npx',
    slack: 'npx',
    notion: 'npx',
    puppeteer: 'npx',
  };
  return commands[mcpId] || 'npx';
}

function getMcpArgs(mcpId: string): string[] {
  const args: Record<string, string[]> = {
    exa: ['-y', '@modelcontextprotocol/server-exa'],
    openai: ['-y', '@modelcontextprotocol/server-openai'],
    anthropic: ['-y', '@modelcontextprotocol/server-anthropic'],
    github: ['-y', '@modelcontextprotocol/server-github'],
    filesystem: ['-y', '@modelcontextprotocol/server-filesystem'],
    postgres: ['-y', '@modelcontextprotocol/server-postgres'],
    'brave-search': ['-y', '@modelcontextprotocol/server-brave-search'],
    slack: ['-y', '@modelcontextprotocol/server-slack'],
    notion: ['-y', '@modelcontextprotocol/server-notion'],
    puppeteer: ['-y', '@modelcontextprotocol/server-puppeteer'],
  };
  return args[mcpId] || [];
}

function getMcpEnvVars(
  mcpId: string,
  config: SandPusherConfig,
  envVars: Map<string, string>
): Record<string, string> {
  const server = getMcpServerById(mcpId);
  if (!server) return {};

  const result: Record<string, string> = {};
  for (const envName of server.requiredEnv) {
    const value = envVars.get(envName);
    if (value) {
      result[envName] = value;
    }
  }
  return result;
}

/**
 * Validate a SandPusherConfig
 */
export function validateConfig(config: unknown): config is SandPusherConfig {
  if (!config || typeof config !== 'object') return false;
  
  const c = config as SandPusherConfig;
  
  // Required fields
  if (c.outputTarget !== 'daytona') return false;
  if (!Array.isArray(c.mcpServers)) return false;
  if (!Array.isArray(c.cliAgents)) return false;
  if (!Array.isArray(c.aiFrameworks)) return false;
  if (!Array.isArray(c.uiLibs)) return false;
  if (typeof c.enableShellCompletion !== 'boolean') return false;
  if (typeof c.enableSandboxLsp !== 'boolean') return false;
  
  // Valid enum values
  if (!['none', '1password', 'vault'].includes(c.secretsProvider)) return false;
  if (!['python', 'typescript', 'javascript'].includes(c.primaryLanguage)) return false;
  
  return true;
}
