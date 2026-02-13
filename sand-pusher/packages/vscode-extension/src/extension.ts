import * as vscode from 'vscode';
import {
  generateArtifacts,
  createDefaultConfig,
  MCP_SERVERS,
  CLI_AGENTS,
  AI_FRAMEWORKS,
  FRONTENDS,
  DATABASES,
  UI_LIBS,
} from '@sand-pusher/core';
import type { SandPusherConfig, GeneratedArtifacts } from '@sand-pusher/core';

let panel: vscode.WebviewPanel | undefined;

export function activate(context: vscode.ExtensionContext) {
  // Register command to open panel
  const openPanelCommand = vscode.commands.registerCommand('sandPusher.openPanel', () => {
    createWebviewPanel(context);
  });

  // Register view
  const view = vscode.window.registerWebviewViewProvider('sandPusherView', {
    resolveWebviewView(webviewView: vscode.WebviewView) {
      webviewView.webview.options = {
        enableScripts: true,
      };
      webviewView.webview.html = getWebviewHtml();
    },
  });

  context.subscriptions.push(openPanelCommand, view);
}

function createWebviewPanel(context: vscode.ExtensionContext) {
  if (panel) {
    panel.reveal(vscode.ViewColumn.One);
    return;
  }

  panel = vscode.window.createWebviewPanel(
    'sandPusher',
    'Sand Pusher',
    vscode.ViewColumn.One,
    {
      enableScripts: true,
      retainContextWhenHidden: true,
    }
  );

  panel.webview.html = getWebviewHtml();

  panel.webview.onDidReceiveMessage(async (message) => {
    switch (message.type) {
      case 'generate':
        const config: SandPusherConfig = message.payload;
        const artifacts = generateArtifacts(config);
        panel?.webview.postMessage({ type: 'generated', payload: artifacts });
        break;
      case 'saveFiles':
        await saveFilesToWorkspace(message.payload.files);
        break;
      default:
        console.error('Unknown message type:', message.type);
    }
  });

  panel.onDidDispose(() => {
    panel = undefined;
  });
}

async function saveFilesToWorkspace(files: { path: string; content: string }[]) {
  const workspaceFolders = vscode.workspace.workspaceFolders;
  if (!workspaceFolders || workspaceFolders.length === 0) {
    vscode.window.showErrorMessage('No workspace folder open');
    return;
  }

  const rootPath = workspaceFolders[0].uri.fsPath;
  const fs = require('fs');
  const path = require('path');

  for (const file of files) {
    const fullPath = path.join(rootPath, file.path);
    const dir = path.dirname(fullPath);
    
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(fullPath, file.content);
  }

  vscode.window.showInformationMessage(`Saved ${files.length} files to workspace`);
}

function getWebviewHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sand Pusher</title>
  <style>
    :root {
      --bg-primary: #050508;
      --bg-secondary: #0b0f17;
      --accent-primary: #ff2ef0;
      --accent-secondary: #00e0ff;
      --text-primary: #e0e0e0;
      --text-muted: #a0a4b0;
      --border-color: rgba(255, 255, 255, 0.15);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: var(--vscode-editor-font-family, monospace);
      background: var(--bg-primary);
      color: var(--text-primary);
      padding: 16px;
      font-size: 13px;
    }

    h1 {
      font-size: 20px;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: var(--accent-primary);
      margin-bottom: 20px;
      text-align: center;
    }

    h2 {
      font-size: 14px;
      color: var(--accent-secondary);
      margin: 16px 0 8px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .section {
      background: var(--bg-secondary);
      border: 1px solid var(--border-color);
      border-radius: 4px;
      padding: 12px;
      margin-bottom: 12px;
    }

    label {
      display: block;
      margin-bottom: 4px;
      color: var(--text-muted);
      font-size: 12px;
    }

    input, select {
      width: 100%;
      padding: 8px;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      border-radius: 4px;
      font-family: inherit;
      font-size: 13px;
    }

    input:focus, select:focus {
      outline: none;
      border-color: var(--accent-secondary);
    }

    .checkbox-group {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .checkbox-item {
      display: flex;
      align-items: center;
      gap: 4px;
      background: var(--bg-primary);
      padding: 4px 8px;
      border-radius: 4px;
      border: 1px solid var(--border-color);
      cursor: pointer;
    }

    .checkbox-item.checked {
      border-color: var(--accent-primary);
      background: rgba(255, 46, 240, 0.1);
    }

    .checkbox-item input {
      width: auto;
    }

    button.primary {
      width: 100%;
      padding: 12px;
      background: var(--accent-primary);
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 14px;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 1px;
      cursor: pointer;
      margin-top: 16px;
    }

    button.primary:hover {
      background: #d926c8;
    }

    .steps {
      margin-top: 20px;
    }

    .step {
      background: var(--bg-secondary);
      border: 1px solid var(--border-color);
      border-radius: 4px;
      margin-bottom: 12px;
      overflow: hidden;
    }

    .step-header {
      background: rgba(0, 224, 255, 0.1);
      padding: 8px 12px;
      font-weight: bold;
      color: var(--accent-secondary);
      border-bottom: 1px solid var(--border-color);
    }

    .step-content {
      padding: 12px;
    }

    .step-code {
      background: var(--bg-primary);
      padding: 8px;
      font-family: monospace;
      font-size: 12px;
      white-space: pre-wrap;
      word-break: break-all;
      border-radius: 4px;
      margin-top: 8px;
    }

    .step-actions {
      display: flex;
      gap: 8px;
      margin-top: 8px;
    }

    button.secondary {
      padding: 6px 12px;
      background: transparent;
      border: 1px solid var(--accent-secondary);
      color: var(--accent-secondary);
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    }

    button.secondary:hover {
      background: rgba(0, 224, 255, 0.1);
    }
  </style>
</head>
<body>
  <h1>⬡ Sand Pusher</h1>

  <form id="configForm">
    <div class="section">
      <h2>📦 Repository</h2>
      <label>GitHub Repository (owner/name)</label>
      <input type="text" id="githubRepo" placeholder="e.g., owner/repo">
    </div>

    <div class="section">
      <h2>🔌 MCP Servers</h2>
      <div class="checkbox-group" id="mcpServers"></div>
    </div>

    <div class="section">
      <h2>🤖 CLI Agents</h2>
      <div class="checkbox-group" id="cliAgents"></div>
    </div>

    <div class="section">
      <h2>🧠 AI Frameworks</h2>
      <div class="checkbox-group" id="aiFrameworks"></div>
    </div>

    <div class="section">
      <h2>🎨 Frontend</h2>
      <select id="frontend">
        <option value="">None</option>
      </select>
    </div>

    <div class="section">
      <h2>🗄️ Database</h2>
      <select id="database">
        <option value="">None</option>
      </select>
    </div>

    <div class="section">
      <h2>✨ UI Libraries</h2>
      <div class="checkbox-group" id="uiLibs"></div>
    </div>

    <div class="section">
      <h2>🔐 Secrets</h2>
      <select id="secretsProvider">
        <option value="none">None (placeholders)</option>
        <option value="1password">1Password</option>
        <option value="vault">Vault (preview)</option>
      </select>
    </div>

    <div class="section">
      <h2>⚡ Developer Experience</h2>
      <div class="checkbox-item">
        <input type="checkbox" id="shellCompletion" checked>
        <label style="margin:0">Enable Shell Completion</label>
      </div>
      <div class="checkbox-item">
        <input type="checkbox" id="sandboxLsp" checked>
        <label style="margin:0">Enable Sandbox LSP</label>
      </div>
      <label style="margin-top:8px">Primary Language</label>
      <select id="primaryLanguage">
        <option value="typescript">TypeScript</option>
        <option value="python">Python</option>
        <option value="javascript">JavaScript</option>
      </select>
    </div>

    <button type="submit" class="primary">Generate Steps</button>
  </form>

  <div id="stepsContainer" class="steps"></div>

  <script>
    const mcpServers = ${JSON.stringify(MCP_SERVERS.map(s => s.id))};
    const cliAgents = ${JSON.stringify(CLI_AGENTS.map(a => a.id))};
    const aiFrameworks = ${JSON.stringify(AI_FRAMEWORKS.map(f => f.id))};
    const frontends = ${JSON.stringify(FRONTENDS.map(f => ({ id: f.id, name: f.displayName })))};
    const databases = ${JSON.stringify(DATABASES.map(d => ({ id: d.id, name: d.displayName })))};
    const uiLibs = ${JSON.stringify(UI_LIBS.map(u => u.id))};

    // Initialize checkboxes
    function initCheckboxGroup(containerId, items) {
      const container = document.getElementById(containerId);
      items.forEach(item => {
        const label = document.createElement('label');
        label.className = 'checkbox-item';
        label.innerHTML = \`<input type="checkbox" value="\${item}"> \${item}\`;
        container.appendChild(label);
      });
    }

    initCheckboxGroup('mcpServers', mcpServers);
    initCheckboxGroup('cliAgents', cliAgents);
    initCheckboxGroup('aiFrameworks', aiFrameworks);
    initCheckboxGroup('uiLibs', uiLibs);

    // Initialize selects
    const frontendSelect = document.getElementById('frontend');
    frontends.forEach(f => {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = f.name;
      frontendSelect.appendChild(opt);
    });

    const dbSelect = document.getElementById('database');
    databases.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = d.name;
      dbSelect.appendChild(opt);
    });

    // Handle form submit
    document.getElementById('configForm').addEventListener('submit', async (e) => {
      e.preventDefault();

      function getCheckedValues(containerId) {
        const container = document.getElementById(containerId);
        return Array.from(container.querySelectorAll('input:checked')).map(i => i.value);
      }

      const githubRepo = document.getElementById('githubRepo').value;
      const config = {
        outputTarget: 'daytona',
        githubRepo: githubRepo ? { owner: '', name: '', fullName: githubRepo } : null,
        mcpServers: getCheckedValues('mcpServers'),
        cliAgents: getCheckedValues('cliAgents').map(id => ({ id, provider: 'openai' })),
        aiFrameworks: getCheckedValues('aiFrameworks'),
        frontend: document.getElementById('frontend').value || null,
        database: document.getElementById('database').value || null,
        uiLibs: getCheckedValues('uiLibs'),
        secretsProvider: document.getElementById('secretsProvider').value,
        knowledgeModePerService: {},
        enableShellCompletion: document.getElementById('shellCompletion').checked,
        enableSandboxLsp: document.getElementById('sandboxLsp').checked,
        primaryLanguage: document.getElementById('primaryLanguage').value,
      };

      // If github repo is set, parse owner/name
      if (config.githubRepo && githubRepo.includes('/')) {
        const [owner, name] = githubRepo.split('/');
        config.githubRepo = { owner, name, fullName: githubRepo };
      }

      const vscode = acquireVsCodeApi();
      vscode.postMessage({ type: 'generate', payload: config });
    });

    // Handle messages from extension
    window.addEventListener('message', (event) => {
      const message = event.data;
      if (message.type === 'generated') {
        displaySteps(message.payload);
      }
    });

    function displaySteps(artifacts) {
      const container = document.getElementById('stepsContainer');
      container.innerHTML = '<h2>📋 Generated Steps</h2>';

      artifacts.commands.forEach((cmd, index) => {
        const step = document.createElement('div');
        step.className = 'step';
        step.innerHTML = \`
          <div class="step-header">\${cmd.label}</div>
          <div class="step-content">
            \${cmd.description ? \`<p>\${cmd.description}</p>\` : ''}
            <div class="step-code">\${cmd.shellSnippet}</div>
            <div class="step-actions">
              <button class="secondary" onclick="copyToClipboard(this, '\${escapeHtml(cmd.shellSnippet)}')">Copy Command</button>
            </div>
          </div>
        \`;
        container.appendChild(step);
      });

      // Add save files button
      if (artifacts.files.length > 0) {
        const saveBtn = document.createElement('button');
        saveBtn.className = 'primary';
        saveBtn.textContent = 'Save All Files to Workspace';
        saveBtn.onclick = () => {
          const vscode = acquireVsCodeApi();
          vscode.postMessage({ type: 'saveFiles', payload: { files: artifacts.files } });
        };
        container.appendChild(saveBtn);
      }
    }

    function escapeHtml(text) {
      return text.replace(/'/g, "\\'").replace(/\\n/g, '\\\\n');
    }

    function copyToClipboard(button, text) {
      navigator.clipboard.writeText(text).then(() => {
        const original = button.textContent;
        button.textContent = 'Copied!';
        setTimeout(() => button.textContent = original, 1500);
      });
    }
  </script>
</body>
</html>`;
}
