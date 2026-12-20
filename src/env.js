import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: { description: 'The database connection string.' },
	DATABASE_AUTH_TOKEN: {
		description: 'The database authentication token.',
		schema: (value) => value
	},
	SUPER_ADMIN_EMAIL: {
		description: 'The initial super-admin email.',
		schema: (value) => value
	},
	SUPER_ADMIN_PASSWORD: {
		description: 'The initial super-admin password.',
		schema: (value) => value
	}
});
