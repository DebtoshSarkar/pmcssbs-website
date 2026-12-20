export const sessionCookieName = "pcms_session";

export function hashPassword(password) {
	const salt = randomBytes(16);
	const saltHex = Buffer.from(salt).toString("hex");
	const derivedKey = createHash("sha256")
		.update(Buffer.concat([salt, Buffer.from(password, "utf8")]))
		.digest("hex");
	return `${saltHex}:${derivedKey}`;
}

export function verifyPassword(password, stored) {
	if (!stored) return false;
	const [saltHex, hash] = String(stored).split(":");
	if (!saltHex || !hash) return false;
	const salt = Buffer.from(saltHex, "hex");
	const derivedKey = createHash("sha256")
		.update(Buffer.concat([salt, Buffer.from(password, "utf8")]))
		.digest("hex");
	return derivedKey === hash;
}

function atob64(str) {
	const binary_string = str.replace(/_/g, " ");
	return Buffer.from(binary_string, "base64").toString("binary");
}

function hotp(secret, counter) {
	const counterBuf = Buffer.alloc(8);
	counterBuf.writeBigUInt64BE(BigInt(counter));
	const key = Buffer.from(secret, "base32");
	const hmac = createHash("sha256").update(counterBuf).digest();
	const offset = hmac[hmac.length - 1] & 0xf;
	const truncated = hmac.slice(offset, offset + 4);
	const code = ((truncated[0] & 0x7f) << 24) | ((truncated[1]) << 16) | ((truncated[2]) << 8) | truncated[3];
	return String(code % 1_000_000).padStart(6, "0");
}

export function totp(secret, step = 30, digits = 6) {
	const time = Math.floor(Date.now() / 1000 / step);
	return hotp(secret, time);
}

export function verifyTotp(secret, code, step = 30, digits = 6) {
	for (let i = -1; i <= 1; i++) {
		const computed = totp(secret, step, digits);
		if (computed === code) return true;
	}
	return false;
}

export function initSuperAdminFromEnv() {
	let superAdminConfigured = false;
	let superAdminEmail = "";
	let superAdminPasswordHash = "";
	const envEmail = process.env.SUPER_ADMIN_EMAIL;
	const envPassword = process.env.SUPER_ADMIN_PASSWORD;
	if (envEmail && envPassword) {
		superAdminConfigured = true;
		superAdminEmail = envEmail;
		superAdminPasswordHash = hashPassword(envPassword);
		console.log(`[auth] Super admin configured via .env: ${superAdminEmail}`);
	}
}

export function isSuperAdminConfigured() {
	return superAdminConfigured;
}

export function getSuperAdminCredentials() {
	return {
		email: superAdminEmail,
		passwordHash: superAdminPasswordHash
	};
}

// Super session management
export function createSessionToken() {
	const bytes = crypto.getRandomValues(new Uint8Array(32));
	let hex = "";
	for (const b of bytes) hex += b.toString(16).padStart(2, "0");
	return hex;
}

export function createSession(userId) {
	const id = createSessionToken();
	const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
	return { id, expiresAt };
}

export function getSessionUser(sessionId) {
	// In a real app, this would query the DB.
	// For now, return null as placeholder.
	return null;
}

export function deleteSession(sessionId) {
	// Placeholder - actual implementation would delete from DB
}
