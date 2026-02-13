import { RegistryEntry } from '../types.js';

export const AI_FRAMEWORKS: RegistryEntry[] = [
  {
    id: 'langchain',
    displayName: 'LangChain',
    requiredEnv: ['OPENAI_API_KEY'],
    apiDocsUrl: 'https://python.langchain.com/docs/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'llamaindex',
    displayName: 'LlamaIndex',
    requiredEnv: ['OPENAI_API_KEY'],
    apiDocsUrl: 'https://docs.llamaindex.ai/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'autogen',
    displayName: 'AutoGen',
    requiredEnv: ['OPENAI_API_KEY'],
    apiDocsUrl: 'https://microsoft.github.io/autogen/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'crewai',
    displayName: 'CrewAI',
    requiredEnv: ['OPENAI_API_KEY'],
    apiDocsUrl: 'https://docs.crewai.com/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'semantic-kernel',
    displayName: 'Semantic Kernel',
    requiredEnv: ['OPENAI_API_KEY'],
    apiDocsUrl: 'https://learn.microsoft.com/en-us/semantic-kernel/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'huggingface',
    displayName: 'Hugging Face Transformers',
    requiredEnv: ['HF_TOKEN'],
    apiDocsUrl: 'https://huggingface.co/docs/transformers/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'pytorch',
    displayName: 'PyTorch',
    requiredEnv: [],
    apiDocsUrl: 'https://pytorch.org/docs/',
    defaultKnowledgeMode: 'skill',
  },
  {
    id: 'tensorflow',
    displayName: 'TensorFlow',
    requiredEnv: [],
    apiDocsUrl: 'https://www.tensorflow.org/guide',
    defaultKnowledgeMode: 'skill',
  },
];

export function getAiFrameworkById(id: string): RegistryEntry | undefined {
  return AI_FRAMEWORKS.find(f => f.id === id);
}

export function getAllAiFrameworkIds(): string[] {
  return AI_FRAMEWORKS.map(f => f.id);
}
