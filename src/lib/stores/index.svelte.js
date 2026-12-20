import {
	DEFAULT_LOCALE,
	LOCALES,
	t as translate
} from '#lib/data/translations.js';

export const locale = $state({ value: DEFAULT_LOCALE });

export function setLocale(value) {
	if (LOCALES.includes(value)) {
		locale.value = value;
		if (typeof document !== 'undefined') document.documentElement.lang = value;
	}
}

export function t(key, params = {}) {
	return translate(key, locale.value, params);
}

// Simple client-side cart (UI only; orders are submitted to the server)
export const cart = $state([]);

export function getCartCount() {
	return cart.length;
}
