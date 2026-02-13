import type { SandPusherConfig, GeneratedCommand, GeneratedFile, KnowledgeMode } from '../types.js';
import { getMcpServerById, getCliAgentById, getAllRequiredEnv } from '../registry/index.js';

/**
 * Generate the Daytona sandbox create command
 */
export function generateDaytonaCreateCommand(
  config: SandPusherConfig,
  envVars: Map<string, string>
): GeneratedCommand {
  const envArgs: string[] = [];
  
  // Add all environment variables
  for (const [key, value] of envVars) {
    envArgs.push(`-e ${key}="${value}"`);
  }

  // Calculate network allowlist from MCP servers and other services
  const networkUrls = new Set<string>();
  
  for (const mcpId of config.mcpServers) {
    const server = getMcpServerById(mcpId);
    if (server?.apiDocsUrl) {
      try {
        const url = new URL(server.apiDocsUrl);
        networkUrls.add(url.hostname);
      } catch {
        // Skip invalid URLs
      }
    }
  }

  // Add known API domains
  networkUrls.add('api.openai.com');
  networkUrls.add('api.anthropic.com');
  networkUrls.add('api.github.com');
  networkUrls.add('api.exa.ai');
  networkUrls.add('api.huggingface.co');

  const networkAllowlist = Array.from(networkUrls).join(',');

  const command = [
    'daytona sandbox create \\',
    envArgs.length > 0 ? envArgs.join(' \\\n  ') + ' \\' : '',
    '-c .sandpush \\',
    networkAllowlist ? `--network-allowlist "${networkAllowlist}"` : '',
  ].filter(Boolean).join('\n  ');

  return {
    id: 'step-1-daytona-create',
    label: 'Step 1 – Create Daytona Sandbox',
    description: 'Create the sandbox with all required environment variables and network access',
    shellSnippet: command.trim(),
  };
}

/**
 * Generate GitHub clone command
 */
export function generateGitHubCloneCommand(
  config: SandPusherConfig
): GeneratedCommand | null {
  if (!config.githubRepo) {
    return null;
  }

  return {
    id: 'step-2-github-clone',
    label: 'Step 2 – Clone GitHub Repository',
    description: `Clone ${config.githubRepo.fullName} into the sandbox`,
    shellSnippet: `gh repo clone ${config.githubRepo.owner}/${config.githubRepo.name}`,
  };
}

/**
 * Generate CLI agents install commands
 */
export function generateCliAgentsInstallCommands(
  config: SandPusherConfig
): GeneratedCommand {
  const installCommands: string[] = [];

  for (const agentConfig of config.cliAgents) {
    const agent = getCliAgentById(agentConfig.id);
    if (agent) {
      // Use Linux commands as default (can be made platform-aware)
      installCommands.push(...agent.installCommands.linux);
    }
  }

  return {
    id: 'step-3-install-cli-agents',
    label: 'Step 3 – Install CLI Agents',
    description: 'Install selected CLI agents and tools',
    shellSnippet: installCommands.length > 0 
      ? installCommands.join('\n') 
      : '# No CLI agents selected',
  };
}

/**
 * Generate bootstrap shell script
 */
export function generateBootstrapScript(
  config: SandPusherConfig
): GeneratedFile {
  const lines: string[] = [
    '#!/bin/bash',
    '# Sand Pusher Bootstrap Script',
    '# This script sets up shell completions and other tools',
    '',
  ];

  // GitHub completion
  if (config.enableShellCompletion) {
    lines.push('# GitHub CLI completion');
    lines.push('gh completion -s bash > ~/.gh-completion.bash');
    lines.push('echo "source ~/.gh-completion.bash" >> ~/.bashrc');
    lines.push('');
  }

  // Daytona completion
  if (config.enableShellCompletion) {
    lines.push('# Daytona CLI completion');
    lines.push('daytona completion bash >> ~/.bashrc 2>/dev/null || true');
    lines.push('');
  }

  // Update packages
  lines.push('# Update package lists');
  lines.push('sudo apt-get update -qq');
  lines.push('');

  // Common tools
  lines.push('# Install common development tools');
  lines.push('sudo apt-get install -y -qq curl wget git build-essential');

  return {
    path: '.sandpush/bootstrap.sh',
    content: lines.join('\n'),
  };
}

/**
 * Generate LSP installation commands
 */
export function generateLspCommands(
  config: SandPusherConfig
): GeneratedCommand {
  const commands: string[] = [];

  if (config.enableSandboxLsp) {
    switch (config.primaryLanguage) {
      case 'python':
        commands.push('pip install python-lsp-server[all]');
        commands.push('pip install pyright');
        break;
      case 'typescript':
      case 'javascript':
        commands.push('npm install -g typescript typescript-language-server');
        commands.push('npm install -g pyright')  // For Python in TypeScript projects
        break;
    }
  }

  return {
    id: 'step-5-install-lsp',
    label: 'Step 5 – Install Language Server',
    description: config.enableSandboxLsp 
      ? `Install ${config.primaryLanguage} language server`
      : 'LSP installation disabled',
    shellSnippet: commands.length > 0 ? commands.join('\n') : '# LSP not enabled',
  };
}

/**
 * Generate environment variables with appropriate values based on secrets provider
 */
export function generateEnvVars(
  config: SandPusherConfig,
  requiredEnv: string[]
): Map<string, string> {
  const envVars = new Map<string, string>();

  if (config.secretsProvider === 'none') {
    // Use placeholder values
    for (const env of requiredEnv) {
      envVars.set(env, `PASTE_YOUR_${env}_HERE`);
    }
  } else if (config.secretsProvider === '1password' && config.onePasswordConfig) {
    // Use 1Password references
    for (const env of requiredEnv) {
      const ref = config.onePasswordConfig.perServiceReferences[env];
      if (ref) {
        envVars.set(env, ref);
      } else {
        envVars.set(env, `op://Sandbox Vault/${env}/placeholder`);
      }
    }
    // Add service account token
    envVars.set(
      'OP_SERVICE_ACCOUNT_TOKEN',
      config.onePasswordConfig.serviceAccountToken || 'PASTE_1PASSWORD_SERVICE_ACCOUNT_TOKEN_HERE'
    );
  } else if (config.secretsProvider === 'vault' && config.vaultConfig) {
    // Vault placeholders
    for (const env of requiredEnv) {
      envVars.set(env, `vault:${config.vaultConfig.path}/${env}`);
    }
  }

  return envVars;
}
