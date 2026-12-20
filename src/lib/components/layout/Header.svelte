<script>
	import { LANGUAGE_LABELS, LOCALES } from '#lib/data/translations.js';
	import { locale, setLocale, t } from '#lib/stores/index.svelte.js';
	import Button from '#lib/components/ui/Button.svelte';

	let { class: className = '', user = null } = $props();

	function handleLanguageChange(e) {
		setLocale(e.target.value);
	}

	const navItems = [
		{ id: 'home', key: 'navHome' },
		{ id: 'school', key: 'navSchool' },
		{ id: 'admission', key: 'navAdmission' },
		{ id: 'shop', key: 'navShop' },
		{ id: 'gosala', key: 'navGosala' },
		{ id: 'departments', key: 'navDepartments' },
		{ id: 'public-registration', key: 'navPublicReg' },
		{ id: 'eye-registration', key: 'navEyeReg' },
		{ id: 'contact', key: 'navContact' }
	];
</script>

<header class="{className} sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-line shadow-sm">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between gap-4 py-3">
			<a href="/" class="flex items-center gap-3 shrink-0">
				<div class="w-11 h-11 rounded-full bg-green-800 flex items-center justify-center text-amber-100 font-black text-lg shadow-sm">
					PC
				</div>
				<div class="leading-tight">
					<p class="text-base sm:text-lg font-bold text-ink tracking-tight">{t('orgName')}</p>
					<p class="text-[11px] text-muted hidden sm:block">{t('siteTagline')}</p>
				</div>
			</a>

			<nav class="hidden lg:flex items-center gap-1 flex-1 justify-center" aria-label="Primary">
				{#each navItems as item}
					<a
						href={item.href ?? `/#${item.id}`}
						class="px-3 py-2 rounded-lg text-sm font-medium text-ink-700 hover:bg-green-50 hover:text-green-800 transition-colors whitespace-nowrap"
					>{t(item.key)}</a>
				{/each}
			</nav>

			<div class="flex items-center gap-2">
				<select
					value={locale.value}
					onchange={handleLanguageChange}
					class="rounded-lg border border-line bg-white text-ink px-2 py-2 text-sm font-medium focus:ring-2 focus:ring-green-500 outline-none"
					aria-label={t('langSwitch')}
				>
					{#each LOCALES as loc}
						<option value={loc}>{LANGUAGE_LABELS[loc]}</option>
					{/each}
				</select>
				{#if user}
					<a href="/admin" class="hidden sm:inline-flex items-center rounded-xl bg-green-700 px-3 py-2 text-sm font-semibold text-white hover:bg-green-800">Admin</a>
				{:else}
					<a href="/staff-login" class="hidden sm:inline-flex items-center rounded-xl border border-green-700 px-3 py-2 text-sm font-semibold text-green-800 hover:bg-green-50">Staff Login</a>
				{/if}
			</div>
		</div>

		<!-- Mobile nav -->
		<div class="lg:hidden flex gap-2 py-2 overflow-x-auto border-t border-line/60 -mx-4 px-4">
			{#each navItems as item}
				<a
					href={item.href ?? `/#${item.id}`}
					class="px-3 py-1.5 rounded-lg text-xs font-medium text-ink-700 bg-white hover:bg-green-50 hover:text-green-700 transition-colors whitespace-nowrap border border-line"
				>{t(item.key)}</a>
			{/each}
			{#if user}
				<a href="/admin" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-green-700 whitespace-nowrap">Admin</a>
			{:else}
				<a href="/staff-login" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-green-800 border border-green-700 whitespace-nowrap">Staff Login</a>
			{/if}
		</div>
	</div>
</header>
