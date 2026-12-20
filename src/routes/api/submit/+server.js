import { json, fail } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.js';
import { admissions, publicApplications, eyeRegistrations, contactMessages, productOrders } from '#lib/server/db/schema.js';

function appNo(prefix = 'APP') {
	const d = new Date();
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, '0');
	const day = String(d.getDate()).padStart(2, '0');
	const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
	return `${prefix}-${y}${m}${day}-${rand}`;
}

function clean(v, max = 500) {
	return String(v ?? '').trim().slice(0, max);
}

export async function POST({ request }) {
	let body;
	try {
		body = await request.json();
	} catch {
		return json({ ok: false, error: 'Invalid request.' }, { status: 400 });
	}

	const type = clean(body.type, 50);

	try {
		if (type === 'admission') {
			const studentName = clean(body.studentName, 120);
			const guardianName = clean(body.guardianName, 120);
			const phone = clean(body.phone, 30);
			const className = clean(body.className, 60);
			if (!studentName || !guardianName || !phone || !className) {
				return json({ ok: false, error: 'Please fill in all required fields.' }, { status: 400 });
			}
			const applicationNo = appNo('ADM');
			await db.insert(admissions).values({
				applicationNo,
				studentName,
				dob: clean(body.dob, 20) || null,
				className,
				guardianName,
				phone,
				email: clean(body.email, 120) || null,
				address: clean(body.address, 500) || null,
				status: 'pending'
			});
			return json({ ok: true, applicationNo });
		}

		if (type === 'public') {
			const name = clean(body.name, 120);
			const phone = clean(body.phone, 30);
			const department = clean(body.department, 120);
			if (!name || !phone || !department) {
				return json({ ok: false, error: 'Please fill in all required fields.' }, { status: 400 });
			}
			const applicationNo = appNo('PCMS');
			await db.insert(publicApplications).values({
				applicationNo,
				name,
				phone,
				department,
				submittedBy: clean(body.submittedBy, 30) || 'self',
				details: clean(body.details, 1000) || null,
				status: 'pending'
			});
			return json({ ok: true, applicationNo });
		}

		if (type === 'eye') {
			const patientName = clean(body.patientName, 120);
			const phone = clean(body.phone, 30);
			const address = clean(body.address, 500);
			if (!patientName || !phone || !address) {
				return json({ ok: false, error: 'Please fill in all required fields.' }, { status: 400 });
			}
			if (!body.consent) {
				return json({ ok: false, error: 'Consent is required.' }, { status: 400 });
			}
			const ageNum = Number(body.age);
			const applicationNo = appNo('EYE');
			await db.insert(eyeRegistrations).values({
				applicationNo,
				patientName,
				age: Number.isFinite(ageNum) && ageNum >= 0 ? Math.floor(ageNum) : null,
				phone,
				address,
				concern: clean(body.concern, 120) || null,
				campDate: clean(body.campDate, 20) || null,
				consent: true,
				status: 'pending'
			});
			return json({ ok: true, applicationNo });
		}

		if (type === 'contact') {
			const name = clean(body.name, 120);
			const message = clean(body.message, 2000);
			if (!name || !message) {
				return json({ ok: false, error: 'Name and message are required.' }, { status: 400 });
			}
			await db.insert(contactMessages).values({
				name,
				phone: clean(body.phone, 30) || null,
				email: clean(body.email, 120) || null,
				subject: clean(body.subject, 200) || null,
				message
			});
			return json({ ok: true });
		}

		if (type === 'order') {
			const name = clean(body.name, 120);
			const phone = clean(body.phone, 30);
			const details = clean(body.details, 2000);
			if (!name || !phone || !details) {
				return json({ ok: false, error: 'Please fill in all required fields.' }, { status: 400 });
			}
			await db.insert(productOrders).values({ name, phone, details, status: 'new' });
			return json({ ok: true });
		}

		return json({ ok: false, error: 'Unknown submission type.' }, { status: 400 });
	} catch (err) {
		console.error('Submission error', err);
		return json({ ok: false, error: 'Could not save your request. Please try again or contact the office directly.' }, { status: 500 });
	}
}
