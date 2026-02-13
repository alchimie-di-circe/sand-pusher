#!/usr/bin/env node

import { Command } from 'clipanion';
import { run } from 'clipanion';

import { InitCommand } from './commands/init.js';

class SandPusherCLI extends Command {
  static paths = [[`init`]];

  static usage = {
    description: 'Initialize a Sand Pusher development environment',
    examples: [
      ['Start interactive wizard', 'sand-pusher init'],
      ['Use config file', 'sand-pusher init --config .sandpush/config.json'],
      ['Write output files', 'sand-pusher init --write-md --write-json'],
    ],
  };
}

async function main() {
  const cli = Command.from(SandPusherCLI);
  cli.add(InitCommand);

  await cli.run();
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
