import { json, fail } from "@sveltejs/kit";
import { db } from "#lib/server/db/index.js";
import { users } from "#lib/server/db/schema.js";
import { eq } from "drizzle-orm";
import { verifyPassword, verifyTotp, createSession, getSessionUser, sessionCookieName, initSuperAdminFromEnv, isSuperAdminConfigured, getSuperAdminCredentials } from "#lib/server/auth.js";

export const load = async ({ locals }) => {
	// Initialize super admin from .env if configured
	initSuperAdminFromEnv();
	
	// Return user data including totpEnabled for the component
	return {
		user: locals.user,
		totpEnabled: locals.user?.totpEnabled ?? false
	};
};

export const actions = {
	default: async ({ request, cookies, url, locals }) => {
		const form = await request.formData();
		const email = String(form.get("email") || "").trim().toLowerCase();
		const password = String(form.get("password") || "");
		const totpCode = String(form.get("totpCode") || "").trim();

		if (!email || !password) {
			return fail(400, { error: "missing", email });
		}

		// If super admin is configured via .env and no user logged in yet, create it.
		if (isSuperAdminConfigured() && !locals.user) {
			const creds = getSuperAdminCredentials();
			const [created] = await db
				.insert(users)
				.values({
					name: "Super Admin",
					email: creds.email,
					role: "super-admin",
					passwordHash: creds.passwordHash,
					active: true,
					totpEnabled: false
				})
				.returning();
			console.log("[auth] Super admin auto-created from .env:", created.email);
			const session = await createSession(created.id);
			cookies.set(sessionCookieName, session.id, { path: "/" });
			throw redirect(303, "/admin");
		}

		const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
		const user = rows[0];
		if (!user || !user.active) {
			return fail(400, { error: "invalid", email });
		}

		// Password check
		const pwOk = await verifyPassword(password, user.passwordHash);
		if (!pwOk) {
			return fail(400, { error: "invalid", email });
		}

		// TOTP check if enabled
		if (user.totpEnabled && !totpCode) {
			return fail(400, { error: "totp_required" });
		}
		if (user.totpEnabled && totpCode && !verifyTotp(user.totpSecret ?? "", totpCode)) {
			return fail(400, { error: "totp_invalid" });
		}

		// Log in
		const session = await createSession(user.id);
		cookies.set(sessionCookieName, session.id, { path: "/" });
		throw redirect(303, url.searchParams.get("returnTo") || "/admin");
	}
};
