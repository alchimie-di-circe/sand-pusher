import { Command } from 'clipanion';
import { MultiSelect, Input, Confirm, Select } from 'enquirer';
import chalk from 'chalk';
import boxen from 'boxen';
import {
  SandPusherConfig,
  generateArtifacts,
  createDefaultConfig,
  validateConfig,
  MCP_SERVERS,
  CLI_AGENTS,
  AI_FRAMEWORKS,
  FRONTENDS,
  DATABASES,
  UI_LIBS,
} from '@sand-pusher/core';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

export class InitCommand extends Command {
  static paths = [[`init`]];

  static usage = {
    description: 'Start the interactive wizard to configure your Sand Pusher environment',
  };

  // Options
  config = Command.Option(`--config <path>`, { description: 'Path to config JSON file' });
  writeMd = Command.Boolean(`--write-md`, { description: 'Write SKILL/RULE files' });
  writeJson = Command.Boolean(`--write-json`, { description: 'Write MCP config files' });
  writeBootstrap = Command.Boolean(`--write-bootstrap`, { description: 'Write bootstrap script' });
  nonInteractive = Command.Boolean(`--non-interactive`, { description: 'Use config file instead of wizard' });

  async execute() {
    console.clear();
    this.printHeader();

    let config: SandPusherConfig;

    if (this.nonInteractive && this.config) {
      // Load from config file
      config = await this.loadConfig(this.config);
    } else {
      // Run wizard
      config = await this.runWizard();
    }

    // Generate artifacts
    const artifacts = generateArtifacts(config);

    // Display results
    this.displayCommands(artifacts.commands);

    // Write files if requested
    if (this.writeMd || this.writeJson || this.writeBootstrap) {
      await this.writeFiles(artifacts.files, config);
    }
  }

  printHeader() {
    const header = boxen(
      chalk.cyan.bold('SAND PUSHER') + '\n' + chalk.gray('Development Environment Generator'),
      {
        padding: 1,
        margin: 0,
        borderStyle: 'round',
        borderColor: 'cyan',
        title: '⬡',
      }
    );
    console.log(header);
    console.log();
  }

