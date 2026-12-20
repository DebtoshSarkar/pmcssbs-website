import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const now = () => new Date().toISOString();

export const users = sqliteTable("users", {
	id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
	name: text("name").notNull(),
	email: text("email").notNull().unique(),
	phone: text("phone"),
	role: text("role").notNull().default("volunteer"), // admin | super-admin | volunteer
	passwordHash: text("password_hash").notNull(),
	active: integer("active", { mode: "boolean" }).notNull().default(true),
	totpSecret: text("totp_secret"),
	totpEnabled: integer("totp_enabled", { mode: "boolean" }).notNull().default(false),
	createdAt: text("created_at").notNull().$defaultFn(now)
});

export const sessions = sqliteTable("sessions", {
	id: text("id").primaryKey(),
	userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
	expiresAt: text("expires_at").notNull(),
	createdAt: text("created_at").notNull().$defaultFn(now)
});

export const admissions = sqliteTable("admissions", {
	id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
	applicationNo: text("application_no").notNull().unique(),
	studentName: text("student_name").notNull(),
	dob: text("dob"),
	className: text("class_name").notNull(),
	guardianName: text("guardian_name").notNull(),
	phone: text("phone").notNull(),
	email: text("email"),
	address: text("address"),
	status: text("status").notNull().default("pending"), // pending | approved | rejected
	notes: text("notes"),
	createdAt: text("created_at").notNull().$defaultFn(now),
	reviewedAt: text("reviewed_at"),
	reviewedBy: text("reviewed_by")
});

export const publicApplications = sqliteTable("public_applications", {
	id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
	applicationNo: text("application_no").notNull().unique(),
	name: text("name").notNull(),
	phone: text("phone").notNull(),
	department: text("department").notNull(),
	submittedBy: text("submitted_by").notNull().default("self"),
	details: text("details"),
	status: text("status").notNull().default("pending"),
	createdAt: text("created_at").notNull().$defaultFn(now),
	reviewedAt: text("reviewed_at"),
	reviewedBy: text("reviewed_by")
});

export const eyeRegistrations = sqliteTable("eye_registrations", {
	id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
	applicationNo: text("application_no").notNull().unique(),
	patientName: text("patient_name").notNull(),
	age: integer("age"),
	phone: text("phone").notNull(),
	address: text("address").notNull(),
	concern: text("concern"),
	campDate: text("camp_date"),
	consent: integer("consent", { mode: "boolean" }).notNull().default(false),
	status: text("status").notNull().default("pending"),
	createdAt: text("created_at").notNull().$defaultFn(now),
	reviewedAt: text("reviewed_at"),
	reviewedBy: text("reviewed_by")
});

export const dailyReports = sqliteTable("daily_reports", {
	id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
	employeeId: text("employee_id").notNull(),
	department: text("department").notNull(),
	work: text("work").notNull(),
	beneficiaries: integer("beneficiaries"),
	expense: integer("expense"),
	reportDate: text("report_date").notNull().$defaultFn(now),
	createdAt: text("created_at").notNull().$defaultFn(now),
	createdBy: text("created_by")
});

export const contactMessages = sqliteTable("contact_messages", {
	id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
	name: text("name").notNull(),
	phone: text("phone"),
	email: text("email"),
	subject: text("subject"),
	message: text("message").notNull(),
	createdAt: text("created_at").notNull()
});

export const productOrders = sqliteTable("product_orders", {
	id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
	name: text("name").notNull(),
	phone: text("phone").notNull(),
	details: text("details").notNull(),
	status: text("status").notNull().default("new"), // new | contacted | fulfilled | cancelled
	createdAt: text("created_at").notNull()
});
