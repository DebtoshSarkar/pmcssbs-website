<script>
	import { locale, t } from '#lib/stores/index.svelte.js';

	let year = $state(new Date().getFullYear());

	$effect(() => {
		year = new Date().getFullYear();
	});
</script>

<footer class="bg-deep text-amber-100 mt-12">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
		<div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-green-900/30 pb-6">
			<div>
				<h3 class="text-lg font-bold text-white">{t('orgName')}</h3>
				<p class="text-sm text-amber-200/70 mt-1">{t('footerValues')}</p>
			</div>
			<div class="text-right hidden md:block">
				<p class="text-sm text-amber-200/70">{t('footerYear')} {year}</p>
				<p class="text-xs text-amber-300/50">{t('footerRights')}</p>
			</div>
		</div>

		<div class="mt-8 flex flex-col md:flex-row justify-between gap-4 text-sm">
			<p class="text-amber-200/60">{t('contactAddress')}</p>
			<p class="text-amber-200/60">{t('contactEmail')}</p>
			<p class="text-amber-200/60">{t('contactSchoolPhone')}</p>
			<p class="text-xs text-amber-300/40 italic">{t('contactVerify')}</p>
		</div>
	</div>
</footer>