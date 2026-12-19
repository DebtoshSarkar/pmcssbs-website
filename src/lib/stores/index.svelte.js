import {
	DEFAULT_LOCALE,
	LOCALES,
	t as translate
} from '#lib/data/translations.js';

export const locale = $state({ value: DEFAULT_LOCALE });

export function setLocale(value) {
	if (LOCALES.includes(value)) {
		locale.value = value;
	}
}

export function t(key, params = {}) {
	return translate(key, locale.value, params);
}

export const cart = $state([]);

export function getCartCount() {
	return cart.length;
}

export const admissions = $state([]);

export const students = $state([]);
export const attendance = $state([]);
export const fees = $state([]);
export const marks = $state([]);
export const notices = $state([]);
export const generalApplications = $state([]);
export const eyePatients = $state([]);
export const dailyReports = $state([]);

export function statusBadgeClass(status) {
	if (status === 'Approved') return 'green';
	if (status === 'Rejected') return 'red';
	return 'amber';
}

export function formatDate(value) {
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
}

/**
 * Creates a reactive state that syncs to localStorage.
 * Note: Persistence is handled via component-level $effect handlers.
 */
export function createPersistedState(key, initial) {
	const state = $state(load(key, initial));

	$effect(() => {
		save(key, state);
	});

	return state;
}
