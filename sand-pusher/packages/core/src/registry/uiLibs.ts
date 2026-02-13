import { RegistryEntry } from '../types.js';

export const UI_LIBS: RegistryEntry[] = [
  {
    id: 'tailwind',
    displayName: 'Tailwind CSS',
    requiredEnv: [],
    apiDocsUrl: 'https://tailwindcss.com/docs/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'shadcn-ui',
    displayName: 'shadcn/ui',
    requiredEnv: [],
    apiDocsUrl: 'https://ui.shadcn.com/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'radix-ui',
    displayName: 'Radix UI',
    requiredEnv: [],
    apiDocsUrl: 'https://www.radix-ui.com/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'headlessui',
    displayName: 'Headless UI',
    requiredEnv: [],
    apiDocsUrl: 'https://headlessui.com/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'framer-motion',
    displayName: 'Framer Motion',
    requiredEnv: [],
    apiDocsUrl: 'https://www.framer.com/motion/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'styled-components',
    displayName: 'Styled Components',
    requiredEnv: [],
    apiDocsUrl: 'https://styled-components.com/docs/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'emotion',
    displayName: 'Emotion',
    requiredEnv: [],
    apiDocsUrl: 'https://emotion.sh/docs/introduction',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'chakra-ui',
    displayName: 'Chakra UI',
    requiredEnv: [],
    apiDocsUrl: 'https://www.chakra-ui.com/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'material-ui',
    displayName: 'Material UI',
    requiredEnv: [],
    apiDocsUrl: 'https://mui.com/material-ui/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'antd',
    displayName: 'Ant Design',
    requiredEnv: [],
    apiDocsUrl: 'https://ant.design/components/overview/',
    defaultKnowledgeMode: 'rule',
  },
];

export function getUiLibById(id: string): RegistryEntry | undefined {
  return UI_LIBS.find(u => u.id === id);
}

export function getAllUiLibIds(): string[] {
  return UI_LIBS.map(u => u.id);
}
