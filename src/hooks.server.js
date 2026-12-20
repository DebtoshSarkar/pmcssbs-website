import { db, ensureDb } from "#lib/server/db/index.js";
import { getSessionUser, sessionCookieName } from "#lib/server/auth.js";
import { initSuperAdminFromEnv, isSuperAdminConfigured, getSuperAdminCredentials } from "#lib/server/auth.js";

export async function handle({ event, resolve }) {
	await ensureDb();
	initSuperAdminFromEnv();

	// If super admin is configured via .env and no users exist, create it immediately.
	if (isSuperAdminConfigured() && (await ensureDb())) {
		const rows = await db.select().from(users).limit(1);
		if (rows.length === 0) {
			const [created] = await db
				.insert(users)
				.values({
					name: "Super Admin",
					email: getSuperAdminCredentials().email,
					role: "super-admin",
					passwordHash: getSuperAdminCredentials().passwordHash,
					active: true,
					totpEnabled: false
				})
				.returning();
			console.log("[auth] Super admin auto-created from .env:", created.email);
		}
	}

	const token = event.cookies.get(sessionCookieName());
	event.locals.user = token ? await getSessionUser(token) : null;
	return resolve(event);
}
