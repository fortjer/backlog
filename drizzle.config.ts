import type { Config } from 'drizzle-kit';
import { loadEnv } from 'vite';

const env = loadEnv('', process.cwd(), '');

export default {
  schema: './src/lib/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: env.DATABASE_URL,
  },
} satisfies Config;