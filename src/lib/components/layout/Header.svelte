<script>
	import { LANGUAGE_LABELS, LOCALES } from '#lib/data/translations.js';
	import { locale, setLocale, t } from '#lib/stores/index.svelte.js';
	import Button from '#lib/components/ui/Button.svelte';

	let { class: className = '' } = $props();

	function handleLanguageChange(e) {
		setLocale(e.target.value);
	}

	function handleNavigation(e) {
		const target = e.currentTarget.value;
		if (target) {
			window.location.href = target;
		}
	}

	const navItems = [
		{ id: 'home', key: 'navHome' },
		{ id: 'school', key: 'navSchool' },
		{ id: 'admission', key: 'navAdmission' },
		{ id: 'schoolwork', key: 'navSchoolWork' },
		{ id: 'shop', key: 'navShop' },
		{ id: 'gosala', key: 'navGosala' },
		{ id: 'departments', key: 'navDepartments' },
		{ id: 'public-registration', key: 'navPublicReg' },
		{ id: 'eye-registration', key: 'navEyeReg' },
		{ id: 'staff-login', key: 'staffLogin', href: '/staff-login' },
		{ id: 'daily-report', key: 'dailyReport', href: '/daily-report' },
		{ id: 'head-office', key: 'navHeadOffice' },
		{ id: 'contact', key: 'navContact' }
	];
</script>

<header class="{className} sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-line">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
			<div class="flex items-center gap-3">
				<div class="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-green-700 font-black text-xl">
					ম
				</div>
				<div>
					<h1 class="text-xl font-bold text-ink tracking-tight">{t('orgName')}</h1>
					<p class="text-xs text-muted">{t('orgNameEn')}</p>
				</div>
			</div>

			<nav class="hidden md:flex flex-1 items-center justify-center pb-1">
				<select
					onchange={handleNavigation}
					class="w-full max-w-xs rounded-xl border border-line bg-white text-ink px-3 py-2 text-sm font-semibold focus:ring-2 focus:ring-green-500 outline-none"
					aria-label={t('navMenu')}
				>
					<option value="" selected disabled>{t('navMenu')}</option>
					{#each navItems as item}
						<option value={item.href ?? `#${item.id}`}>{t(item.key)}</option>
					{/each}
				</select>
			</nav>

			<div class="flex items-center gap-3">
				<select
					value={locale.value}
					onchange={handleLanguageChange}
					class="rounded-xl border border-line bg-white text-ink px-3 py-2 text-sm font-semibold focus:ring-2 focus:ring-green-500 outline-none"
					aria-label={t('langSwitch')}
				>
					{#each LOCALES as loc}
						<option value={loc}>{LANGUAGE_LABELS[loc]}</option>
					{/each}
				</select>
				<Button variant="ghost" size="sm" class="hidden sm:block">
					{#if locale.value === 'bn'}
						সেবা • শিক্ষা • স্বনির্ভরতা
					{:else if locale.value === 'en'}
						Service • Education • Self-Reliance
					{:else}
						सेवा • शिक्षा • आत्मनिर्भरता
					{/if}
				</Button>
			</div>
		</div>

		<!-- Mobile nav -->
		<div class="md:hidden flex justify-center gap-2 py-2 overflow-x-auto pb-2">
			{#each navItems as item}
				<a
					href={item.href ?? `#${item.id}`}
					class="px-3 py-1.5 rounded-lg text-xs font-medium text-ink-700 hover:bg-green-50 hover:text-green-700 transition-colors whitespace-nowrap border border-line"
				>{t(item.key)}</a>
			{/each}
		</div>
	</div>
</header>



