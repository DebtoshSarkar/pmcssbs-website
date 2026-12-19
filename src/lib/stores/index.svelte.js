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
