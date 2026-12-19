
import { defineConfig } from 'drizzle-kit';

const databaseUrl =
    process.env.TURSO_DATABASE_URL ||
    process.env.DATABASE_URL;

if (!databaseUrl) {
    throw new Error(
        'Neither DATABASE_URL nor TURSO_DATABASE_URL is set'
    );
}

export default defineConfig({
    schema: './src/lib/server/db/schema.js',
    dialect: 'sqlite',
    dbCredentials: {
        url: databaseUrl,
        authToken:
            process.env.TURSO_AUTH_TOKEN ||
            process.env.DATABASE_AUTH_TOKEN
    },
    verbose: true,
    strict: true
});
