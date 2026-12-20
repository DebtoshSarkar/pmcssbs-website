import { redirect, fail, error } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.js';
import { admissions, publicApplications, eyeRegistrations, dailyReports, contactMessages, productOrders, users } from '#lib/server/db/schema.js';
import { and, desc, eq, ne } from 'drizzle-orm';
import { createTotpSecret, getTotpProvisioningUri, hashPassword } from '#lib/server/auth.js';
import { getRoleLabel, hasPermission, ROLE_OPTIONS } from '#lib/server/rbac.js';
import QRCode from 'qrcode';

export async function load({ locals }) {
	if (!locals.user) throw redirect(303, '/staff-login?returnTo=/admin');

	const canManageApplications = hasPermission(locals.user.role, 'manage-applications');
	const canManageUsers = hasPermission(locals.user.role, 'manage-users');
	const canSubmitReports = hasPermission(locals.user.role, 'submit-reports');

	const reportRows = await db.select().from(dailyReports).orderBy(desc(dailyReports.createdAt)).limit(50);
	let admissionRows = [];
	let publicRows = [];
	let eyeRows = [];
	let messageRows = [];
	let orderRows = [];
	let userRows = [];

	if (canManageApplications) {
		[admissionRows, publicRows, eyeRows, messageRows, orderRows] = await Promise.all([
			db.select().from(admissions).orderBy(desc(admissions.createdAt)).limit(50),
			db.select().from(publicApplications).orderBy(desc(publicApplications.createdAt)).limit(50),
			db.select().from(eyeRegistrations).orderBy(desc(eyeRegistrations.createdAt)).limit(50),
			db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(50),
			db.select().from(productOrders).orderBy(desc(productOrders.createdAt)).limit(50)
		]);
	}

	if (canManageUsers) {
		const rows = await db.select({
			id: users.id,
			name: users.name,
			email: users.email,
			role: users.role,
			active: users.active,
			createdAt: users.createdAt
		}).from(users).orderBy(desc(users.createdAt)).limit(100);
		userRows = rows.map((user) => ({
			...user,
			roleLabel: getRoleLabel(user.role)
		}));
	}

	return {
		user: locals.user,
		roleLabel: getRoleLabel(locals.user.role),
		canManageApplications,
		canManageUsers,
		canSubmitReports,
		roleOptions: ROLE_OPTIONS,
		admissions: admissionRows,
		publicApplications: publicRows,
		eyeRegistrations: eyeRows,
		dailyReports: reportRows,
		contactMessages: messageRows,
		productOrders: orderRows,
		users: userRows
	};
}

function requireUser(locals) {
	if (!locals.user) throw redirect(303, '/staff-login?returnTo=/admin');
	return locals.user;
}

function requirePermission(locals, permission) {
	const user = requireUser(locals);
	if (!hasPermission(user.role, permission)) {
		throw error(403, 'You do not have permission to perform this action.');
	}
	return user;
}

