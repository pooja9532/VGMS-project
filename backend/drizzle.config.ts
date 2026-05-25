import type { Config } from 'drizzle-kit';

export default {
  schema: './src/database/schema.ts',
  out: './drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_yqY0Qv7akWnj@ep-dawn-hat-aoeakaww-pooler.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require',
  },
} satisfies Config;