  async runWizard(): Promise<SandPusherConfig> {
    const config = createDefaultConfig();

    // Step 1: GitHub Repo
    console.log(chalk.cyan('\n📦 Step 1: GitHub Repository'));
    const repoInput = new Input({
      message: 'Enter GitHub repo (owner/name) or press Enter to skip:',
      initial: '',
    });
    const repoAnswer = await repoInput.run();
    if (repoAnswer && repoAnswer.includes('/')) {
      const [owner, name] = repoAnswer.split('/');
      config.githubRepo = { owner, name, fullName: repoAnswer };
    }

    // Step 2: MCP Servers
    console.log(chalk.cyan('\n🔌 Step 2: MCP Servers'));
    const mcpSelect = new MultiSelect({
      message: 'Select MCP servers to configure:',
      choices: MCP_SERVERS.map(s => ({ name: s.id, message: s.displayName })),
      initial: [],
    });
    config.mcpServers = await mcpSelect.run();

    // Step 3: CLI Agents
    console.log(chalk.cyan('\n🤖 Step 3: CLI Agents'));
    const agentSelect = new MultiSelect({
      message: 'Select CLI agents to install:',
      choices: CLI_AGENTS.map(a => ({ name: a.id, message: a.displayName })),
      initial: [],
    });
    const selectedAgents = await agentSelect.run();

    // For each selected agent, ask for provider
    for (const agentId of selectedAgents) {
      const providerSelect = new Select({
        message: `Select provider for ${agentId}:`,
        choices: ['openai', 'anthropic', 'web-login', 'azure-openai', 'google'],
        initial: 0,
      });
      const provider = await providerSelect.run();
      config.cliAgents.push({ id: agentId, provider });
    }

    // Step 4: AI Frameworks
    console.log(chalk.cyan('\n🧠 Step 4: AI Frameworks'));
    const frameworkSelect = new MultiSelect({
      message: 'Select AI frameworks:',
      choices: AI_FRAMEWORKS.map(f => ({ name: f.id, message: f.displayName })),
      initial: [],
    });
    config.aiFrameworks = await frameworkSelect.run();

    // Step 5: Frontend
    console.log(chalk.cyan('\n🎨 Step 5: Frontend'));
    const frontendSelect = new Select({
      message: 'Select frontend framework (or none):',
      choices: [{ name: '', message: 'None' }, ...FRONTENDS.map(f => ({ name: f.id, message: f.displayName }))],
      initial: 0,
    });
    config.frontend = await frontendSelect.run() || null;

    // Step 6: Database
    console.log(chalk.cyan('\n🗄️ Step 6: Database'));
    const dbSelect = new Select({
      message: 'Select database (or none):',
      choices: [{ name: '', message: 'None' }, ...DATABASES.map(d => ({ name: d.id, message: d.displayName }))],
      initial: 0,
    });
    config.database = await dbSelect.run() || null;

    // Step 7: UI Libs
    console.log(chalk.cyan('\n✨ Step 7: UI Libraries'));
    const uiSelect = new MultiSelect({
      message: 'Select UI libraries:',
      choices: UI_LIBS.map(u => ({ name: u.id, message: u.displayName })),
      initial: [],
    });
    config.uiLibs = await uiSelect.run();

    // Step 8: Secrets Provider
    console.log(chalk.cyan('\n🔐 Step 8: Secrets Provider'));
    const secretsSelect = new Select({
      message: 'Select secrets provider:',
      choices: [
        { name: 'none', message: 'None (use placeholders)' },
        { name: '1password', message: '1Password' },
        { name: 'vault', message: 'Vault (preview)' },
      ],
      initial: 0,
    });
    config.secretsProvider = await secretsSelect.run();

    if (config.secretsProvider === '1password') {
      const tokenInput = new Input({
        message: '1Password service account token (or placeholder):',
        initial: 'PASTE_1PASSWORD_SERVICE_ACCOUNT_TOKEN_HERE',
      });
      config.onePasswordConfig = {
        serviceAccountToken: await tokenInput.run(),
        perServiceReferences: {},
      };
    }

    // Step 9: Knowledge Mode
    console.log(chalk.cyan('\n📚 Step 9: Knowledge Mode'));
    for (const mcpId of config.mcpServers) {
      const server = MCP_SERVERS.find(s => s.id === mcpId);
      const modeSelect = new Select({
        message: `Knowledge mode for ${server?.displayName || mcpId}:`,
        choices: [
          { name: 'auto', message: 'Auto (use default)' },
          { name: 'rule', message: 'Rule' },
          { name: 'skill', message: 'Skill' },
        ],
        initial: 0,
      });
      config.knowledgeModePerService[mcpId] = await modeSelect.run();
    }

    // Step 10: Dev Experience
    console.log(chalk.cyan('\n⚡ Step 10: Developer Experience'));
    const shellComplete = new Confirm({
      message: 'Enable shell completion?',
      initial: true,
    });
    config.enableShellCompletion = await shellComplete.run();

    const lspConfirm = new Confirm({
      message: 'Enable sandbox LSP?',
      initial: true,
    });
    config.enableSandboxLsp = await lspConfirm.run();

    const langSelect = new Select({
      message: 'Primary language:',
      choices: ['typescript', 'python', 'javascript'],
      initial: 0,
    });
    config.primaryLanguage = await langSelect.run();

    return config;
  }

  displayCommands(commands: { id: string; label: string; description?: string; shellSnippet: string }[]) {
    console.log(chalk.cyan('\n📋 Generated Steps:\n'));
    
    for (const cmd of commands) {
      const stepBox = boxen(
        chalk.white(cmd.shellSnippet),
        {
          padding: { top: 0, bottom: 0, left: 1, right: 1 },
          margin: { top: 0, bottom: 1, left: 0, right: 0 },
          borderStyle: 'round',
          borderColor: 'magenta',
          title: cmd.label,
        }
      );
      console.log(stepBox);
    }
  }

  async loadConfig(path: string): Promise<SandPusherConfig> {
    const { readFileSync } = await import('fs');
    try {
      const content = readFileSync(path, 'utf-8');
      const config = JSON.parse(content);
      if (!validateConfig(config)) {
        throw new Error('Invalid configuration');
      }
      return config;
    } catch (error) {
      console.error(chalk.red(`Failed to load config: ${error}`));
      process.exit(1);
    }
  }

  async writeFiles(files: { path: string; content: string }[], config: SandPusherConfig) {
    console.log(chalk.cyan('\n📁 Writing files...\n'));

    for (const file of files) {
      const dir = join(process.cwd(), file.path.replace('/.sandpush', ''));
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
      }
      const fullPath = join(process.cwd(), file.path);
      writeFileSync(fullPath, file.content);
      console.log(chalk.green(`✓ Created: ${file.path}`));
    }

    console.log(chalk.cyan('\n✅ All files written successfully!'));
  }
}