export const actions = {
	updateStatus: async ({ request, locals }) => {
		const user = requirePermission(locals, 'manage-applications');
		const form = await request.formData();
		const kind = String(form.get('kind') || '');
		const id = String(form.get('id') || '');
		const status = String(form.get('status') || '');
		const allowed = ['pending', 'approved', 'rejected', 'new', 'contacted', 'fulfilled', 'cancelled'];
		if (!id || !allowed.includes(status)) return fail(400, { error: 'Invalid request' });

		const now = new Date().toISOString();
		const review = { status, reviewedAt: now, reviewedBy: user.id };

		if (kind === 'admission') await db.update(admissions).set(review).where(eq(admissions.id, id));
		else if (kind === 'public') await db.update(publicApplications).set(review).where(eq(publicApplications.id, id));
		else if (kind === 'eye') await db.update(eyeRegistrations).set(review).where(eq(eyeRegistrations.id, id));
		else if (kind === 'order') await db.update(productOrders).set({ status }).where(eq(productOrders.id, id));
		else return fail(400, { error: 'Unknown record type' });

		return { ok: true };
	},

	createReport: async ({ request, locals }) => {
		const user = requirePermission(locals, 'submit-reports');
		const form = await request.formData();
		const department = String(form.get('department') || '').trim();
		const work = String(form.get('work') || '').trim();
		const employeeId = String(form.get('employeeId') || user.email).trim();
		if (!department || !work) return fail(400, { reportError: 'Department and work description are required.' });

		const beneficiaries = form.get('beneficiaries') ? Number(form.get('beneficiaries')) : null;
		const expense = form.get('expense') ? Number(form.get('expense')) : null;

		await db.insert(dailyReports).values({
			employeeId,
			department,
			work,
			beneficiaries: Number.isFinite(beneficiaries) ? beneficiaries : null,
			expense: Number.isFinite(expense) ? expense : null,
			reportDate: new Date().toISOString(),
			createdBy: user.id
		});

		return { reportOk: true };
	},

	onboardUser: async ({ request, locals }) => {
		requirePermission(locals, 'manage-users');
		const form = await request.formData();
		const name = String(form.get('name') || '').trim();
		const email = String(form.get('email') || '').trim().toLowerCase();
		const password = String(form.get('password') || '');
		const role = String(form.get('role') || '');

		if (!name || !email || !password || !ROLE_OPTIONS.some((option) => option.value === role)) {
			return fail(400, { onboardError: 'Name, email, password, and role are required.' });
		}
		if (password.length < 8) {
			return fail(400, { onboardError: 'Password must be at least 8 characters.' });
		}

		const inserted = await db
			.insert(users)
			.values({
				name,
				email,
				role,
				passwordHash: hashPassword(password),
				active: true,
				totpEnabled: false,
				totpSecret: ""
			})
			.onConflictDoNothing({ target: users.email })
			.returning({ id: users.id });

		if (inserted.length === 0) {
			return fail(409, { onboardError: 'A user with this email already exists.' });
		}

		return { onboardOk: true, onboardRole: getRoleLabel(role) };
	},

	editUser: async ({ request, locals }) => {
		requirePermission(locals, 'manage-users');
		const form = await request.formData();
		const id = String(form.get('id') || '');
		const name = String(form.get('name') || '').trim();
		const email = String(form.get('email') || '').trim().toLowerCase();
		const password = String(form.get('password') || '');
		const active = form.get('active') === 'on';

		if (!id || !name || !email) {
			return fail(400, { editError: 'User, name, and email are required.' });
		}
		if (password && password.length < 8) {
			return fail(400, { editError: 'New password must be at least 8 characters.' });
		}

		const existing = await db.select({ id: users.id }).from(users).where(eq(users.id, id)).limit(1);
		if (existing.length === 0) return fail(404, { editError: 'User not found.' });

		const duplicate = await db
			.select({ id: users.id })
			.from(users)
			.where(and(eq(users.email, email), ne(users.id, id)))
			.limit(1);
		if (duplicate.length > 0) {
			return fail(409, { editError: 'A user with this email already exists.' });
		}

		const updates = password
			? { name, email, active, passwordHash: hashPassword(password) }
			: { name, email, active };
		await db.update(users).set(updates).where(eq(users.id, id));

		return { editOk: true, editedUserId: id };
	},

	editSelf: async ({ request, locals }) => {
		const currentUser = requireUser(locals);
		const form = await request.formData();
		const name = String(form.get('name') || '').trim();
		const email = String(form.get('email') || '').trim().toLowerCase();
		const password = String(form.get('password') || '');

		if (!name || !email) {
			return fail(400, { selfEditError: 'Name and email are required.' });
		}
		if (password && password.length < 8) {
			return fail(400, { selfEditError: 'New password must be at least 8 characters.' });
		}

		const duplicate = await db
			.select({ id: users.id })
			.from(users)
			.where(and(eq(users.email, email), ne(users.id, currentUser.id)))
			.limit(1);
		if (duplicate.length > 0) {
			return fail(409, { selfEditError: 'A user with this email already exists.' });
		}

		const updates = password
			? { name, email, passwordHash: hashPassword(password) }
			: { name, email };
		await db.update(users).set(updates).where(eq(users.id, currentUser.id));

		return { selfEditOk: true };
	},

	reregisterTotp: async ({ request, locals }) => {
		const currentUser = requireUser(locals);
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (!id) return fail(400, { totpError: 'User is required.' });
		if (id !== currentUser.id && !hasPermission(currentUser.role, 'manage-users')) {
			throw error(403, 'You do not have permission to manage this user.');
		}

		const rows = await db.select({
			name: users.name,
			email: users.email
		}).from(users).where(eq(users.id, id)).limit(1);
		if (rows.length === 0) return fail(404, { totpError: 'User not found.' });

		const secret = createTotpSecret();
		const uri = getTotpProvisioningUri(secret, rows[0].email);
		const qrDataUrl = await QRCode.toDataURL(uri, {
			width: 240,
			margin: 1,
			errorCorrectionLevel: 'M'
		});
		await db.update(users).set({
			totpSecret: secret,
			totpEnabled: true
		}).where(eq(users.id, id));

		return {
			totpResetOk: true,
			totpUserId: id,
			totpUserName: rows[0].name,
			totpSecret: secret,
			totpUri: uri,
			totpQrDataUrl: qrDataUrl
		};
	}
};
