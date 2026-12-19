/**
 * Central application state using Svelte 5 runes.
 * Data persists to localStorage (demo only — not for production).
 */
import { browser } from '$app/env';

const STORAGE_PREFIX = 'pcmsbs_';

function load(key, def) {
	if (!browser) return def;
	try {
		const raw = localStorage.getItem(STORAGE_PREFIX + key);
		return raw ? JSON.parse(raw) : def;
	} catch {
		return def;
	}
}

function save(key, value) {
	if (!browser) return;
	try {
		localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
	} catch {
		// quota exceeded or private mode — ignore silently
	}
}

/**
 * Creates a reactive state that syncs to localStorage.
 */
export function createPersistedState(key, initial) {
	const state = $state(load(key, initial));

	$effect(() => {
		save(key, state);
	});

	return state;
}

// Application-wide state
export const locale = $state({ value: 'bn' });

export function setLocale(value) {
	locale.value = value;
}

export const cart = createPersistedState('cart', []);

export const students = createPersistedState('students', []);
export const attendance = createPersistedState('attendance', []);
export const fees = createPersistedState('fees', []);
export const marks = createPersistedState('marks', []);
export const notices = createPersistedState('notices', []);

export const generalApplications = createPersistedState('generalApplications', []);
export const eyePatients = createPersistedState('eyePatients', []);
export const dailyReports = createPersistedState('dailyReports', []);
export const admissions = createPersistedState('admissions', []);

/**
 * Derived: cart count
 */
export function getCartCount() {
	return cart.length;
}

/**
 * Application number generator (demo only)
 */
export function generateApplicationNo(prefix) {
	const ts = Date.now().toString().slice(-6);
	return `${prefix}-${ts}`;
}

/**
 * Format date to Bengali locale string
 */
export function formatDate(dateString, locale = 'bn') {
	if (!dateString) return '';
	const d = new Date(dateString);
	try {
		return d.toLocaleDateString(locale === 'bn' ? 'bn-BD' : locale === 'hi' ? 'hi-IN' : 'en-IN', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	} catch {
		return d.toLocaleDateString();
	}
}

/**
 * Format currency (₹)
 */
export function formatMoney(amount) {
	return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
}

/**
 * Status styling helpers
 */
export const STATUS_COLORS = {
	Pending: 'bg-amber-50 text-amber-800 border-amber-200',
	Approved: 'bg-green-50 text-green-800 border-green-200',
	Rejected: 'bg-red-50 text-red-800 border-red-200'
};

export function statusBadgeClass(status) {
	return STATUS_COLORS[status] || 'bg-slate-50 text-slate-800 border-slate-200';
}