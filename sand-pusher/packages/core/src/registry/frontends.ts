import { RegistryEntry } from '../types.js';

export const FRONTENDS: RegistryEntry[] = [
  {
    id: 'nextjs',
    displayName: 'Next.js',
    requiredEnv: [],
    apiDocsUrl: 'https://nextjs.org/docs',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'react',
    displayName: 'React',
    requiredEnv: [],
    apiDocsUrl: 'https://react.dev/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'vue',
    displayName: 'Vue.js',
    requiredEnv: [],
    apiDocsUrl: 'https://vuejs.org/guide/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'svelte',
    displayName: 'Svelte',
    requiredEnv: [],
    apiDocsUrl: 'https://svelte.dev/docs/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'astro',
    displayName: 'Astro',
    requiredEnv: [],
    apiDocsUrl: 'https://docs.astro.build/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'nuxt',
    displayName: 'Nuxt.js',
    requiredEnv: [],
    apiDocsUrl: 'https://nuxt.com/docs/',
    defaultKnowledgeMode: 'rule',
  },
];

export function getFrontendById(id: string): RegistryEntry | undefined {
  return FRONTENDS.find(f => f.id === id);
}

export function getAllFrontendIds(): string[] {
  return FRONTENDS.map(f => f.id);
}
