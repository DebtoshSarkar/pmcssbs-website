import { createHash, createHmac, randomBytes } from "node:crypto";
import { SUPER_ADMIN_EMAIL, SUPER_ADMIN_PASSWORD } from "$app/env/private";
import { and, eq, gt } from "drizzle-orm";
import { db } from "#lib/server/db/index.js";
import { sessions, users } from "#lib/server/db/schema.js";

export const sessionCookieName = "pcms_session";

let superAdminConfigured = false;
let superAdminEmail = "";
let superAdminPasswordHash = "";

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

function decodeBase32(value) {
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
	const normalized = String(value).toUpperCase().replace(/[\s=]/g, "");
	let bits = "";

	for (const char of normalized) {
		const index = alphabet.indexOf(char);
		if (index === -1) throw new Error("Invalid base32 secret");
		bits += index.toString(2).padStart(5, "0");
	}

	const bytes = [];
	for (let i = 0; i + 8 <= bits.length; i += 8) {
		bytes.push(parseInt(bits.slice(i, i + 8), 2));
	}
	return Buffer.from(bytes);
}

function encodeBase32(buffer) {
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
	let bits = "";
	for (const byte of buffer) bits += byte.toString(2).padStart(8, "0");

	let encoded = "";
	for (let i = 0; i < bits.length; i += 5) {
		const chunk = bits.slice(i, i + 5);
		encoded += alphabet[parseInt(chunk.padEnd(5, "0"), 2)];
	}
	return encoded;
}

function hotp(secret, counter, digits = 6) {
	const counterBuf = Buffer.alloc(8);
	counterBuf.writeBigUInt64BE(BigInt(counter));
	const hmac = createHmac("sha1", decodeBase32(secret)).update(counterBuf).digest();
	const offset = hmac[hmac.length - 1] & 0x0f;
	const truncated = hmac.subarray(offset, offset + 4);
	const code = ((truncated[0] & 0x7f) << 24) | ((truncated[1]) << 16) | ((truncated[2]) << 8) | truncated[3];
	return String(code % 10 ** digits).padStart(digits, "0");
}

export function totp(secret, step = 30, digits = 6) {
	const time = Math.floor(Date.now() / 1000 / step);
	return hotp(secret, time, digits);
}

export function verifyTotp(secret, code, step = 30, digits = 6) {
	for (let i = -1; i <= 1; i++) {
		const time = Math.floor(Date.now() / 1000 / step) + i;
		const computed = hotp(secret, time, digits);
		if (computed === code) return true;
	}
	return false;
}

export function createTotpSecret() {
	return encodeBase32(randomBytes(20));
}

export function initSuperAdminFromEnv() {
	const envEmail = SUPER_ADMIN_EMAIL;
	const envPassword = SUPER_ADMIN_PASSWORD;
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

// QR code generation for TOTP setup
// Generates a provisioning URI for TOTP authenticators
export function getTotpProvisioningUri(secret, label, issuer = "PCMSBS") {
	const encodedLabel = encodeURIComponent(label);
	const encodedIssuer = encodeURIComponent(issuer);
	return `otpauth://totp/${encodedLabel}?secret=${secret}&issuer=${encodedIssuer}&digits=6&period=30`;
}

export function getTotpQrCode(secret, accountName = "PCMSBS Staff") {
	const label = `${accountName} ${new Date().getFullYear()}`;
	const uri = getTotpProvisioningUri(secret, label);
	return {
		uri,
		qrSvg: ""
	};
}

// Super session management
export function createSessionToken() {
	const bytes = crypto.getRandomValues(new Uint8Array(32));
	let hex = "";
	for (const b of bytes) hex += b.toString(16).padStart(2, "0");
	return hex;
}

export async function createSession(userId) {
	const id = createSessionToken();
	const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
	await db.insert(sessions).values({
		id,
		userId,
		expiresAt
	});
	return { id, expiresAt };
}

export async function getSessionUser(sessionId) {
	const rows = await db
		.select({ user: users })
		.from(sessions)
		.innerJoin(users, eq(sessions.userId, users.id))
		.where(
			and(
				eq(sessions.id, sessionId),
				gt(sessions.expiresAt, new Date().toISOString())
			)
		)
		.limit(1);

	const sessionUser = rows[0]?.user;
	if (!sessionUser || !sessionUser.active) return null;
	return sessionUser;
}

export async function deleteSession(sessionId) {
	await db.delete(sessions).where(eq(sessions.id, sessionId));
}