import { DEFAULT_LOCALE, LOCALES } from '#lib/data/translations.js';

export const locale = $state({ value: DEFAULT_LOCALE });

export function setLocale(value) {
	if (LOCALES.includes(value)) {
		locale.value = value;
	}
}

export const cart = $state([]);

export function getCartCount() {
	return cart.length;
}

export const admissions = $state([]);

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
