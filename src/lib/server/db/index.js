import { createClient } from "@libsql/client";
import { DATABASE_AUTH_TOKEN, DATABASE_URL } from "$app/env/private";

const client = createClient({
	url: DATABASE_URL,
	authToken: DATABASE_AUTH_TOKEN || undefined
});

export async function ensureDb() {
	await client.execute(`
		CREATE TABLE IF NOT EXISTS users (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			email TEXT NOT NULL UNIQUE,
			phone TEXT,
			role TEXT NOT NULL DEFAULT "volunteer",
			password_hash TEXT NOT NULL,
			active INTEGER NOT NULL DEFAULT 1,
			totp_secret TEXT,
			totp_enabled INTEGER NOT NULL DEFAULT 0,
			created_at TEXT NOT NULL
		);
	`);

	await client.execute(`
		CREATE TABLE IF NOT EXISTS sessions (
			id TEXT PRIMARY KEY,
			user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			expires_at TEXT NOT NULL,
			created_at TEXT NOT NULL
		);
	`);

	await client.execute(`
		CREATE TABLE IF NOT EXISTS admissions (
			id TEXT PRIMARY KEY,
			application_no TEXT NOT NULL UNIQUE,
			student_name TEXT NOT NULL,
			dob TEXT,
			class_name TEXT NOT NULL,
			guardian_name TEXT NOT NULL,
			phone TEXT NOT NULL,
			email TEXT,
			address TEXT,
			status TEXT NOT NULL DEFAULT "pending",
			notes TEXT,
			created_at TEXT NOT NULL,
			reviewed_at TEXT,
			reviewed_by TEXT
		);
	`);

	await client.execute(`
		CREATE TABLE IF NOT EXISTS public_applications (
			id TEXT PRIMARY KEY,
			application_no TEXT NOT NULL UNIQUE,
			name TEXT NOT NULL,
			phone TEXT NOT NULL,
			department TEXT NOT NULL,
			submitted_by TEXT NOT NULL DEFAULT "self",
			details TEXT,
			status TEXT NOT NULL DEFAULT "pending",
			created_at TEXT NOT NULL,
			reviewed_at TEXT,
			reviewed_by TEXT
		);
	`);

	await client.execute(`
		CREATE TABLE IF NOT EXISTS eye_registrations (
			id TEXT PRIMARY KEY,
			application_no TEXT NOT NULL UNIQUE,
			patient_name TEXT NOT NULL,
			age INTEGER,
			phone TEXT NOT NULL,
			address TEXT NOT NULL,
			concern TEXT,
			camp_date TEXT,
			consent INTEGER NOT NULL DEFAULT 0,
			status TEXT NOT NULL DEFAULT "pending",
			created_at TEXT NOT NULL,
			reviewed_at TEXT,
			reviewed_by TEXT
		);
	`);

	await client.execute(`
		CREATE TABLE IF NOT EXISTS daily_reports (
			id TEXT PRIMARY KEY,
			employee_id TEXT NOT NULL,
			department TEXT NOT NULL,
			work TEXT NOT NULL,
			beneficiaries INTEGER,
			expense INTEGER,
			report_date TEXT NOT NULL,
			created_at TEXT NOT NULL,
			created_by TEXT
		);
	`);

	await client.execute(`
		CREATE TABLE IF NOT EXISTS contact_messages (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			phone TEXT,
			email TEXT,
			subject TEXT,
			message TEXT NOT NULL,
			created_at TEXT NOT NULL
		);
	`);

	await client.execute(`
		CREATE TABLE IF NOT EXISTS product_orders (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			phone TEXT NOT NULL,
			details TEXT NOT NULL,
			status TEXT NOT NULL DEFAULT "new",
			created_at TEXT NOT NULL
		);
	`);
}

// Export a drizzle instance for ORM usage
import { drizzle } from "drizzle-orm/libsql";
export const db = drizzle(client);
