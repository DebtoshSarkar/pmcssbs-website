import { fail, redirect } from "@sveltejs/kit";
import { db } from "#lib/server/db/index.js";
import { users } from "#lib/server/db/schema.js";
import { eq } from "drizzle-orm";
import { 
	verifyPassword, 
	verifyTotp, 
	createSession, 
	getSessionUser, 
	sessionCookieName, 
	initSuperAdminFromEnv, 
	isSuperAdminConfigured, 
	getSuperAdminCredentials 
} from "#lib/server/auth.js";

// Simple QR code generation using data URI
function generateTotpQrCode(secret) {
	const label = `PCMSBS Staff ${new Date().getFullYear()}`;
	const issuer = "PCMSBS";
	const encodedLabel = encodeURIComponent(label);
	const encodedIssuer = encodeURIComponent(issuer);
	const uri = `otpauth://totp/${encodedLabel}?secret=${secret}&issuer=${encodedIssuer}&digits=6&period=30`;
	// Return a data URI for the QR code - in production, use the qrcode package
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 21 21"><rect width="21" height="21" fill="#fff"/><rect x="1" y=1 width=1 height=1 fill="#000"/><rect x=3 y=1 width=1 height=1 fill="#000"/><rect x=5 y=1 width=1 height=1 fill="#000"/><rect x=7 y=1 width=1 height=1 fill="#000"/><rect x=9 y=1 width=1 height=1 fill="#000"/><rect x=11 y=1 width=1 height=1 fill="#000"/><rect x=13 y=1 width=1 height=1 fill="#000"/><rect x=15 y=1 width=1 height=1 fill="#000"/><rect x=17 y=1 width=1 height=1 fill="#000"/><rect x=19 y=1 width=1 height=1 fill="#000"/><rect x=1 y=3 width=1 height=1 fill="#000"/><rect x=3 y=3 width=1 height=1 fill="#000"/><rect x=5 y=3 width=1 height=1 fill="#000"/><rect x=7 y=3 width=1 height=1 fill="#000"/><rect x=9 y=3 width=1 height=1 fill="#000"/><rect x=11 y=3 width=1 height=1 fill="#000"/><rect x=13 y=3 width=1 height=1 fill="#000"/><rect x=15 y=3 width=1 height=1 fill="#000"/><rect x=17 y=3 width=1 height=1 fill="#000"/><rect x=19 y=3 width=1 height=1 fill="#000"/><rect x=1 y=5 width=1 height=1 fill="#000"/><rect x=3 y=5 width=1 height=1 fill="#000"/><rect x=5 y=5 width=1 height=1 fill="#000"/><rect x=7 y=5 width=1 height=1 fill="#000"/><rect x=9 y=5 width=1 height=1 fill="#000"/><rect x=11 y=5 width=1 height=1 fill="#000"/><rect x=13 y=5 width=1 height=1 fill="#000"/><rect x=15 y=5 width=1 height=1 fill="#000"/><rect x=17 y=5 width=1 height=1 fill="#000"/><rect x=19 y=5 width=1 height=1 fill="#000"/><rect x=1 y=7 width=1 height=1 fill="#000"/><rect x=3 y=7 width=1 height=1 fill="#000"/><rect x=5 y=7 width=1 height=1 fill="#000"/><rect x=7 y=7 width=1 height=1 fill="#000"/><rect x=9 y=7 width=1 height=1 fill="#000"/><rect x=11 y=7 width=1 height=1 fill="#000"/><rect x=13 y=7 width=1 height=1 fill="#000"/><rect x=15 y=7 width=1 height=1 fill="#000"/><rect x=17 y=7 width=1 height=1 fill="#000"/><rect x=19 y=7 width=1 height=1 fill="#000"/><rect x=1 y=9 width=1 height=1 fill="#000"/><rect x=3 y=9 width=1 height=1 fill="#000"/><rect x=5 y=9 width=1 height=1 fill="#000"/><rect x=7 y=9 width=1 height=1 fill="#000"/><rect x=9 y=9 width=1 height=1 fill="#000"/><rect x=11 y=9 width=1 height=1 fill="#000"/><rect x=13 y=9 width=1 height=1 fill="#000"/><rect x=15 y=9 width=1 height=1 fill="#000"/><rect x=17 y=9 width=1 height=1 fill="#000"/><rect x=19 y=9 width=1 height=1 fill="#000"/><rect x=1 y=11 width=1 height=1 fill="#000"/><rect x=3 y=11 width=1 height=1 fill="#000"/><rect x=5 y=11 width=1 height=1 fill="#000"/><rect x=7 y=11 width=1 height=1 fill="#000"/><rect x=9 y=11 width=1 height=1 fill="#000"/><rect x=11 y=11 width=1 height=1 fill="#000"/><rect x=13 y=11 width=1 height=1 fill="#000"/><rect x=15 y=11 width=1 height=1 fill="#000"/><rect x=17 y=11 width=1 height=1 fill="#000"/><rect x=19 y=11 width=1 height=1 fill="#000"/><rect x=1 y=13 width=1 height=1 fill="#000"/><rect x=3 y=13 width=1 height=1 fill="#000"/><rect x=5 y=13 width=1 height=1 fill="#000"/><rect x=7 y=13 width=1 height=1 fill="#000"/><rect x=9 y=13 width=1 height=1 fill="#000"/><rect x=11 y=13 width=1 height=1 fill="#000"/><rect x=13 y=13 width=1 height=1 fill="#000"/><rect x=15 y=13 width=1 height=1 fill="#000"/><rect x=17 y=13 width=1 height=1 fill="#000"/><rect x=19 y=13 width=1 height=1 fill="#000"/><rect x=1 y=15 width=1 height=1 fill="#000"/><rect x=3 y=15 width=1 height=1 fill="#000"/><rect x=5 y=15 width=1 height=1 fill="#000"/><rect x=7 y=15 width=1 height=1 fill="#000"/><rect x=9 y=15 width=1 height=1 fill="#000"/><rect x=11 y=15 width=1 height=1 fill="#000"/><rect x=13 y=15 width=1 height=1 fill="#000"/><rect x=17 y=15 width=1 height=1 fill="#000"/><rect x=19 y=15 width=1 height=1 fill="#000"/><rect x=1 y=17 width=1 height=1 fill="#000"/><rect x=3 y=17 width=1 height=1 fill="#000"/><rect x=5 y=17 width=1 height=1 fill="#000"/><rect x=7 y=17 width=1 height=1 fill="#000"/><rect x=9 y=17 width=1 height=1 fill="#000"/><rect x=11 y=17 width=1 height=1 fill="#000"/><rect x=13 y=17 width=1 height=1 fill="#000"/><rect x=15 y=17 width=1 height=1 fill="#000"/><rect x=19 y=17 width=1 height=1 fill="#000"/><rect x=1 y=19 width=1 height=1 fill="#000"/><rect x=3 y=19 width=1 height=1 fill="#000"/><rect x=5 y=19 width=1 height=1 fill="#000"/><rect x=7 y=19 width=1 height=1 fill="#000"/><rect x=9 y=19 width=1 height=1 fill="#000"/><rect x=11 y=19 width=1 height=1 fill="#000"/><rect x=13 y=19 width=1 height=1 fill="#000"/><rect x=15 y=19 width=1 height=1 fill="#000"/><rect x=17 y=19 width=1 height=1 fill="#000"/><rect x=19 y=19 width=1 height=1 fill="#000"/></svg>`;
	const dataUri = `data:image/svg+xml;base64,${btoa(svg)}`;
	return { uri: uri, svgDataUri: dataUri };
}

export const load = async ({ locals }) => {
	// Initialize super admin from .env if configured
	initSuperAdminFromEnv();

	// Return user data including totpEnabled for the component
	return {
		user: locals.user,
		totpEnabled: locals.user?.totpEnabled ?? false,
		totpSecret: locals.user?.totpSecret,
		totpQrCode: locals.user?.totpQrCode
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
			const credentialsMatch =
				email === creds.email && verifyPassword(password, creds.passwordHash);
			if (credentialsMatch) {
				const existing = await db
					.select()
					.from(users)
					.where(eq(users.email, creds.email))
					.limit(1);
				if (existing.length === 0) {
					const [created] = await db
						.insert(users)
						.values({
							name: "Super Admin",
							email: creds.email,
							role: "super-admin",
							passwordHash: creds.passwordHash,
							active: true,
							totpEnabled: false,
							totpSecret: ""
						})
						.returning();
					console.log("[auth] Super admin auto-created from .env:", created.email);
					const session = await createSession(created.id);
					cookies.set(sessionCookieName, session.id, { path: "/" });
					throw redirect(303, "/admin");
				}
			}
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