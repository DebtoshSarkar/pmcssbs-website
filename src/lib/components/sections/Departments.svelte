<script>
	import { locale, t } from '#lib/stores/index.svelte.js';
	import { DEPARTMENTS } from '#lib/data/departments.js';
	import Card from '#lib/components/ui/Card.svelte';
	import AppIcon from '#lib/components/ui/AppIcon.svelte';
</script>

<section id="departments" class="py-16 bg-white/50">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-12">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('departmentsTitle')}</h2>
			<p class="text-muted">{t('departmentsSubtitle')}</p>
		</div>

		<div class="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
			{#each DEPARTMENTS as dept}
				<Card class="h-full flex flex-col group hover:border-green-200 transition-all">
					<div class="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-2xl mb-4 group-hover:rotate-6 transition-transform">
						<AppIcon name={dept.icon} size={28} class="text-green-700" />
					</div>
					<h3 class="text-lg font-bold text-deep mb-3">{dept.title[locale.value] || dept.title.bn}</h3>
					<p class="text-sm text-muted leading-relaxed flex-1">
						{dept.text[locale.value] || dept.text.bn}
					</p>
				</Card>
			{/each}
		</div>
	</div>
</section>


