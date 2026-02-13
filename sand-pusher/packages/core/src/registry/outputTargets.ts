import { RegistryEntry } from '../types.js';

export const OUTPUT_TARGETS: RegistryEntry[] = [
  {
    id: 'daytona',
    displayName: 'Daytona',
    requiredEnv: ['DAYTONA_API_KEY'],
    apiDocsUrl: 'https://www.daytona.io/docs',
    defaultKnowledgeMode: 'rule',
  },
];

export function getOutputTargetById(id: string): RegistryEntry | undefined {
  return OUTPUT_TARGETS.find(t => t.id === id);
}

export function getAllOutputTargetIds(): string[] {
  return OUTPUT_TARGETS.map(t => t.id);
}
