import { redirect, fail } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.js';
import { admissions, publicApplications, eyeRegistrations, dailyReports, contactMessages, productOrders } from '#lib/server/db/schema.js';
import { desc, eq } from 'drizzle-orm';

export async function load({ locals }) {
	if (!locals.user) throw redirect(303, '/staff-login?returnTo=/admin');

	const [admissionRows, publicRows, eyeRows, reportRows, messageRows, orderRows] = await Promise.all([
		db.select().from(admissions).orderBy(desc(admissions.createdAt)).limit(50),
		db.select().from(publicApplications).orderBy(desc(publicApplications.createdAt)).limit(50),
		db.select().from(eyeRegistrations).orderBy(desc(eyeRegistrations.createdAt)).limit(50),
		db.select().from(dailyReports).orderBy(desc(dailyReports.createdAt)).limit(50),
		db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(50),
		db.select().from(productOrders).orderBy(desc(productOrders.createdAt)).limit(50)
	]);

	return {
		user: locals.user,
		admissions: admissionRows,
		publicApplications: publicRows,
		eyeRegistrations: eyeRows,
		dailyReports: reportRows,
		contactMessages: messageRows,
		productOrders: orderRows
	};
}

function requireUser(locals) {
	if (!locals.user) throw redirect(303, '/staff-login?returnTo=/admin');
	return locals.user;
}

export const actions = {
	updateStatus: async ({ request, locals }) => {
		const user = requireUser(locals);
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
		const user = requireUser(locals);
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
	}
};
