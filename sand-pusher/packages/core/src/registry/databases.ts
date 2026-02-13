import { RegistryEntry } from '../types.js';

export const DATABASES: RegistryEntry[] = [
  {
    id: 'postgresql',
    displayName: 'PostgreSQL',
    requiredEnv: ['DATABASE_URL'],
    apiDocsUrl: 'https://www.postgresql.org/docs/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'mysql',
    displayName: 'MySQL',
    requiredEnv: ['DATABASE_URL'],
    apiDocsUrl: 'https://dev.mysql.com/doc/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'mongodb',
    displayName: 'MongoDB',
    requiredEnv: ['MONGODB_URI'],
    apiDocsUrl: 'https://www.mongodb.com/docs/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'redis',
    displayName: 'Redis',
    requiredEnv: ['REDIS_URL'],
    apiDocsUrl: 'https://redis.io/docs/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'sqlite',
    displayName: 'SQLite',
    requiredEnv: [],
    apiDocsUrl: 'https://www.sqlite.org/docs.html',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'supabase',
    displayName: 'Supabase',
    requiredEnv: ['SUPABASE_URL', 'SUPABASE_ANON_KEY'],
    apiDocsUrl: 'https://supabase.com/docs',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'prisma',
    displayName: 'Prisma (ORM)',
    requiredEnv: ['DATABASE_URL'],
    apiDocsUrl: 'https://www.prisma.io/docs/',
    defaultKnowledgeMode: 'rule',
  },
  {
    id: 'drizzle',
    displayName: 'Drizzle ORM',
    requiredEnv: ['DATABASE_URL'],
    apiDocsUrl: 'https://orm.drizzle.team/docs/',
    defaultKnowledgeMode: 'rule',
  },
];

export function getDatabaseById(id: string): RegistryEntry | undefined {
  return DATABASES.find(d => d.id === id);
}

export function getAllDatabaseIds(): string[] {
  return DATABASES.map(d => d.id);
}
