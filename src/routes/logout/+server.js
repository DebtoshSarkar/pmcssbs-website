import { redirect } from '@sveltejs/kit';
import { deleteSession, sessionCookieName } from '#lib/server/auth.js';

export const POST = async ({ cookies }) => {
	const token = cookies.get(sessionCookieName());
	if (token) await deleteSession(token);
	cookies.delete(sessionCookieName(), { path: '/' });
	throw redirect(303, '/');
};
